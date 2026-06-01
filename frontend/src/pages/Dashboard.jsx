import {
  useEffect,
  useState,
} from "react";

import API from "../services/api";

function Dashboard() {
  const [tasks, setTasks] =
    useState([]);

  const [title, setTitle] =
    useState("");

  const [
    description,
    setDescription,
  ] = useState("");

  const fetchTasks =
    async () => {
      const res =
        await API.get("/tasks");

      setTasks(
        res.data.tasks
      );
    };

  useEffect(() => {
    fetchTasks();
  }, []);

  const addTask =
    async () => {
      await API.post(
        "/tasks",
        {
          title,
          description,
        }
      );

      setTitle("");
      setDescription("");

      fetchTasks();
    };

  const deleteTask =
    async (id) => {
      await API.delete(
        `/tasks/${id}`
      );

      fetchTasks();
    };

  return (
    <div>
      <h2>Dashboard</h2>

      <input
        value={title}
        placeholder="Title"
        onChange={(e) =>
          setTitle(
            e.target.value
          )
        }
      />

      <input
        value={description}
        placeholder="Description"
        onChange={(e) =>
          setDescription(
            e.target.value
          )
        }
      />

      <button
        onClick={addTask}
      >
        Add Task
      </button>

      <hr />

      {tasks.map((task) => (
        <div
          key={task._id}
        >
          <h4>
            {task.title}
          </h4>

          <p>
            {
              task.description
            }
          </p>

          <button
            onClick={() =>
              deleteTask(
                task._id
              )
            }
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default Dashboard;