import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import {
  clearCurrent,
  deleteTask,
  fetchTask,
  updateTask,
} from "../features/tasks/tasksSlice";
import TaskForm from "./TaskForm";

export default function EditTask() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { current, loading, error } = useSelector((state) => state.tasks);
  const [form, setForm] = useState({
    title: "",
    description: "",
    status: "pending",
  });

  useEffect(() => {
    dispatch(fetchTask(id));
    return () => dispatch(clearCurrent());
  }, [dispatch, id]);

  useEffect(() => {
    if (current)
      setForm({
        title: current.title,
        description: current.description,
        status: current.status,
      });
  }, [current]);

  const onChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      await dispatch(updateTask({ id, updates: form })).unwrap();
      navigate("/");
    } catch (err) {
      // handled by slice
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Delete this task?")) return;
    await dispatch(deleteTask(Number(id)));
    navigate("/");
  };

  if (loading && !current) return <div className="spinner">Loading...</div>;
  if (error) return <div className="alert">{error}</div>;
  if (!current) return <div className="small">Task not found.</div>;

  return (
    <div>
      <h2>Edit Task</h2>
      <TaskForm
        form={form}
        onChange={onChange}
        onSubmit={onSubmit}
        submitText="Update"
      />
      <div style={{ marginTop: 12 }}>
        <button className="button danger" onClick={handleDelete}>
          Delete Task
        </button>
      </div>
    </div>
  );
}
