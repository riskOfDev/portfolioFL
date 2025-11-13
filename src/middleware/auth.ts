import { NextApiRequest, NextApiResponse } from 'next';
import { getTokenFromRequest, verifyToken, TokenPayload } from '@/lib/auth';

export interface AuthenticatedRequest extends NextApiRequest {
  user?: TokenPayload;
}

export type AuthenticatedHandler = (
  req: AuthenticatedRequest,
  res: NextApiResponse
) => Promise<void> | void;

export function withAuth(handler: AuthenticatedHandler) {
  return async (req: AuthenticatedRequest, res: NextApiResponse) => {
    const token = getTokenFromRequest(req);

    if (!token) {
      return res.status(401).json({ error: 'No autorizado - No hay token' });
    }

    const payload = verifyToken(token);

    if (!payload) {
      return res.status(401).json({ error: 'No autorizado - Token inválido' });
    }

    req.user = payload;
    return handler(req, res);
  };
}
