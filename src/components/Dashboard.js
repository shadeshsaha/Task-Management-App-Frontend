import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { deleteTask, fetchTasks } from "../features/tasks/tasksSlice";

export default function Dashboard() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { items, loading, error } = useSelector((state) => state.tasks);

  useEffect(() => {
    dispatch(fetchTasks());
  }, [dispatch]);

  const onDelete = (id) => {
    // console.log("id: ", id)
    if (!window.confirm("Delete this task?")) return;
    dispatch(deleteTask(id));
  };

  return (
    <div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h2>All Tasks</h2>
        <Link to="/add" className="button primary">
          + Add Task
        </Link>
      </div>

      {loading && <div className="spinner">Loading...</div>}
      {error && <div className="alert">{error}</div>}

      {!loading && items.length === 0 && (
        <div className="small">No tasks yet — click Add Task.</div>
      )}

      {!loading && items.length > 0 && (
        <table className="table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Description</th>
              <th>Status</th>
              <th>Created</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map((task) => (
              <tr key={task.id}>
                <td style={{ width: 180 }}>{task.title}</td>
                <td>{task.description}</td>
                <td style={{ width: 110 }}>{task.status}</td>
                <td className="small" style={{ width: 160 }}>
                  {new Date(task.createdAt).toLocaleString()}
                </td>
                <td style={{ width: 160 }}>
                  <button
                    className="button"
                    onClick={() => navigate(`/task/${task.id}`)}
                  >
                    Edit
                  </button>{" "}
                  <button
                    className="button danger"
                    onClick={() => onDelete(task.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
