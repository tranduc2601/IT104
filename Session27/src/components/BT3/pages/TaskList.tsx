import { Link } from "react-router-dom";
import { tasks } from "../../../data/Task";

const TaskList = () => {
  return (
    <div
      style={{
        margin: "20px",
        display: "flex",
        justifyContent: "center",
      }}
    >
      <div style={{ width: "600px" }}>
      <h2>Danh sách công việc</h2>
      <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
        {tasks.map((task) => (
          <div
            key={task.id}
            style={{
              border: "1px solid #000000ff",
              padding: "15px",
              borderRadius: "8px",
            }}
          >
            <h3>{task.title}</h3>
            <p>{task.description}</p>
            <Link to={`/task/${task.id}`}>Xem chi tiết</Link>
          </div>
        ))}
      </div>
    </div>
    </div>
  );
};

export default TaskList;
