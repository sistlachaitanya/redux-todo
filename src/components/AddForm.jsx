import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTodo } from "../features/todo/todoSlice";

export default function AddForm() {
  const [task, setTask] = useState("");
  const dispatch = useDispatch();

  let handleChange = (e) => {
    setTask(e.target.value);
  };
  let submitHandler = (e) => {
    e.preventDefault();
    console.log(task);
    dispatch(addTodo(task));
    setTask("");
  };
  return (
    <>
      <h2>Add Todo</h2>
      <form onSubmit={submitHandler}>
        <input type="text" value={task} onChange={handleChange} />
        <button>Add</button>
      </form>
    </>
  );
}
