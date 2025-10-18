# Task Management App - Frontend

## **Overview**

This is the **frontend** of the Task Management App, built using **React** and **Redux Toolkit**.

### **Features**

- **Dashboard (/):** View a list of all tasks in table/card format.
- **Add Task (/add):** Form to create a new task with title, description, and status.
- **Edit Task (/task/:id):** Edit an existing task or delete it.
- **State Management:** Redux Toolkit (`tasksSlice`) manages tasks, loading states, and errors.
- **API Integration:** Fully connected to backend REST API (`http://localhost:5000/api/tasks`).
- **Loading & Error Handling:**

  - Shows **alerts** for errors.

- **Responsive UI:** Clean design suitable for desktop and mobile.

---

## **Setup Instructions**

### **1. Install Dependencies**

Navigate to the frontend folder and install dependencies:

```bash
cd frontend
npm install
```

**Dependencies include:**

- `react`, `react-dom`
- `react-router-dom` for routing
- `@reduxjs/toolkit`, `react-redux` for state management
- `axios` for API calls

---

### **2. Start the Development Server**

```bash
npm start
```

- Runs on **[http://localhost:3000](http://localhost:3000)**
- Make sure the **backend server is running** on `http://localhost:5000` for API requests to work.

---

## **Usage**

### **Pages**

1. **Dashboard (`/`)**

   - Shows all tasks in table format.
   - Tasks include: `title`, `description`, `status`, `createdAt`.
   - **Edit/Delete buttons** for each task.

2. **Add Task (`/add`)**

   - Form with fields:

     - Title (required)
     - Description (required)
     - Status (`pending` or `completed`)

   - On submit → calls `POST /api/tasks` and redirects to dashboard.

3. **Edit Task (`/task/:id`)**

   - Fetches a single task using `GET /api/tasks/:id`.
   - Editable fields pre-filled with current data.
   - Update → calls `PUT /api/tasks/:id`.
   - Delete → calls `DELETE /api/tasks/:id` and redirects to dashboard.

---

### **Redux State & API Integration**

- **tasksSlice.js**

  - Stores `tasks` array, `error` messages, and `selectedTask`.
  - Uses **`createAsyncThunk`** for API calls:

    - `fetchTasks`, `addTask`, `fetchTaskById`, `updateTask`, `deleteTask`.

---

## **Testing Notes**

- Ensure the **backend is running** at `http://localhost:5000`.

- Test API integration via:

  - Adding a task in `/add`
  - Editing/deleting from the dashboard
  - Observing console logs for API responses and Redux state

---

## **Scripts**

| Command         | Description                                                      |
| --------------- | ---------------------------------------------------------------- |
| `npm start`     | Runs the frontend in development mode at `http://localhost:3000` |
| `npm run build` | Builds the app for production                                    |
| `npm test`      | Runs test suite (if configured)                                  |
