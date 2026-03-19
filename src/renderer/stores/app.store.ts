import { create } from 'zustand';
import type { NavigationModule } from '@shared/types';

interface AppState {
  activeModule: NavigationModule;
  sidebarCollapsed: boolean;
  setActiveModule: (module: NavigationModule) => void;
  toggleSidebar: () => void;
  setSidebarCollapsed: (collapsed: boolean) => void;
}

export const useAppStore = create<AppState>((set) => ({
  activeModule: 'profiles',
  sidebarCollapsed: false,
  setActiveModule: (module) => set({ activeModule: module }),
  toggleSidebar: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),
  setSidebarCollapsed: (collapsed) => set({ sidebarCollapsed: collapsed }),
}));
