import type { NextApiResponse } from 'next';
import dbConnect from '@/lib/db';
import Project from '@/models/Project';
import { withAuth, AuthenticatedRequest } from '@/middleware/auth';

async function handler(req: AuthenticatedRequest, res: NextApiResponse) {
  await dbConnect();

  switch (req.method) {
    case 'GET':
      try {
        const projects = await Project.find().sort({ order: 1, createdAt: -1 });
        return res.status(200).json(projects);
      } catch (error) {
        console.error('Get projects error:', error);
        return res.status(500).json({ error: 'Error al obtener proyectos' });
      }

    case 'POST':
      try {
        const project = await Project.create(req.body);
        return res.status(201).json(project);
      } catch (error) {
        console.error('Create project error:', error);
        return res.status(500).json({ error: 'Error al crear proyecto' });
      }

    default:
      return res.status(405).json({ error: 'Método no permitido' });
  }
}

export default withAuth(handler);
