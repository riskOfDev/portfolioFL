import mongoose, { Schema, Document } from 'mongoose';

export interface ISettings extends Document {
  siteName: string;
  siteDescription: string;
  contactEmail: string;
  contactPhone?: string;
  footerText?: string;
  copyrightText?: string;
  logo?: string;
  favicon?: string;
}

const SettingsSchema = new Schema<ISettings>({
  siteName: {
    type: String,
    default: 'Florencia Lopez Portfolio'
  },
  siteDescription: {
    type: String,
    default: 'UI/UX Designer Portfolio'
  },
  contactEmail: {
    type: String,
    required: true
  },
  contactPhone: {
    type: String
  },
  footerText: {
    type: String
  },
  copyrightText: {
    type: String
  },
  logo: {
    type: String
  },
  favicon: {
    type: String
  }
}, {
  timestamps: true
});

export default mongoose.models.Settings || mongoose.model<ISettings>('Settings', SettingsSchema);
