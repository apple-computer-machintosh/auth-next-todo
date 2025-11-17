"use server";
import { insertTodoToDb, updateTodoToDb } from "@/lib/db/queries/todos";
import { SelectTodo } from "@/lib/db/schema";
import "dotenv/config";
import { revalidatePath } from "next/cache";

export async function createTodo(
  formData: FormData
): Promise<{ success: boolean; message: string; data?: SelectTodo }> {
  const task = formData.get("task");

  if (!task || typeof task !== "string") {
    return { success: false, message: "タスクを入力してください" };
  }

  try {
    const newTodo = await insertTodoToDb({ task: task, checked: false });

    if (!newTodo) {
      throw new Error(
        "タスクはデータベースに挿入されましたが、IDを取得できませんでした。"
      );
    }

    revalidatePath("/todos");

    return {
      success: true,
      message: `タスク:${task}が追加されました`,
      data: newTodo,
    };
  } catch (err) {
    // errはunknownであるため、Errorオブジェクトである事の家訓
    const error =
      err instanceof Error ? err : new Error("不明なデータベースエラー");

    console.error("データベースの操作中に致命的なエラーが発生しました", error);
    return { success: false, message: "タスクを追加できませんでした。" };
  }
}

export async function updateTodo(
  id: string,
  updates: { task?: string; checked?: boolean }
): Promise<{ success: boolean; message: string; data?: SelectTodo }> {
  if (typeof id !== "string" || !id) {
    return { success: false, message: "Todo IDが不正です。" };
  }

  try {
    const updatedTodo = await updateTodoToDb(id, updates);

    if (!updatedTodo) {
      return {
        success: false,
        message: "指定されたIDのTodoが見つかりません。",
      };
    }

    return {
      success: true,
      message: "Todoが正常に更新されました。",
      data: updatedTodo,
    };
  } catch (err) {
    const error =
      err instanceof Error ? err : new Error("不明なデータベースエラー");
    console.error("データベースの操作中に致命的なエラーが発生しました", error);
    return { success: false, message: "タスクを更新できませんでした" };
  }
}
