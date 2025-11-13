import mongoose, { Schema, Document } from 'mongoose';

export interface ICareerItem extends Document {
  title: string;
  company: string;
  location?: string;
  startDate: string;
  endDate?: string;
  current: boolean;
  description: string;
  achievements?: string[];
  tags: string[];
  order: number;
}

const CareerSchema = new Schema<ICareerItem>({
  title: {
    type: String,
    required: true
  },
  company: {
    type: String,
    required: true
  },
  location: {
    type: String
  },
  startDate: {
    type: String,
    required: true
  },
  endDate: {
    type: String
  },
  current: {
    type: Boolean,
    default: false
  },
  description: {
    type: String,
    required: true
  },
  achievements: [{
    type: String
  }],
  tags: [{
    type: String
  }],
  order: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

export default mongoose.models.Career || mongoose.model<ICareerItem>('Career', CareerSchema);
