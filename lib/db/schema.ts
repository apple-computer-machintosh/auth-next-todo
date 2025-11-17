import {
  pgTable,
  uuid,
  boolean,
  timestamp,
  varchar,
} from "drizzle-orm/pg-core";

export const id = uuid("id").primaryKey().defaultRandom();

export const createdAt = timestamp("created_at", { withTimezone: true })
  .defaultNow()
  .notNull();

export const updatedAt = timestamp("updated_at", { withTimezone: true })
  .defaultNow()
  .notNull();

export const todosTable = pgTable("todos", {
  id: id,
  task: varchar({ length: 255 }).notNull(),
  checked: boolean().default(false).notNull(),
  createdAt: createdAt,
  updatedAt: updatedAt,
});

export type InsertTodo = typeof todosTable.$inferInsert;
export type SelectTodo = typeof todosTable.$inferSelect;
