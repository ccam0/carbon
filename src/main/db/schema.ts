import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core';

export const profileGroups = sqliteTable('profile_groups', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  color: text('color').notNull().default('#353fa1'),
  sortOrder: integer('sort_order').notNull().default(0),
  createdAt: text('created_at').notNull(),
  updatedAt: text('updated_at').notNull(),
});

export const profiles = sqliteTable('profiles', {
  id: text('id').primaryKey(),
  groupId: text('group_id').references(() => profileGroups.id, {
    onDelete: 'set null',
  }),
  billingFirstName: text('billing_first_name').notNull(),
  billingLastName: text('billing_last_name').notNull(),
  billingEmail: text('billing_email').notNull(),
  billingPhone: text('billing_phone'),
  billingAddress1: text('billing_address_1').notNull(),
  billingAddress2: text('billing_address_2'),
  billingCity: text('billing_city').notNull(),
  billingState: text('billing_state').notNull(),
  billingZip: text('billing_zip').notNull(),
  billingCountry: text('billing_country').notNull().default('US'),
  shippingSameAsBilling: integer('shipping_same_as_billing', {
    mode: 'boolean',
  })
    .notNull()
    .default(true),
  shippingFirstName: text('shipping_first_name'),
  shippingLastName: text('shipping_last_name'),
  shippingAddress1: text('shipping_address_1'),
  shippingAddress2: text('shipping_address_2'),
  shippingCity: text('shipping_city'),
  shippingState: text('shipping_state'),
  shippingZip: text('shipping_zip'),
  shippingCountry: text('shipping_country'),
  cardNumber: text('card_number').notNull(), // encrypted
  cardExpMonth: text('card_exp_month').notNull(),
  cardExpYear: text('card_exp_year').notNull(),
  cardCvv: text('card_cvv').notNull(), // encrypted
  cardholderName: text('cardholder_name').notNull(),
  cardBrand: text('card_brand'),
  onlyCheckoutOnce: integer('only_checkout_once', { mode: 'boolean' }).default(
    false
  ),
  tags: text('tags'), // JSON array
  notes: text('notes'),
  createdAt: text('created_at').notNull(),
  updatedAt: text('updated_at').notNull(),
  lastUsedAt: text('last_used_at'),
});

export const settings = sqliteTable('settings', {
  key: text('key').primaryKey(),
  value: text('value').notNull(), // JSON string
});
