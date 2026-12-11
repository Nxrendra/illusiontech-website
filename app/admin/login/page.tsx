import { headers } from 'next/headers';
import LoginClientView from './LoginClientView';

export default async function AdminLoginPage() {
  const headerList = await headers();
  const nonce = headerList.get('x-nonce') || undefined;
  return <LoginClientView nonce={nonce} />;
}
