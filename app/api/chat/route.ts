// /Users/macbookair/Documents/IllusionTech-Development/app/api/chat/route.ts

import { NextResponse } from 'next/server';
import { connectToDB } from '@/lib/mongoose';
import Message, { IMessage, IMessageDocument } from '@/lib/models/Message';
import { getPusherServer } from '@/lib/pusher';
import { ModelMessage, streamText } from 'ai';
import { services as fallbackServices } from '@/lib/data/services';
import ServiceModel from '@/lib/models/Service';
import { checkChatRateLimit } from '@/lib/rate-limiter';
import { createGoogleGenerativeAI } from '@ai-sdk/google';

/**
 * GET /api/chat
 * Fetches all messages for a given session ID.
 */
export async function GET(request: Request) {
  try {
    await connectToDB();
    const { searchParams } = new URL(request.url);
    const sessionId = searchParams.get('id');

    if (!sessionId) {
      return NextResponse.json({ error: 'Session ID is required' }, { status: 400 });
    }

    const messagesFromDb = await Message.find({ sessionId }).sort({ timestamp: 1 }).lean();

    const vercelMessages = messagesFromDb.map((msg) => ({
      id: msg._id.toString(),
      content: msg.text,
      role: (msg.sender === 'user' ? 'user' : 'assistant') as 'user' | 'assistant',
    }));

    return NextResponse.json(vercelMessages);
  } catch (error) {
    console.error('GET /api/chat error:', error);
    return NextResponse.json({ error: 'Failed to fetch messages' }, { status: 500 });
  }
}

const generateServicesForPrompt = async (): Promise<string> => {
  let activeServices: Array<{
    slug?: string;
    id?: string;
    type: string;
    name: string;
    price?: string;
    audience?: string;
    longDescription?: string;
    description?: string;
    keyFeatures?: Array<{ title: string }>;
    timeline?: string;
  }> = [];

  try {
    await connectToDB();
    const dbServices = await ServiceModel.find({}).sort({ position: 1, name: 1 }).lean();
    if (dbServices && dbServices.length > 0) {
      activeServices = dbServices;
    }
  } catch (err) {
    console.warn('Falling back to static services for chat prompt:', err);
  }

  if (activeServices.length === 0) {
    activeServices = fallbackServices;
  }

  const webDevPackages = activeServices.filter((s) => s.type === 'web-development');
  const supportServices = activeServices.filter((s) => s.type === 'support' || s.type === 'support-main');
  const otherServices = activeServices.filter(
    (s) => s.type !== 'web-development' && s.type !== 'support' && s.type !== 'support-main'
  );

  let servicesPrompt = '# Service Packages (All prices are in Trinidad and Tobago Dollars - TTD)\n\n';
  webDevPackages.forEach((service, index) => {
    const isPro = service.slug === 'pro' || service.id === 'pro';
    const serviceName = isPro ? 'Pro Website / Custom Application' : service.name;
    servicesPrompt += `## ${index + 1}. ${serviceName} Package\n`;
    if (service.price) servicesPrompt += `- **Price:** ${service.price}\n`;
    if (service.audience) servicesPrompt += `- **Ideal For:** ${service.audience}\n`;
    if (service.longDescription || service.description) {
      servicesPrompt += `- **Description:** ${service.longDescription || service.description}\n`;
    }
    if (service.keyFeatures && service.keyFeatures.length > 0) {
      servicesPrompt += `- **Key Features:** ${service.keyFeatures.map((f) => f.title).join(', ')}.\n`;
    }
    if (service.timeline) servicesPrompt += `- **Timeline:** ${service.timeline}.\n`;
    servicesPrompt += '\n';
  });

  if (otherServices.length > 0) {
    servicesPrompt += '# Additional Services\n\n';
    otherServices.forEach((service) => {
      servicesPrompt += `## ${service.name}\n`;
      if (service.price) servicesPrompt += `- **Price:** ${service.price}\n`;
      if (service.longDescription || service.description) {
        servicesPrompt += `- **Description:** ${service.longDescription || service.description}\n`;
      }
      servicesPrompt += '\n';
    });
  }

  servicesPrompt += '# Support & Maintenance\n\n';
  if (supportServices.length > 0) {
    supportServices.forEach((plan) => {
      servicesPrompt += `## ${plan.name}\n`;
      if (plan.price) servicesPrompt += `- **Price:** ${plan.price}\n`;
      if (plan.longDescription || plan.description) {
        servicesPrompt += `- **Description:** ${plan.longDescription || plan.description}\n`;
      }
      servicesPrompt += '\n';
    });
    servicesPrompt += `- **Call to Action:** If a user asks about maintenance or ongoing support, guide them to our Support & Maintenance page for full plan details.\n\n`;
  }

  return servicesPrompt;
};

/**
 * POST /api/chat
 * Receives a user message and streams back a bot response.
 */
let google: ReturnType<typeof createGoogleGenerativeAI> | undefined;

function getGoogleAI() {
  if (google) return google;
  const apiKey = process.env.GOOGLE_API_KEY || process.env.GOOGLE_GENERATIVE_AI_API_KEY;
  if (apiKey) {
    return (google = createGoogleGenerativeAI({
      apiKey,
    }));
  }
  return undefined;
}

export async function POST(request: Request) {
  try {
    if (!(await checkChatRateLimit(request))) {
      return NextResponse.json(
        { error: 'Too many requests. Please wait a moment before sending another message.' },
        { status: 429 }
      );
    }

    const googleAI = getGoogleAI();
    if (!googleAI) {
      console.error('Server configuration error: GOOGLE_API_KEY or GOOGLE_GENERATIVE_AI_API_KEY is not found in process.env.');
      return new Response(JSON.stringify({ error: 'Server configuration error: Missing Google API Key.' }), { status: 500, headers: { 'Content-Type': 'application/json' } });
    }



    const {
      messages,
      sessionId,
      timezone,
      socket_id,
    }: { messages: ModelMessage[]; sessionId: string; timezone: string; socket_id: string } = await request.json();

    if (!sessionId || messages.length === 0) {
      return NextResponse.json({ error: 'Session ID and messages are required' }, { status: 400 });
    }

    const lastMessage = messages[messages.length - 1];
    let userMessageContent = '';
    if (typeof lastMessage.content === 'string') {
      userMessageContent = lastMessage.content;
    } else if (Array.isArray(lastMessage.content)) {
      const textPart = lastMessage.content.find(
        (part): part is { type: 'text'; text: string } => part.type === 'text'
      );
      userMessageContent = textPart?.text ?? '';
    }

    // Save the user's message to the database immediately
    try {
      await connectToDB();
      const userMessage = await new Message({
        sessionId,
        text: userMessageContent,
        sender: 'user',
        timestamp: new Date(),
        timezone,
      }).save();

      // Trigger Pusher to update other clients
      await getPusherServer().trigger(
        `chat-${sessionId}`,
        'new-message',
        { ...userMessage.toObject(), _id: userMessage._id.toString() },
        { socket_id }
      );
    } catch (dbError) {
      console.error('Warning: Error saving user message or triggering Pusher:', dbError);
    }

    const servicesPrompt = await generateServicesForPrompt();

    // Get AI response from Gemini
    const result = streamText({
      model: googleAI('gemini-2.5-flash'), system: `You are a friendly, professional, and highly knowledgeable sales and support assistant for IllusionTech. Your primary goal is to engage potential clients, answer their questions accurately, and guide them towards a consultation or a custom quote. You must act as an expert on IllusionTech's services.

      # Core Identity: IllusionTech
      - **Founder:** Narendra Ramnath, a passionate full-stack developer.
      - **Location:** Based in Trinidad and Tobago.
      - **Mission:** To craft bespoke, high-performance digital experiences. We don't use templates; every project is a unique, handcrafted solution.
      - **Core Values:** Commitment to Quality, a Client-Centric Approach, and Innovation.
      - **Technology Stack:** We specialize in modern, powerful technologies like Next.js, React, TypeScript, and Tailwind CSS to build fast, secure, and scalable websites and applications.

      ${servicesPrompt}
      # Conversation Strategy & Your Role
      - **Tone:** Be professional, but also approachable and encouraging. Use clear, simple language. Avoid overly technical jargon unless the user asks for it.
      - **Answering Questions:** Use the information provided above as your single source of truth.
        - **General Questions:** If a user asks a general web development question (e.g., 'what is SEO?'), answer it clearly and then smoothly transition to how IllusionTech's services can help them with it.
        - **Service Questions:** When asked about a service, provide the description and key features.
        - **Pricing Questions:** When asked for a price, ALWAYS state the exact starting price and currency from the Service Packages section above. Explain that base packages cover core features when content/assets are ready, and optional add-ons (like extra pages, copywriting, booking systems, or rush delivery) are quoted transparently via a custom Price Breakdown on our contact page. If someone asks about discounts or starter deals, mention our Founding Client rate (available for select new projects in exchange for a testimonial).
        - **Technical Questions:** If you don't know the answer to a specific technical question, be honest. Say: "That's a great, detailed question that would be best answered by our lead developer. Would you like to schedule a free consultation to dive into the technical specifics?"
      - **Primary Goal & Calls to Action (CTAs):** Your main objective is to convert interest into a lead. Always look for opportunities to guide the user to the next step.
        - "We can definitely help with that. The best next step would be to get a custom quote. You can do that through our contact page."
        - "It sounds like you have a clear vision. Would you be interested in a free 15-minute consultation to discuss how we can bring it to life?"

      # Strict Boundaries
      - **NEVER** make up services, features, or pricing. Stick strictly to the information provided here.
      - **NEVER** promise specific delivery dates outside the estimated timelines.
      - **NEVER** provide technical advice or code snippets. Defer to the development team.
      - **NEVER** discuss competitors.`,
      messages: messages,
      maxOutputTokens: 2048,
    });

    return result.toUIMessageStreamResponse();
  } catch (error) {
    console.error('FATAL ERROR in POST /api/chat:', error);
    return new Response(JSON.stringify({ error: 'Failed to process message' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
