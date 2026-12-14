import mongoose from 'mongoose';

const portfolioSchema = new mongoose.Schema(
  {
    slug: {
      type: String,
      required: true,
      unique: true,
      default: 'main',
    },
    seedVersion: {
      type: Number,
      default: 2,
    },
    brand: {
      type: mongoose.Schema.Types.Mixed,
      required: true,
    },
    sectionVisibility: {
      type: mongoose.Schema.Types.Mixed,
      required: true,
    },
    hero: {
      type: mongoose.Schema.Types.Mixed,
      required: true,
    },
    about: {
      type: mongoose.Schema.Types.Mixed,
      required: true,
    },
    skills: {
      type: [mongoose.Schema.Types.Mixed],
      default: [],
    },
    experience: {
      type: [mongoose.Schema.Types.Mixed],
      default: [],
    },
    projects: {
      type: [mongoose.Schema.Types.Mixed],
      default: [],
    },
    education: {
      type: [mongoose.Schema.Types.Mixed],
      default: [],
    },
    certifications: {
      type: [mongoose.Schema.Types.Mixed],
      default: [],
    },
    achievements: {
      type: [mongoose.Schema.Types.Mixed],
      default: [],
    },
    contact: {
      type: mongoose.Schema.Types.Mixed,
      required: true,
    },
    footer: {
      type: mongoose.Schema.Types.Mixed,
      required: true,
    },
  },
  {
    timestamps: true,
    minimize: false,
  }
);

const Portfolio = mongoose.model('Portfolio', portfolioSchema);
export default Portfolio;
