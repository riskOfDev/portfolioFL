import mongoose, { Schema, Document } from 'mongoose';

export interface ISocialLink {
  platform: string;
  url: string;
  icon?: string;
}

export interface IHero extends Document {
  greeting: string;
  title: string;
  subtitle?: string;
  description?: string;
  socialLinks: ISocialLink[];
  cvUrl?: string;
}

const HeroSchema = new Schema<IHero>({
  greeting: {
    type: String,
    default: 'Hello'
  },
  title: {
    type: String,
    default: 'Designer'
  },
  subtitle: {
    type: String
  },
  description: {
    type: String
  },
  socialLinks: [{
    platform: {
      type: String,
      required: true
    },
    url: {
      type: String,
      required: true
    },
    icon: String
  }],
  cvUrl: {
    type: String
  }
}, {
  timestamps: true
});

export default mongoose.models.Hero || mongoose.model<IHero>('Hero', HeroSchema);
