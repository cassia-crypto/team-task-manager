import axios from "axios";
import { useEffect, useState } from "react";

function App() {

  const [projects, setProjects] = useState([]);
  const [tasks, setTasks] = useState([]);

  const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5ZmM3ZTYzZjlkYTkwMzNkNmM4ODgwYiIsInJvbGUiOiJhZG1pbiIsImlhdCI6MTc3ODE1NTE1MywiZXhwIjoxNzc4NzU5OTUzfQ.lthXfzjzhkfwvdP_7ZH879t5AGlCSzbOQZ72Gk9DsDs";

  useEffect(() => {

    fetchProjects();
    fetchTasks();

  }, []);

  const fetchProjects = async () => {

    try {

      const res = await axios.get(
        "http://localhost:5000/api/projects",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setProjects(res.data);

    } catch(error){
      console.log(error);
    }

  };

  const fetchTasks = async () => {

    try {

      const res = await axios.get(
        "http://localhost:5000/api/tasks",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setTasks(res.data);

    } catch(error){
      console.log(error);
    }

  };

  return (

    <div style={{
      minHeight: "100vh",
      background: "#0f172a",
      color: "white",
      padding: "40px",
      fontFamily: "Arial"
    }}>

      <h1 style={{
        fontSize: "40px",
        marginBottom: "30px"
      }}>
        Team Task Manager 🚀
      </h1>

      <h2>Projects</h2>

      <div style={{
        display: "grid",
        gap: "20px",
        marginBottom: "40px"
      }}>

        {
          projects.map((project) => (
            <div
              key={project._id}
              style={{
                background: "#1e293b",
                padding: "20px",
                borderRadius: "12px"
              }}
            >
              <h3>{project.title}</h3>
              <p>{project.description}</p>
            </div>
          ))
        }

      </div>

      <h2>Tasks</h2>

      <div style={{
        display: "grid",
        gap: "20px"
      }}>

        {
          tasks.map((task) => (
            <div
              key={task._id}
              style={{
                background: "#1e293b",
                padding: "20px",
                borderRadius: "12px"
              }}
            >
              <h3>{task.title}</h3>

              <p>{task.description}</p>

              <p>Status: {task.status}</p>

              <p>
                Assigned To: {task.assignedTo?.name}
              </p>

              <p>
                Project: {task.project?.title}
              </p>

            </div>
          ))
        }

      </div>

    </div>

  );

}

export default App;