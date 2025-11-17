import { db } from "..";
import { InsertTodo, SelectTodo, todosTable } from "../schema";
import { eq, asc } from "drizzle-orm";

export async function insertTodo(todo: InsertTodo) {
  // console.log("todo:", todo);
  await db.insert(todosTable).values(todo);
}

// export async function getAllTodos(
//   page = 1,
//   pageSize = 5
// ): Promise<
//   Array<{
//     todosCount: number;
//     id: string;
//     task: string;
//     checked: boolean;
//     createdAt: Date;
//   }>
// > {
//   return await db
//     .select()
//     .from(todosTable)
//     .orderBy(asc(todosTable.createdAt))
//     .limit(pageSize)
//     .offset((page - 1) * pageSize);
// }

export async function getAllTodos(page = 1, pageSize = 5) {
  return db
    .select()
    .from(todosTable)
    .orderBy(asc(todosTable.createdAt))
    .limit(pageSize)
    .offset((page - 1) * pageSize);
}

export async function getTodoById(id: SelectTodo["id"]) {
  return db.select().from(todosTable).where(eq(todosTable.id, id));
}

export async function updateTodo(
  id: SelectTodo["id"],
  data: Partial<Omit<SelectTodo, "id">>
) {
  await db.update(todosTable).set(data).where(eq(todosTable.id, id));
}

export async function deleteTodo(id: SelectTodo["id"]) {
  await db.delete(todosTable).where(eq(todosTable.id, id));
}
