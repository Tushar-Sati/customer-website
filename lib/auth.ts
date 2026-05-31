import * as jose from 'jose';
import { cookies } from 'next/headers';

const getSecret = () => new TextEncoder().encode(process.env.JWT_ACCESS_SECRET || 'fallback_secret_for_development_only');

export async function createAdminToken(payload: any) {
  const token = await new jose.SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('15m')
    .sign(getSecret());
  return token;
}

export async function verifyAdminToken(token: string) {
  try {
    const { payload } = await jose.jwtVerify(token, getSecret());
    return payload;
  } catch (error) {
    return null;
  }
}

export async function getAdminSession() {
  const token = cookies().get('admin_token')?.value;
  if (!token) return null;
  return await verifyAdminToken(token);
}
