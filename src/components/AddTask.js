import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { createTask } from "../features/tasks/tasksSlice";
import TaskForm from "./TaskForm";

export default function AddTask() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector((state) => state.tasks);

  const [form, setForm] = useState({
    title: "",
    description: "",
    status: "pending",
  });

  const onChange = (e) =>
    // console.log("e: ", e)
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    // console.log("e: ", e)
    e.preventDefault();
    try {
      await dispatch(createTask(form)).unwrap();
      navigate("/");
    } catch (err) {
      // errors surfaced by slice
    }
  };

  return (
    <div>
      <h2>Add Task</h2>
      {loading && <div className="spinner">Saving...</div>}
      {error && <div className="alert">{error}</div>}
      <TaskForm
        form={form}
        onChange={onChange}
        onSubmit={onSubmit}
        submitText="Create"
      />
    </div>
  );
}
