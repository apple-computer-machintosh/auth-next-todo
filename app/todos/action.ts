"use server";
import { getAllTodos, insertTodo } from "@/lib/db/queries/todos";
import "dotenv/config";
import { revalidatePath } from "next/cache";

export async function createTodo(formData: FormData) {
  const task = formData.get("task");

  if (!task || typeof task !== "string") {
    return { success: false, message: "タスクを入力してください" };
  }

  try {
    await insertTodo({ task: task, checked: false });
    revalidatePath("/todos");
    return { success: true, message: `タスク:${task}が追加されました` };
  } catch (err) {
    console.error("データベースへの挿入エラー:", err);
    return { success: false, message: "タスクを追加できませんでした。" };
  }
}

export async function fetchTodo() {
  try {
    const todos = await getAllTodos();
    return todos;
  } catch (err) {
    console.error("データベースの取得エラー:", err);
    return { success: false, message: "タスクを取得できませんでした。" };
  }
}
