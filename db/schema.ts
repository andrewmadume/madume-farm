// Intentionally empty by default.
// Add Drizzle tables here when the site actually needs a database.
// See examples/d1/db/schema.ts for an opt-in example.
import { sqliteTable,text,integer } from 'drizzle-orm/sqlite-core';
export const content=sqliteTable('content',{key:text('key').primaryKey(),value:text('value').notNull()});
export const enquiries=sqliteTable('enquiries',{id:text('id').primaryKey(),data:text('data').notNull(),created:text('created').notNull()});
export const rateLimits=sqliteTable('rate_limits',{key:text('key').primaryKey(),count:integer('count').notNull(),expires:integer('expires').notNull()});
