import {
  pgTable,
  uuid,
  varchar,
  text,
  integer,
  timestamp,
  jsonb,
  doublePrecision,
} from "drizzle-orm/pg-core";

export const events = pgTable("events", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  date: timestamp("date", { withTimezone: true }).notNull(),
  venue: varchar("venue", { length: 255 }).notNull(),
  description: text("description"),
  totalTickets: integer("total_tickets").notNull(),
  bookedTickets: integer("booked_tickets").notNull().default(0),
  basePrice: doublePrecision("base_price").notNull(),
  currentPrice: doublePrecision("current_price").notNull(),
  floorPrice: doublePrecision("floor_price").notNull(),
  ceilingPrice: doublePrecision("ceiling_price").notNull(),

  pricingRules: jsonb("pricing_rules").$type<Record<string, any>>().notNull(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});
