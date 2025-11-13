import type { NextApiResponse } from 'next';
import dbConnect from '@/lib/db';
import Settings from '@/models/Settings';
import { withAuth, AuthenticatedRequest } from '@/middleware/auth';

async function handler(req: AuthenticatedRequest, res: NextApiResponse) {
  await dbConnect();

  switch (req.method) {
    case 'GET':
      try {
        let settings = await Settings.findOne();

        // Si no existe, crear configuración por defecto
        if (!settings) {
          settings = await Settings.create({
            siteName: 'Florencia Lopez Portfolio',
            siteDescription: 'UI/UX Designer Portfolio',
            contactEmail: 'contact@example.com'
          });
        }

        return res.status(200).json(settings);
      } catch (error) {
        console.error('Get settings error:', error);
        return res.status(500).json({ error: 'Error al obtener configuración' });
      }

    case 'PUT':
      try {
        const settings = await Settings.findOneAndUpdate(
          {},
          req.body,
          { new: true, upsert: true, runValidators: true }
        );

        return res.status(200).json(settings);
      } catch (error) {
        console.error('Update settings error:', error);
        return res.status(500).json({ error: 'Error al actualizar configuración' });
      }

    default:
      return res.status(405).json({ error: 'Método no permitido' });
  }
}

export default withAuth(handler);
