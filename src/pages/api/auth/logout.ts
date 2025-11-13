import type { NextApiRequest, NextApiResponse } from 'next';
import { clearTokenCookie } from '@/lib/auth';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Método no permitido' });
  }

  res.setHeader('Set-Cookie', clearTokenCookie());
  return res.status(200).json({ success: true, message: 'Sesión cerrada' });
}
