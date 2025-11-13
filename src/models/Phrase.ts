import mongoose, { Schema, Document } from 'mongoose';

export interface IPhrase extends Document {
  text: string;
  author?: string;
  role?: string;
  company?: string;
  order: number;
  active: boolean;
}

const PhraseSchema = new Schema<IPhrase>({
  text: {
    type: String,
    required: true
  },
  author: {
    type: String
  },
  role: {
    type: String
  },
  company: {
    type: String
  },
  order: {
    type: Number,
    default: 0
  },
  active: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

export default mongoose.models.Phrase || mongoose.model<IPhrase>('Phrase', PhraseSchema);
