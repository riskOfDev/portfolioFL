import type { NextApiResponse } from 'next';
import dbConnect from '@/lib/db';
import Hero from '@/models/Hero';
import { withAuth, AuthenticatedRequest } from '@/middleware/auth';

async function handler(req: AuthenticatedRequest, res: NextApiResponse) {
  await dbConnect();

  switch (req.method) {
    case 'GET':
      try {
        let hero = await Hero.findOne();

        // Si no existe, crear uno por defecto
        if (!hero) {
          hero = await Hero.create({
            greeting: 'Hello',
            title: 'Designer',
            socialLinks: []
          });
        }

        return res.status(200).json(hero);
      } catch (error) {
        console.error('Get hero error:', error);
        return res.status(500).json({ error: 'Error al obtener hero' });
      }

    case 'PUT':
      try {
        const hero = await Hero.findOneAndUpdate(
          {},
          req.body,
          { new: true, upsert: true, runValidators: true }
        );

        return res.status(200).json(hero);
      } catch (error) {
        console.error('Update hero error:', error);
        return res.status(500).json({ error: 'Error al actualizar hero' });
      }

    default:
      return res.status(405).json({ error: 'Método no permitido' });
  }
}

export default withAuth(handler);
