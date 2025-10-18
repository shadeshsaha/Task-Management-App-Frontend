export default function TaskForm({ form, onChange, onSubmit, submitText }) {
  return (
    <form onSubmit={onSubmit}>
      <div className="form-row">
        <label>Title</label>
        <input
          className="input"
          name="title"
          value={form.title}
          onChange={onChange}
          required
        />
      </div>

      <div className="form-row">
        <label>Description</label>
        <textarea
          className="input"
          name="description"
          value={form.description}
          onChange={onChange}
          required
          rows={4}
        />
      </div>

      <div className="form-row">
        <label>Status</label>
        <select
          name="status"
          value={form.status}
          onChange={onChange}
          className="input"
        >
          <option value="pending">Pending</option>
          <option value="completed">Completed</option>
        </select>
      </div>

      <div style={{ display: "flex", gap: 8 }}>
        <button className="button primary" type="submit">
          {submitText}
        </button>
      </div>
    </form>
  );
}
