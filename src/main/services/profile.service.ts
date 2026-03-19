import { eq, like, or, sql } from 'drizzle-orm';
import { v4 as uuid } from 'uuid';
import { getDatabase } from './database.service';
import { encrypt, decrypt } from './encryption.service';
import { profiles, profileGroups } from '../db/schema';
import type { ProfileInput, ProfileGroupInput, Profile, ProfileGroup } from '@shared/types';
import { detectCardBrand } from './card-utils';

function now(): string {
  return new Date().toISOString();
}

// --- Profile Groups ---

export async function getAllGroups(): Promise<ProfileGroup[]> {
  const db = getDatabase();
  const rows = await db
    .select()
    .from(profileGroups)
    .orderBy(profileGroups.sortOrder);
  return rows;
}

export async function createGroup(input: ProfileGroupInput): Promise<ProfileGroup> {
  const db = getDatabase();
  const group: ProfileGroup = {
    id: uuid(),
    name: input.name,
    color: input.color ?? '#353fa1',
    sortOrder: 0,
    createdAt: now(),
    updatedAt: now(),
  };
  await db.insert(profileGroups).values(group);
  return group;
}

export async function updateGroup(
  id: string,
  data: Partial<ProfileGroupInput>
): Promise<ProfileGroup | null> {
  const db = getDatabase();
  await db
    .update(profileGroups)
    .set({ ...data, updatedAt: now() })
    .where(eq(profileGroups.id, id));
  const [updated] = await db
    .select()
    .from(profileGroups)
    .where(eq(profileGroups.id, id));
  return updated ?? null;
}

export async function deleteGroup(id: string): Promise<void> {
  const db = getDatabase();
  // Profiles in this group get groupId set to null (ON DELETE SET NULL)
  await db.delete(profileGroups).where(eq(profileGroups.id, id));
}

export async function reorderGroups(
  orderedIds: string[]
): Promise<void> {
  const db = getDatabase();
  for (let i = 0; i < orderedIds.length; i++) {
    await db
      .update(profileGroups)
      .set({ sortOrder: i })
      .where(eq(profileGroups.id, orderedIds[i]));
  }
}

// --- Profiles ---

function decryptProfile(row: typeof profiles.$inferSelect): Profile {
  return {
    ...row,
    cardNumber: decrypt(row.cardNumber),
    cardCvv: decrypt(row.cardCvv),
    cardBrand: (row.cardBrand as Profile['cardBrand']) ?? null,
    shippingSameAsBilling: row.shippingSameAsBilling ?? true,
    onlyCheckoutOnce: row.onlyCheckoutOnce ?? false,
    tags: row.tags ? JSON.parse(row.tags) : [],
  };
}

export async function getAllProfiles(groupId?: string): Promise<Profile[]> {
  const db = getDatabase();
  let query = db.select().from(profiles);
  if (groupId) {
    query = query.where(eq(profiles.groupId, groupId)) as typeof query;
  }
  const rows = await query;
  return rows.map(decryptProfile);
}

export async function getProfileById(id: string): Promise<Profile | null> {
  const db = getDatabase();
  const [row] = await db.select().from(profiles).where(eq(profiles.id, id));
  return row ? decryptProfile(row) : null;
}

export async function createProfile(input: ProfileInput): Promise<Profile> {
  const db = getDatabase();
  const id = uuid();
  const timestamp = now();
  const cardBrand = detectCardBrand(input.cardNumber);

  const record = {
    id,
    groupId: input.groupId ?? null,
    billingFirstName: input.billingFirstName,
    billingLastName: input.billingLastName,
    billingEmail: input.billingEmail,
    billingPhone: input.billingPhone ?? null,
    billingAddress1: input.billingAddress1,
    billingAddress2: input.billingAddress2 ?? null,
    billingCity: input.billingCity,
    billingState: input.billingState,
    billingZip: input.billingZip,
    billingCountry: input.billingCountry ?? 'US',
    shippingSameAsBilling: input.shippingSameAsBilling ?? true,
    shippingFirstName: input.shippingFirstName ?? null,
    shippingLastName: input.shippingLastName ?? null,
    shippingAddress1: input.shippingAddress1 ?? null,
    shippingAddress2: input.shippingAddress2 ?? null,
    shippingCity: input.shippingCity ?? null,
    shippingState: input.shippingState ?? null,
    shippingZip: input.shippingZip ?? null,
    shippingCountry: input.shippingCountry ?? null,
    cardNumber: encrypt(input.cardNumber),
    cardExpMonth: input.cardExpMonth,
    cardExpYear: input.cardExpYear,
    cardCvv: encrypt(input.cardCvv),
    cardholderName: input.cardholderName,
    cardBrand,
    onlyCheckoutOnce: input.onlyCheckoutOnce ?? false,
    tags: JSON.stringify(input.tags ?? []),
    notes: input.notes ?? null,
    createdAt: timestamp,
    updatedAt: timestamp,
    lastUsedAt: null,
  };

  await db.insert(profiles).values(record);
  return decryptProfile(record);
}

export async function createManyProfiles(
  inputs: ProfileInput[]
): Promise<Profile[]> {
  const results: Profile[] = [];
  for (const input of inputs) {
    results.push(await createProfile(input));
  }
  return results;
}

export async function updateProfile(
  id: string,
  data: Partial<ProfileInput>
): Promise<Profile | null> {
  const db = getDatabase();
  const updateData: Record<string, unknown> = { updatedAt: now() };

  for (const [key, value] of Object.entries(data)) {
    if (key === 'cardNumber' && typeof value === 'string') {
      updateData.cardNumber = encrypt(value);
      updateData.cardBrand = detectCardBrand(value);
    } else if (key === 'cardCvv' && typeof value === 'string') {
      updateData.cardCvv = encrypt(value);
    } else if (key === 'tags' && Array.isArray(value)) {
      updateData.tags = JSON.stringify(value);
    } else {
      updateData[key] = value;
    }
  }

  await db.update(profiles).set(updateData).where(eq(profiles.id, id));
  return getProfileById(id);
}

export async function deleteProfile(id: string): Promise<void> {
  const db = getDatabase();
  await db.delete(profiles).where(eq(profiles.id, id));
}

export async function deleteManyProfiles(ids: string[]): Promise<void> {
  const db = getDatabase();
  for (const id of ids) {
    await db.delete(profiles).where(eq(profiles.id, id));
  }
}

export async function duplicateProfile(id: string): Promise<Profile | null> {
  const existing = await getProfileById(id);
  if (!existing) return null;

  const { id: _, createdAt, updatedAt, lastUsedAt, ...rest } = existing;
  return createProfile({
    ...rest,
    tags: rest.tags,
  });
}

export async function moveProfilesToGroup(
  ids: string[],
  groupId: string | null
): Promise<void> {
  const db = getDatabase();
  for (const id of ids) {
    await db
      .update(profiles)
      .set({ groupId, updatedAt: now() })
      .where(eq(profiles.id, id));
  }
}

export async function getProfileCount(groupId?: string): Promise<number> {
  const db = getDatabase();
  let query = db
    .select({ count: sql<number>`count(*)` })
    .from(profiles);
  if (groupId) {
    query = query.where(eq(profiles.groupId, groupId)) as typeof query;
  }
  const [result] = await query;
  return result?.count ?? 0;
}
