import Database from 'better-sqlite3';
import { drizzle } from 'drizzle-orm/better-sqlite3';
import { app } from 'electron';
import path from 'path';
import * as schema from '../db/schema';

let db: ReturnType<typeof drizzle> | null = null;
let sqlite: Database.Database | null = null;

export function getDatabase() {
  if (!db) {
    throw new Error('Database not initialized. Call initDatabase() first.');
  }
  return db;
}

export function initDatabase() {
  const dbPath = path.join(app.getPath('userData'), 'carbon.db');
  sqlite = new Database(dbPath);

  // Enable WAL mode for better concurrent performance
  sqlite.pragma('journal_mode = WAL');
  sqlite.pragma('foreign_keys = ON');

  db = drizzle(sqlite, { schema });

  // Create tables if they don't exist
  sqlite.exec(`
    CREATE TABLE IF NOT EXISTS profile_groups (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      color TEXT NOT NULL DEFAULT '#353fa1',
      sort_order INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS profiles (
      id TEXT PRIMARY KEY,
      group_id TEXT REFERENCES profile_groups(id) ON DELETE SET NULL,
      billing_first_name TEXT NOT NULL,
      billing_last_name TEXT NOT NULL,
      billing_email TEXT NOT NULL,
      billing_phone TEXT,
      billing_address_1 TEXT NOT NULL,
      billing_address_2 TEXT,
      billing_city TEXT NOT NULL,
      billing_state TEXT NOT NULL,
      billing_zip TEXT NOT NULL,
      billing_country TEXT NOT NULL DEFAULT 'US',
      shipping_same_as_billing INTEGER NOT NULL DEFAULT 1,
      shipping_first_name TEXT,
      shipping_last_name TEXT,
      shipping_address_1 TEXT,
      shipping_address_2 TEXT,
      shipping_city TEXT,
      shipping_state TEXT,
      shipping_zip TEXT,
      shipping_country TEXT,
      card_number TEXT NOT NULL,
      card_exp_month TEXT NOT NULL,
      card_exp_year TEXT NOT NULL,
      card_cvv TEXT NOT NULL,
      cardholder_name TEXT NOT NULL,
      card_brand TEXT,
      only_checkout_once INTEGER DEFAULT 0,
      tags TEXT,
      notes TEXT,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      last_used_at TEXT
    );

    CREATE TABLE IF NOT EXISTS settings (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    );
  `);

  return db;
}

export function closeDatabase() {
  if (sqlite) {
    sqlite.close();
    sqlite = null;
    db = null;
  }
}
