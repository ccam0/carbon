import { create } from 'zustand';
import type { Profile, ProfileGroup, ProfileInput, ProfileGroupInput, GenerateProfilesOptions } from '@shared/types';

interface ProfilesState {
  profiles: Profile[];
  groups: ProfileGroup[];
  selectedIds: Set<string>;
  activeGroupId: string | null;
  editingProfileId: string | null;
  searchQuery: string;
  cardTypeFilter: string | null;
  isLoading: boolean;

  // Actions
  loadProfiles: (groupId?: string) => Promise<void>;
  loadGroups: () => Promise<void>;
  createProfile: (input: ProfileInput) => Promise<Profile>;
  updateProfile: (id: string, data: Partial<ProfileInput>) => Promise<void>;
  deleteProfile: (id: string) => Promise<void>;
  deleteSelected: () => Promise<void>;
  duplicateProfile: (id: string) => Promise<void>;
  moveSelectedToGroup: (groupId: string | null) => Promise<void>;
  generateProfiles: (options: GenerateProfilesOptions) => Promise<Profile[]>;

  createGroup: (input: ProfileGroupInput) => Promise<ProfileGroup>;
  updateGroup: (id: string, data: Partial<ProfileGroupInput>) => Promise<void>;
  deleteGroup: (id: string) => Promise<void>;

  setActiveGroupId: (id: string | null) => void;
  setEditingProfileId: (id: string | null) => void;
  setSearchQuery: (query: string) => void;
  setCardTypeFilter: (filter: string | null) => void;
  toggleSelection: (id: string) => void;
  selectAll: () => void;
  clearSelection: () => void;
  setSelection: (ids: string[]) => void;
}

export const useProfilesStore = create<ProfilesState>((set, get) => ({
  profiles: [],
  groups: [],
  selectedIds: new Set(),
  activeGroupId: null,
  editingProfileId: null,
  searchQuery: '',
  cardTypeFilter: null,
  isLoading: false,

  loadProfiles: async (groupId) => {
    set({ isLoading: true });
    try {
      const profiles = await window.api.profiles.getAll(groupId);
      set({ profiles, isLoading: false });
    } catch {
      set({ isLoading: false });
    }
  },

  loadGroups: async () => {
    const groups = await window.api.groups.getAll();
    set({ groups });
  },

  createProfile: async (input) => {
    const profile = await window.api.profiles.create(input);
    const { activeGroupId } = get();
    await get().loadProfiles(activeGroupId ?? undefined);
    return profile;
  },

  updateProfile: async (id, data) => {
    await window.api.profiles.update(id, data);
    const { activeGroupId } = get();
    await get().loadProfiles(activeGroupId ?? undefined);
  },

  deleteProfile: async (id) => {
    await window.api.profiles.delete(id);
    const { activeGroupId, selectedIds } = get();
    const newSelected = new Set(selectedIds);
    newSelected.delete(id);
    set({ selectedIds: newSelected });
    await get().loadProfiles(activeGroupId ?? undefined);
  },

  deleteSelected: async () => {
    const { selectedIds, activeGroupId } = get();
    await window.api.profiles.deleteMany(Array.from(selectedIds));
    set({ selectedIds: new Set() });
    await get().loadProfiles(activeGroupId ?? undefined);
  },

  duplicateProfile: async (id) => {
    await window.api.profiles.duplicate(id);
    const { activeGroupId } = get();
    await get().loadProfiles(activeGroupId ?? undefined);
  },

  moveSelectedToGroup: async (groupId) => {
    const { selectedIds, activeGroupId } = get();
    await window.api.profiles.moveToGroup(Array.from(selectedIds), groupId);
    set({ selectedIds: new Set() });
    await get().loadProfiles(activeGroupId ?? undefined);
  },

  generateProfiles: async (options) => {
    const profiles = await window.api.profiles.generate(options);
    const { activeGroupId } = get();
    await get().loadProfiles(activeGroupId ?? undefined);
    return profiles;
  },

  createGroup: async (input) => {
    const group = await window.api.groups.create(input);
    await get().loadGroups();
    return group;
  },

  updateGroup: async (id, data) => {
    await window.api.groups.update(id, data);
    await get().loadGroups();
  },

  deleteGroup: async (id) => {
    await window.api.groups.delete(id);
    const { activeGroupId } = get();
    if (activeGroupId === id) {
      set({ activeGroupId: null });
    }
    await get().loadGroups();
    await get().loadProfiles(get().activeGroupId ?? undefined);
  },

  setActiveGroupId: (id) => {
    set({ activeGroupId: id, selectedIds: new Set() });
    get().loadProfiles(id ?? undefined);
  },

  setEditingProfileId: (id) => set({ editingProfileId: id }),
  setSearchQuery: (query) => set({ searchQuery: query }),
  setCardTypeFilter: (filter) => set({ cardTypeFilter: filter }),

  toggleSelection: (id) => {
    const { selectedIds } = get();
    const newSelected = new Set(selectedIds);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    set({ selectedIds: newSelected });
  },

  selectAll: () => {
    const { profiles } = get();
    set({ selectedIds: new Set(profiles.map((p) => p.id)) });
  },

  clearSelection: () => set({ selectedIds: new Set() }),

  setSelection: (ids) => set({ selectedIds: new Set(ids) }),
}));
