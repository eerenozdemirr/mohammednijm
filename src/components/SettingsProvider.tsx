'use client';

import React, { createContext, useContext } from 'react';
import { DEFAULT_PHOTO_URL, DEFAULT_SETTINGS, SiteSettingsData } from '@/lib/settings-defaults';

const SettingsContext = createContext<SiteSettingsData>({ ...DEFAULT_SETTINGS, photoUrl: DEFAULT_PHOTO_URL });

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
