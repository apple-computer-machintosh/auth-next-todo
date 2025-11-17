import { fetchTodo } from "@/app/todos/action";
import { SelectTodo } from "@/lib/db/schema";

export async function TodoList() {
  const todos = await fetchTodo();

  if (!Array.isArray(todos)) {
    console.error("fetchTodoには値がありません");
    return <div>Todoが見つかりませんでした。</div>;
  }

  return (
    <ul>
      {todos.map((todo: SelectTodo) => (
        <li key={todo.id}>
          <span>{todo.task}</span>
        </li>
      ))}
    </ul>
  );
}
