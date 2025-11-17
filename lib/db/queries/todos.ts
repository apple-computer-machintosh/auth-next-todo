import { db } from "..";
import { InsertTodo, SelectTodo, todosTable } from "../schema";
import { eq, asc } from "drizzle-orm";

export async function insertTodoToDb(todo: InsertTodo) {
  const result = await db.insert(todosTable).values(todo).returning();
  return result[0];
}

export async function getAllTodosToDb(page = 1, pageSize = 5) {
  return db
    .select()
    .from(todosTable)
    .orderBy(asc(todosTable.createdAt))
    .limit(pageSize)
    .offset((page - 1) * pageSize);
}

export async function getTodoByIdToDb(id: SelectTodo["id"]) {
  const result = await db
    .select()
    .from(todosTable)
    .where(eq(todosTable.id, id));
  return result[0];
}

export async function updateTodoToDb(
  id: SelectTodo["id"],
  data: Partial<Omit<SelectTodo, "id">>
) {
  const result = await db
    .update(todosTable)
    .set(data)
    .where(eq(todosTable.id, id))
    .returning();
  return result[0];
}

export async function deleteTodoToDb(id: SelectTodo["id"]) {
  await db.delete(todosTable).where(eq(todosTable.id, id));
}
