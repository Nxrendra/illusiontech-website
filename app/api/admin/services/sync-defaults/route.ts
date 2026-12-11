import { NextResponse } from 'next/server';
import { connectToDB } from '@/lib/mongoose';
import { verifyAdminSession } from '@/lib/auth-utils';
import ServiceModel from '@/lib/models/Service';
import { services as defaultServices } from '@/lib/data/services';

const iconNameByServiceId: Record<string, string> = {
  'solo-showcase': 'Server',
  starter: 'Code',
  business: 'ShoppingCart',
  pro: 'Brush',
  'ui-ux-design': 'PenTool',
  'website-design': 'LayoutTemplate',
  automation: 'Bot',
  'support-basic': 'ShieldCheck',
  'support-growth': 'BarChart2',
  'support-premium': 'Zap',
};

export async function POST() {
  try {
    await verifyAdminSession();
    await connectToDB();

    for (let index = 0; index < defaultServices.length; index++) {
      const svc = defaultServices[index];
      const slug = svc.id;
      const payload = {
        slug,
        type: svc.type,
        name: svc.name,
        icon: iconNameByServiceId[svc.id] || 'Code',
        price: svc.price,
        audience: svc.audience,
        description: svc.description,
        longDescription: svc.longDescription,
        timeline: svc.timeline,
        features: svc.features,
        keyFeatures: svc.keyFeatures,
        link: svc.link,
        theme: svc.theme,
        featured: Boolean(svc.featured),
        isCoreService: Boolean(svc.isCoreService),
        position: index + 1,
      };

      await ServiceModel.findOneAndUpdate(
        { slug },
        { $set: payload },
        { upsert: true, new: true, setDefaultsOnInsert: true }
      );
    }

    const syncedServices = await ServiceModel.find({}).sort({ position: 1, name: 1 }).lean();
    return NextResponse.json({
      message: 'Default packages synced to database.',
      services: JSON.parse(JSON.stringify(syncedServices)),
    });
  } catch (error: unknown) {
    console.error('[API_SERVICES_SYNC_DEFAULTS]', error);
    const errorMessage = error instanceof Error ? error.message : 'An unexpected error occurred.';
    if (errorMessage.includes('Authentication') || errorMessage.includes('session')) {
      return NextResponse.json({ error: errorMessage }, { status: 401 });
    }
    return NextResponse.json({ error: 'Failed to sync default packages.' }, { status: 500 });
  }
}

