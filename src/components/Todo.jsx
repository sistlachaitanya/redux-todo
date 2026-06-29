import { useSelector } from "react-redux";
import { deleteTodo, markAsDone } from "../features/todo/todoSlice";
import { useDispatch } from "react-redux";

export default function Todo() {
  const todos = useSelector((state) => state.todos);
  console.log(todos);
  const dispatch = useDispatch();

  const handleDelete = (id) => {
    dispatch(deleteTodo(id));
  };
  const handleMarkAsDone = (id) => {
    dispatch(markAsDone(id));
  };
  return (
    <>
      <h2>Task Management Application</h2>
      <ul>
        {todos.map((todo) => (
          <li
            key={todo.id}
            style={{
              textDecoration: todo.isDone ? "line-through" : "none",
            }}
          >
            {todo.task}
            <button onClick={() => handleDelete(todo.id)}>Delete</button>
            <button onClick={() => handleMarkAsDone(todo.id)}>Mark As Done</button>
          </li>
        ))}
      </ul>
    </>
  );
}
