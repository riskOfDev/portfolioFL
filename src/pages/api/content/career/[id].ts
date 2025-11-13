import type { NextApiResponse } from 'next';
import dbConnect from '@/lib/db';
import Career from '@/models/Career';
import { withAuth, AuthenticatedRequest } from '@/middleware/auth';

async function handler(req: AuthenticatedRequest, res: NextApiResponse) {
  await dbConnect();

  const { id } = req.query;

  switch (req.method) {
    case 'GET':
      try {
        const careerItem = await Career.findById(id);
        if (!careerItem) {
          return res.status(404).json({ error: 'Experiencia no encontrada' });
        }
        return res.status(200).json(careerItem);
      } catch (error) {
        console.error('Get career error:', error);
        return res.status(500).json({ error: 'Error al obtener experiencia' });
      }

    case 'PUT':
      try {
        const careerItem = await Career.findByIdAndUpdate(
          id,
          req.body,
          { new: true, runValidators: true }
        );
        if (!careerItem) {
          return res.status(404).json({ error: 'Experiencia no encontrada' });
        }
        return res.status(200).json(careerItem);
      } catch (error) {
        console.error('Update career error:', error);
        return res.status(500).json({ error: 'Error al actualizar experiencia' });
      }

    case 'DELETE':
      try {
        const careerItem = await Career.findByIdAndDelete(id);
        if (!careerItem) {
          return res.status(404).json({ error: 'Experiencia no encontrada' });
        }
        return res.status(200).json({ success: true, message: 'Experiencia eliminada' });
      } catch (error) {
        console.error('Delete career error:', error);
        return res.status(500).json({ error: 'Error al eliminar experiencia' });
      }

    default:
      return res.status(405).json({ error: 'Método no permitido' });
  }
}

export default withAuth(handler);
