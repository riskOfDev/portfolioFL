import type { NextApiResponse } from 'next';
import dbConnect from '@/lib/db';
import Career from '@/models/Career';
import { withAuth, AuthenticatedRequest } from '@/middleware/auth';

async function handler(req: AuthenticatedRequest, res: NextApiResponse) {
  await dbConnect();

  switch (req.method) {
    case 'GET':
      try {
        const career = await Career.find().sort({ order: 1, startDate: -1 });
        return res.status(200).json(career);
      } catch (error) {
        console.error('Get career error:', error);
        return res.status(500).json({ error: 'Error al obtener experiencia' });
      }

    case 'POST':
      try {
        const careerItem = await Career.create(req.body);
        return res.status(201).json(careerItem);
      } catch (error) {
        console.error('Create career error:', error);
        return res.status(500).json({ error: 'Error al crear experiencia' });
      }

    default:
      return res.status(405).json({ error: 'Método no permitido' });
  }
}

export default withAuth(handler);
