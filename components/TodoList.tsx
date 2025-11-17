import { SelectTodo } from "@/lib/db/schema";
import { TodoItem } from "./TodoItem";

interface TodoListProps {
  todos: SelectTodo[];
}

export function TodoList({ todos }: TodoListProps) {
  return (
    <ul>
      {todos.map((todo: SelectTodo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </ul>
  );
}
