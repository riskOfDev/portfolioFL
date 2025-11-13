import mongoose, { Schema, Document } from 'mongoose';

export interface IProject extends Document {
  title: string;
  description: string;
  category: string;
  thumbnail: string;
  images?: string[];
  figmaUrl?: string;
  liveUrl?: string;
  githubUrl?: string;
  tags: string[];
  featured: boolean;
  order: number;
  readme?: string;
}

const ProjectSchema = new Schema<IProject>({
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  category: {
    type: String,
    required: true
  },
  thumbnail: {
    type: String,
    required: true
  },
  images: [{
    type: String
  }],
  figmaUrl: {
    type: String
  },
  liveUrl: {
    type: String
  },
  githubUrl: {
    type: String
  },
  tags: [{
    type: String
  }],
  featured: {
    type: Boolean,
    default: false
  },
  order: {
    type: Number,
    default: 0
  },
  readme: {
    type: String
  }
}, {
  timestamps: true
});

export default mongoose.models.Project || mongoose.model<IProject>('Project', ProjectSchema);
