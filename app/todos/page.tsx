import { TodoForm } from "@/components/TodoForm";
import { TodoList } from "@/components/TodoList";

export default function Page() {
  return (
    <div className="container mx-auto">
      <TodoForm />
      <TodoList />
    </div>
  );
}
