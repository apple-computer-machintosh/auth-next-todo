import { createTodo } from "@/app/todos/action";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";

export function TodoForm() {
  return (
    <form action={createTodo} className="flex justify-between">
      <Label htmlFor="task">タスクを入力</Label>
      <Input type="text" id="task" name="task" required />
      <Button type="submit">追加</Button>
    </form>
  );
}
