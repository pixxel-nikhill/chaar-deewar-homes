import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { apiGet, normalizeProperty, normalizeSettings } from '../lib/api.js';
import { DEFAULT_BRAND_SETTINGS, FALLBACK_PROPERTIES } from '../lib/constants.js';

const SiteContext = createContext(null);

export function SiteProvider({ children }) {
  const [settings, setSettings] = useState(DEFAULT_BRAND_SETTINGS);
  const [properties, setProperties] = useState(FALLBACK_PROPERTIES);
  const [loading, setLoading] = useState(true);
  const [dbConnected, setDbConnected] = useState(false);
  const [dataSource, setDataSource] = useState('preview');

  const refreshSettings = useCallback(async () => {
    try {
      const data = await apiGet('/api/settings');
      if (data?.settings) {
        setSettings(
          normalizeSettings({
            ...DEFAULT_BRAND_SETTINGS,
            ...data.settings,
            contactNumbers:
              Array.isArray(data.settings.contactNumbers) && data.settings.contactNumbers.length > 0
                ? data.settings.contactNumbers
                : DEFAULT_BRAND_SETTINGS.contactNumbers,
          })
        );
      }
      setDbConnected(Boolean(data?.dbConnected));
    } catch {
      // Keep graceful defaults when API is offline during pure preview
      setSettings(DEFAULT_BRAND_SETTINGS);
    }
  }, []);

  const refreshProperties = useCallback(async () => {
    try {
      const data = await apiGet('/api/properties');
      if (Array.isArray(data?.properties)) {
        // When DB is connected and has listings, show them.
        // If preview mode, keep curated 2 fallback properties.
        if (data.source === 'mongodb') {
          setProperties(data.properties.map(normalizeProperty));
        } else {
          setProperties(
            (data.properties.length > 0 ? data.properties : FALLBACK_PROPERTIES).map(
              normalizeProperty
            )
          );
        }
        setDataSource(data.source || 'preview');
      }
    } catch {
      setProperties(FALLBACK_PROPERTIES);
      setDataSource('preview');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    Promise.all([refreshSettings(), refreshProperties()]);
  }, [refreshSettings, refreshProperties]);

  return (
    <SiteContext.Provider
      value={{
        settings,
        setSettings,
        properties,
        setProperties,
        loading,
        dbConnected,
        dataSource,
        refreshSettings,
        refreshProperties,
      }}
    >
      {children}
    </SiteContext.Provider>
  );
}

export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error('useSite must be used inside SiteProvider');
  return ctx;
}
