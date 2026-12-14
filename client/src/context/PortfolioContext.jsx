import { useState, useEffect, useCallback } from 'react';
import { DEFAULT_PORTFOLIO_DATA } from '../data/defaultPortfolioData';
import { PortfolioContext } from './portfolioStore';
import { api, getAuthToken } from '../services/api';

const STORAGE_KEY = 'portfolio_cms_data_v4';
const LEGACY_PROJECTS_KEY = 'portfolio_custom_projects';

const mergeWithDefaults = (saved) => {
  if (!saved || typeof saved !== 'object') {
    return DEFAULT_PORTFOLIO_DATA;
  }

  return {
    seedVersion: saved.seedVersion || DEFAULT_PORTFOLIO_DATA.seedVersion,
    brand: { ...DEFAULT_PORTFOLIO_DATA.brand, ...(saved.brand || {}) },
    sectionVisibility: {
      ...DEFAULT_PORTFOLIO_DATA.sectionVisibility,
      ...(saved.sectionVisibility || {}),
    },
    hero: { ...DEFAULT_PORTFOLIO_DATA.hero, ...(saved.hero || {}) },
    about: { ...DEFAULT_PORTFOLIO_DATA.about, ...(saved.about || {}) },
    skills: Array.isArray(saved.skills) ? saved.skills : DEFAULT_PORTFOLIO_DATA.skills,
    experience: Array.isArray(saved.experience)
      ? saved.experience
      : DEFAULT_PORTFOLIO_DATA.experience,
    projects: Array.isArray(saved.projects)
      ? saved.projects
      : DEFAULT_PORTFOLIO_DATA.projects,
    education: Array.isArray(saved.education)
      ? saved.education
      : DEFAULT_PORTFOLIO_DATA.education,
    certifications: Array.isArray(saved.certifications)
      ? saved.certifications
      : DEFAULT_PORTFOLIO_DATA.certifications,
    achievements: Array.isArray(saved.achievements)
      ? saved.achievements
      : DEFAULT_PORTFOLIO_DATA.achievements,
    contact: { ...DEFAULT_PORTFOLIO_DATA.contact, ...(saved.contact || {}) },
    footer: { ...DEFAULT_PORTFOLIO_DATA.footer, ...(saved.footer || {}) },
  };
};

const loadLocalCache = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.seedVersion >= DEFAULT_PORTFOLIO_DATA.seedVersion) {
        return mergeWithDefaults(parsed);
      }
    }

    const legacyRaw = localStorage.getItem(LEGACY_PROJECTS_KEY);
    if (legacyRaw) {
      const legacyProjects = JSON.parse(legacyRaw);
      if (Array.isArray(legacyProjects) && legacyProjects.length > 0) {
        return {
          ...DEFAULT_PORTFOLIO_DATA,
          projects: [...DEFAULT_PORTFOLIO_DATA.projects, ...legacyProjects],
        };
      }
    }
  } catch (err) {
    console.error('Failed to load portfolio cache:', err);
  }
  return DEFAULT_PORTFOLIO_DATA;
};

export const PortfolioProvider = ({ children }) => {
  const [portfolioData, setPortfolioData] = useState(loadLocalCache);
  const [storageError, setStorageError] = useState(null);
  const [dbStatus, setDbStatus] = useState('connecting'); // 'connecting' | 'connected' | 'offline'
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncError, setSyncError] = useState(null);
  const [syncVersion, setSyncVersion] = useState(0);

  const persistLocalCache = useCallback((nextData) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextData));
      setStorageError(null);
    } catch (err) {
      console.error('Failed to update local cache:', err);
      setStorageError(
        'Local browser cache limit reached (MongoDB still saves larger files if connected).'
      );
    }
  }, []);

  const refreshFromBackend = useCallback(async () => {
    try {
      const remoteData = await api.getPortfolio();
      const merged = mergeWithDefaults(remoteData);
      setPortfolioData(merged);
      persistLocalCache(merged);
      setDbStatus('connected');
      setSyncVersion((v) => v + 1);
      return merged;
    } catch {
      setDbStatus('offline');
      return null;
    }
  }, [persistLocalCache]);

  useEffect(() => {
    let active = true;
    const init = async () => {
      try {
        const remoteData = await api.getPortfolio();
        if (!active) return;
        const merged = mergeWithDefaults(remoteData);
        setPortfolioData(merged);
        persistLocalCache(merged);
        setDbStatus('connected');
        setSyncVersion((v) => v + 1);
      } catch {
        if (!active) return;
        setDbStatus('offline');
      }
    };
    init();
    return () => {
      active = false;
    };
  }, [persistLocalCache]);

  const updateSection = (sectionKey, valueOrUpdater) => {
    const nextValue =
      typeof valueOrUpdater === 'function'
        ? valueOrUpdater(portfolioData[sectionKey])
        : valueOrUpdater;

    const nextData = {
      ...portfolioData,
      [sectionKey]: nextValue,
    };
    persistLocalCache(nextData);
    setPortfolioData(nextData);

    if (getAuthToken()) {
      setIsSyncing(true);
      setSyncError(null);
      api
        .updatePortfolioSection(sectionKey, nextValue)
        .then(() => setDbStatus('connected'))
        .catch((err) => {
          console.error('Failed to sync section to MongoDB:', err);
          if (!err.status) setDbStatus('offline');
          else setSyncError(err.message || 'Failed to sync changes to MongoDB');
        })
        .finally(() => setIsSyncing(false));
    }
  };

  const resetSection = (sectionKey) => {
    const defaultValue = DEFAULT_PORTFOLIO_DATA[sectionKey];
    setPortfolioData((prev) => {
      const nextData = {
        ...prev,
        [sectionKey]: defaultValue,
      };
      persistLocalCache(nextData);
      return nextData;
    });

    if (getAuthToken()) {
      setIsSyncing(true);
      api
        .resetPortfolio(sectionKey)
        .then(() => setDbStatus('connected'))
        .catch((err) => {
          console.error('Failed to reset section in MongoDB:', err);
          if (!err.status) setDbStatus('offline');
        })
        .finally(() => setIsSyncing(false));
    }

    return defaultValue;
  };

  const resetAll = () => {
    localStorage.removeItem(STORAGE_KEY);
    setStorageError(null);
    setPortfolioData(DEFAULT_PORTFOLIO_DATA);

    if (getAuthToken()) {
      setIsSyncing(true);
      api
        .resetPortfolio()
        .then(() => setDbStatus('connected'))
        .catch((err) => {
          console.error('Failed to reset portfolio in MongoDB:', err);
          if (!err.status) setDbStatus('offline');
        })
        .finally(() => setIsSyncing(false));
    }
  };

  const importPortfolioData = (jsonData) => {
    const merged = mergeWithDefaults(jsonData);
    persistLocalCache(merged);
    setPortfolioData(merged);

    if (getAuthToken()) {
      setIsSyncing(true);
      api
        .replacePortfolio(merged)
        .then(() => setDbStatus('connected'))
        .catch((err) => {
          console.error('Failed to import portfolio to MongoDB:', err);
          if (!err.status) setDbStatus('offline');
        })
        .finally(() => setIsSyncing(false));
    }
  };

  const getProjectById = (projectId) => {
    return portfolioData.projects.find((p) => p.id === projectId) || null;
  };

  return (
    <PortfolioContext.Provider
      value={{
        portfolioData,
        storageError,
        syncError,
        dbStatus,
        isSyncing,
        syncVersion,
        refreshFromBackend,
        updateSection,
        resetSection,
        resetAll,
        importPortfolioData,
        getProjectById,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
};
