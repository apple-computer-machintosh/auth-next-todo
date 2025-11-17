import { TodoForm } from "@/components/TodoForm";
import { TodoList } from "@/components/TodoList";
import { getAllTodosToDb } from "@/lib/db/queries/todos";

export default async function Page() {
  const todos = await getAllTodosToDb();

  return (
    <div className="container mx-auto">
      <TodoForm />
      <TodoList todos={todos} />
    </div>
  );
}
