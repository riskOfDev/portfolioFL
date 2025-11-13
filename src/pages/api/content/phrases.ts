import type { NextApiResponse } from 'next';
import dbConnect from '@/lib/db';
import Phrase from '@/models/Phrase';
import { withAuth, AuthenticatedRequest } from '@/middleware/auth';

async function handler(req: AuthenticatedRequest, res: NextApiResponse) {
  await dbConnect();

  switch (req.method) {
    case 'GET':
      try {
        const phrases = await Phrase.find().sort({ order: 1, createdAt: -1 });
        return res.status(200).json(phrases);
      } catch (error) {
        console.error('Get phrases error:', error);
        return res.status(500).json({ error: 'Error al obtener frases' });
      }

    case 'POST':
      try {
        const phrase = await Phrase.create(req.body);
        return res.status(201).json(phrase);
      } catch (error) {
        console.error('Create phrase error:', error);
        return res.status(500).json({ error: 'Error al crear frase' });
      }

    default:
      return res.status(405).json({ error: 'Método no permitido' });
  }
}

export default withAuth(handler);
