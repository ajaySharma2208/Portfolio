import Portfolio from '../models/Portfolio.js';
import {
  DEFAULT_PORTFOLIO_SEED,
  CURRENT_SEED_VERSION,
} from '../data/seedPortfolioData.js';

const ALLOWED_SECTIONS = new Set([
  'brand',
  'sectionVisibility',
  'hero',
  'about',
  'skills',
  'experience',
  'projects',
  'education',
  'certifications',
  'achievements',
  'contact',
  'footer',
]);

const RESERVED_SEED_IDS = new Set([
  'tiffinflow',
  'stock-management-system',
  'banking-system',
  'weather-app',
]);

const getOrSeedPortfolio = async () => {
  let doc = await Portfolio.findOne({ slug: 'main' });
  if (!doc) {
    doc = await Portfolio.create(DEFAULT_PORTFOLIO_SEED);
    return doc;
  }

  if (!doc.seedVersion || doc.seedVersion < CURRENT_SEED_VERSION) {
    const existingCustomProjects = Array.isArray(doc.projects)
      ? doc.projects.filter((p) => p && p.id && !RESERVED_SEED_IDS.has(p.id))
      : [];

    const upgradedPayload = {
      ...DEFAULT_PORTFOLIO_SEED,
      projects: [...DEFAULT_PORTFOLIO_SEED.projects, ...existingCustomProjects],
      seedVersion: CURRENT_SEED_VERSION,
    };

    doc = await Portfolio.findOneAndUpdate(
      { slug: 'main' },
      { $set: upgradedPayload },
      { new: true }
    );
  }

  return doc;
};

const stripMongoFields = (doc) => {
  const obj = doc.toObject ? doc.toObject() : { ...doc };
  delete obj._id;
  delete obj.__v;
  delete obj.slug;
  delete obj.seedVersion;
  delete obj.createdAt;
  delete obj.updatedAt;
  return obj;
};

export const getPortfolio = async (_req, res, next) => {
  try {
    const doc = await getOrSeedPortfolio();
    return res.json(stripMongoFields(doc));
  } catch (err) {
    return next(err);
  }
};

export const replacePortfolio = async (req, res, next) => {
  try {
    const payload = req.body || {};
    const updateDoc = { slug: 'main', seedVersion: CURRENT_SEED_VERSION };

    for (const key of ALLOWED_SECTIONS) {
      updateDoc[key] =
        payload[key] !== undefined ? payload[key] : DEFAULT_PORTFOLIO_SEED[key];
    }

    const updated = await Portfolio.findOneAndUpdate(
      { slug: 'main' },
      { $set: updateDoc },
      { new: true, upsert: true }
    );

    return res.json(stripMongoFields(updated));
  } catch (err) {
    return next(err);
  }
};

export const updatePortfolioSection = async (req, res, next) => {
  try {
    const { sectionKey } = req.params;
    if (!ALLOWED_SECTIONS.has(sectionKey)) {
      return res.status(400).json({ message: `Invalid section key: ${sectionKey}` });
    }

    await getOrSeedPortfolio();
    const { data } = req.body || {};
    if (data === undefined) {
      return res.status(400).json({ message: 'Missing section data payload' });
    }

    const updated = await Portfolio.findOneAndUpdate(
      { slug: 'main' },
      { $set: { [sectionKey]: data, seedVersion: CURRENT_SEED_VERSION } },
      { new: true }
    );

    return res.json(stripMongoFields(updated));
  } catch (err) {
    return next(err);
  }
};

export const resetPortfolio = async (req, res, next) => {
  try {
    const { sectionKey } = req.body || {};

    if (sectionKey) {
      if (!ALLOWED_SECTIONS.has(sectionKey)) {
        return res.status(400).json({ message: `Invalid section key: ${sectionKey}` });
      }
      await getOrSeedPortfolio();
      const updated = await Portfolio.findOneAndUpdate(
        { slug: 'main' },
        { $set: { [sectionKey]: DEFAULT_PORTFOLIO_SEED[sectionKey] } },
        { new: true }
      );
      return res.json(stripMongoFields(updated));
    }

    const updated = await Portfolio.findOneAndUpdate(
      { slug: 'main' },
      { $set: DEFAULT_PORTFOLIO_SEED },
      { new: true, upsert: true }
    );
    return res.json(stripMongoFields(updated));
  } catch (err) {
    return next(err);
  }
};
