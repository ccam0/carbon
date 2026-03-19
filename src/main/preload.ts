import { contextBridge, ipcRenderer } from 'electron';

const api = {
  profiles: {
    getAll: (groupId?: string) => ipcRenderer.invoke('profiles:getAll', groupId),
    getById: (id: string) => ipcRenderer.invoke('profiles:getById', id),
    create: (profile: unknown) => ipcRenderer.invoke('profiles:create', profile),
    createMany: (profiles: unknown[]) => ipcRenderer.invoke('profiles:createMany', profiles),
    update: (id: string, data: unknown) => ipcRenderer.invoke('profiles:update', id, data),
    delete: (id: string) => ipcRenderer.invoke('profiles:delete', id),
    deleteMany: (ids: string[]) => ipcRenderer.invoke('profiles:deleteMany', ids),
    duplicate: (id: string) => ipcRenderer.invoke('profiles:duplicate', id),
    moveToGroup: (ids: string[], groupId: string | null) =>
      ipcRenderer.invoke('profiles:moveToGroup', ids, groupId),
    getCount: (groupId?: string) => ipcRenderer.invoke('profiles:getCount', groupId),
    generate: (options: unknown) => ipcRenderer.invoke('profiles:generate', options),
  },
  groups: {
    getAll: () => ipcRenderer.invoke('profiles:groups:getAll'),
    create: (input: unknown) => ipcRenderer.invoke('profiles:groups:create', input),
    update: (id: string, data: unknown) => ipcRenderer.invoke('profiles:groups:update', id, data),
    delete: (id: string) => ipcRenderer.invoke('profiles:groups:delete', id),
    reorder: (orderedIds: string[]) => ipcRenderer.invoke('profiles:groups:reorder', orderedIds),
  },
} as const;

contextBridge.exposeInMainWorld('api', api);

export type CarbonAPI = typeof api;
