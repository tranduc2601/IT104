import { useParams, useNavigate } from "react-router-dom";
import { tasks } from "../../../data/Task";

const TaskDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const task = tasks.find((t) => t.id === Number(id));

  if (!task) {
    return <h2 style={{ color: "red" }}>Công việc không tồn tại!</h2>;
  }

  return (
    <div style={{display:"flex", justifyContent:"center"}}>
      <div style={{ margin: "20px" }}>
        <h2>{task.title}</h2>
        <p>{task.description}</p>
        <button
          onClick={() => navigate(-1)}
          style={{
            padding: "8px 12px",
            background: "blue",
            color: "white",
            borderRadius: "4px",
            border:"none",
          }}
        >
          Quay lại
        </button>
      </div>
    </div>
  );
};

export default TaskDetail;
