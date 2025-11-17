import { eq } from "drizzle-orm";
import { db } from ".";
import { todosTable } from "./schema";

async function main() {
  const todo: typeof todosTable.$inferInsert = {
    task: "drizzleの習得",
  };

  const [insertedTodo] = await db
    .insert(todosTable)
    .values(todo)
    .returning({ insertedId: todosTable.id });

  const newId = insertedTodo.insertedId;

  console.log(`New task created ${newId}`);

  const todos = await db.select().from(todosTable);
  console.log("Getting all todos from the database:", todos);

  await db
    .update(todosTable)
    .set({ task: "drizzleとNext.jsの習得" })
    .where(eq(todosTable.id, newId));
  console.log("Todo task updated!");

  await db.delete(todosTable).where(eq(todosTable.id, newId));
  console.log("Task deleted!");
}

main();
