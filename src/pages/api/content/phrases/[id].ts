import type { NextApiResponse } from 'next';
import dbConnect from '@/lib/db';
import Phrase from '@/models/Phrase';
import { withAuth, AuthenticatedRequest } from '@/middleware/auth';

async function handler(req: AuthenticatedRequest, res: NextApiResponse) {
  await dbConnect();

  const { id } = req.query;

  switch (req.method) {
    case 'GET':
      try {
        const phrase = await Phrase.findById(id);
        if (!phrase) {
          return res.status(404).json({ error: 'Frase no encontrada' });
        }
        return res.status(200).json(phrase);
      } catch (error) {
        console.error('Get phrase error:', error);
        return res.status(500).json({ error: 'Error al obtener frase' });
      }

    case 'PUT':
      try {
        const phrase = await Phrase.findByIdAndUpdate(
          id,
          req.body,
          { new: true, runValidators: true }
        );
        if (!phrase) {
          return res.status(404).json({ error: 'Frase no encontrada' });
        }
        return res.status(200).json(phrase);
      } catch (error) {
        console.error('Update phrase error:', error);
        return res.status(500).json({ error: 'Error al actualizar frase' });
      }

    case 'DELETE':
      try {
        const phrase = await Phrase.findByIdAndDelete(id);
        if (!phrase) {
          return res.status(404).json({ error: 'Frase no encontrada' });
        }
        return res.status(200).json({ success: true, message: 'Frase eliminada' });
      } catch (error) {
        console.error('Delete phrase error:', error);
        return res.status(500).json({ error: 'Error al eliminar frase' });
      }

    default:
      return res.status(405).json({ error: 'Método no permitido' });
  }
}

export default withAuth(handler);
