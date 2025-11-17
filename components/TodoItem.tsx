"use client";
import { SelectTodo } from "@/lib/db/schema";
import { Input } from "./ui/input";
import { updateTodo } from "@/app/todos/action";
import { useRouter } from "next/navigation";
import { useState } from "react";

interface TodoItemProps {
  todo: SelectTodo;
}

export function TodoItem({ todo }: TodoItemProps) {
  const router = useRouter();
  const [checked, setChecked] = useState(todo.checked);

  const handleToggleChecked = async () => {
    const newCheckState = !checked;

    // 失敗時のロールバックに必要な元の状態を保存
    const originalChecked = checked;

    setChecked(newCheckState);

    try {
      await updateTodo(todo.id, { checked: newCheckState });
      router.refresh();
    } catch (err) {
      setChecked(originalChecked);
      console.error("Todoの更新に失敗しました:", err);
      alert("更新に失敗しました。時間をおいて再試行してください。");
    }
  };

  return (
    <li className="flex items-center gap-4">
      <Input
        type="checkbox"
        className="w-auto"
        checked={checked}
        readOnly
        onClick={handleToggleChecked}
      />
      <span>{todo.task}</span>
    </li>
  );
}
