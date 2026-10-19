'use client';

import React, { createContext, useContext } from 'react';
import { DEFAULT_SETTINGS, SiteSettingsData } from '@/lib/settings-defaults';

const SettingsContext = createContext<SiteSettingsData>(DEFAULT_SETTINGS);

export function SettingsProvider({
  settings,
  children,
}: {
  settings: SiteSettingsData;
  children: React.ReactNode;
}) {
  return <SettingsContext.Provider value={settings}>{children}</SettingsContext.Provider>;
}

export const useSettings = () => useContext(SettingsContext);
