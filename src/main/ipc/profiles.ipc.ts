import { ipcMain } from 'electron';
import { z } from 'zod';
import * as profileService from '../services/profile.service';
import { generateProfiles } from '../services/random-data.service';

const profileInputSchema = z.object({
  groupId: z.string().uuid().nullable().optional(),
  billingFirstName: z.string().min(1).max(100),
  billingLastName: z.string().min(1).max(100),
  billingEmail: z.string().email().max(255),
  billingPhone: z.string().max(30).nullable().optional(),
  billingAddress1: z.string().min(1).max(255),
  billingAddress2: z.string().max(255).nullable().optional(),
  billingCity: z.string().min(1).max(100),
  billingState: z.string().min(1).max(100),
  billingZip: z.string().min(1).max(20),
  billingCountry: z.string().length(2).optional(),
  shippingSameAsBilling: z.boolean().optional(),
  shippingFirstName: z.string().max(100).nullable().optional(),
  shippingLastName: z.string().max(100).nullable().optional(),
  shippingAddress1: z.string().max(255).nullable().optional(),
  shippingAddress2: z.string().max(255).nullable().optional(),
  shippingCity: z.string().max(100).nullable().optional(),
  shippingState: z.string().max(100).nullable().optional(),
  shippingZip: z.string().max(20).nullable().optional(),
  shippingCountry: z.string().length(2).nullable().optional(),
  cardNumber: z.string().min(13).max(19),
  cardExpMonth: z.string().min(1).max(2),
  cardExpYear: z.string().length(4),
  cardCvv: z.string().min(3).max(4),
  cardholderName: z.string().min(1).max(200),
  onlyCheckoutOnce: z.boolean().optional(),
  tags: z.array(z.string()).optional(),
  notes: z.string().nullable().optional(),
});

const groupInputSchema = z.object({
  name: z.string().min(1).max(100),
  color: z.string().regex(/^#[0-9a-fA-F]{6}$/).optional(),
});

const generateOptionsSchema = z.object({
  count: z.number().int().min(1).max(1000),
  groupId: z.string().uuid().optional(),
  region: z.enum(['US', 'UK', 'CA', 'AU']),
  emailDomain: z.string().min(1).max(100),
  emailPattern: z.enum(['first.last', 'firstlast', 'flast', 'firstl', 'random']),
  generateFields: z.object({
    firstName: z.boolean(),
    lastName: z.boolean(),
    email: z.boolean(),
    phone: z.boolean(),
    address: z.boolean(),
  }),
});

export function registerProfileIpc() {
  // --- Groups ---
  ipcMain.handle('profiles:groups:getAll', async () => {
    return profileService.getAllGroups();
  });

  ipcMain.handle('profiles:groups:create', async (_event, input: unknown) => {
    const validated = groupInputSchema.parse(input);
    return profileService.createGroup(validated);
  });

  ipcMain.handle('profiles:groups:update', async (_event, id: unknown, data: unknown) => {
    const validatedId = z.string().uuid().parse(id);
    const validatedData = groupInputSchema.partial().parse(data);
    return profileService.updateGroup(validatedId, validatedData);
  });

  ipcMain.handle('profiles:groups:delete', async (_event, id: unknown) => {
    const validatedId = z.string().uuid().parse(id);
    return profileService.deleteGroup(validatedId);
  });

  ipcMain.handle('profiles:groups:reorder', async (_event, orderedIds: unknown) => {
    const validated = z.array(z.string().uuid()).parse(orderedIds);
    return profileService.reorderGroups(validated);
  });

  // --- Profiles ---
  ipcMain.handle('profiles:getAll', async (_event, groupId: unknown) => {
    const validatedGroupId = groupId
      ? z.string().uuid().parse(groupId)
      : undefined;
    return profileService.getAllProfiles(validatedGroupId);
  });

  ipcMain.handle('profiles:getById', async (_event, id: unknown) => {
    const validatedId = z.string().uuid().parse(id);
    return profileService.getProfileById(validatedId);
  });

  ipcMain.handle('profiles:create', async (_event, input: unknown) => {
    const validated = profileInputSchema.parse(input);
    return profileService.createProfile(validated);
  });

  ipcMain.handle('profiles:createMany', async (_event, inputs: unknown) => {
    const validated = z.array(profileInputSchema).parse(inputs);
    return profileService.createManyProfiles(validated);
  });

  ipcMain.handle('profiles:update', async (_event, id: unknown, data: unknown) => {
    const validatedId = z.string().uuid().parse(id);
    const validatedData = profileInputSchema.partial().parse(data);
    return profileService.updateProfile(validatedId, validatedData);
  });

  ipcMain.handle('profiles:delete', async (_event, id: unknown) => {
    const validatedId = z.string().uuid().parse(id);
    return profileService.deleteProfile(validatedId);
  });

  ipcMain.handle('profiles:deleteMany', async (_event, ids: unknown) => {
    const validated = z.array(z.string().uuid()).parse(ids);
    return profileService.deleteManyProfiles(validated);
  });

  ipcMain.handle('profiles:duplicate', async (_event, id: unknown) => {
    const validatedId = z.string().uuid().parse(id);
    return profileService.duplicateProfile(validatedId);
  });

  ipcMain.handle('profiles:moveToGroup', async (_event, ids: unknown, groupId: unknown) => {
    const validatedIds = z.array(z.string().uuid()).parse(ids);
    const validatedGroupId = z.string().uuid().nullable().parse(groupId);
    return profileService.moveProfilesToGroup(validatedIds, validatedGroupId);
  });

  ipcMain.handle('profiles:getCount', async (_event, groupId: unknown) => {
    const validatedGroupId = groupId
      ? z.string().uuid().parse(groupId)
      : undefined;
    return profileService.getProfileCount(validatedGroupId);
  });

  // --- Generation ---
  ipcMain.handle('profiles:generate', async (_event, options: unknown) => {
    const validated = generateOptionsSchema.parse(options);
    const generated = generateProfiles(validated);
    return profileService.createManyProfiles(generated);
  });
}
