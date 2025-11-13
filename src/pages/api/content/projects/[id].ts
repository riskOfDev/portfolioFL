import type { NextApiResponse } from 'next';
import dbConnect from '@/lib/db';
import Project from '@/models/Project';
import { withAuth, AuthenticatedRequest } from '@/middleware/auth';

async function handler(req: AuthenticatedRequest, res: NextApiResponse) {
  await dbConnect();

  const { id } = req.query;

  switch (req.method) {
    case 'GET':
      try {
        const project = await Project.findById(id);
        if (!project) {
          return res.status(404).json({ error: 'Proyecto no encontrado' });
        }
        return res.status(200).json(project);
      } catch (error) {
        console.error('Get project error:', error);
        return res.status(500).json({ error: 'Error al obtener proyecto' });
      }

    case 'PUT':
      try {
        const project = await Project.findByIdAndUpdate(
          id,
          req.body,
          { new: true, runValidators: true }
        );
        if (!project) {
          return res.status(404).json({ error: 'Proyecto no encontrado' });
        }
        return res.status(200).json(project);
      } catch (error) {
        console.error('Update project error:', error);
        return res.status(500).json({ error: 'Error al actualizar proyecto' });
      }

    case 'DELETE':
      try {
        const project = await Project.findByIdAndDelete(id);
        if (!project) {
          return res.status(404).json({ error: 'Proyecto no encontrado' });
        }
        return res.status(200).json({ success: true, message: 'Proyecto eliminado' });
      } catch (error) {
        console.error('Delete project error:', error);
        return res.status(500).json({ error: 'Error al eliminar proyecto' });
      }

    default:
      return res.status(405).json({ error: 'Método no permitido' });
  }
}

export default withAuth(handler);
