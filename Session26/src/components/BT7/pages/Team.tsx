import { useParams } from "react-router-dom";

const Team = () => {
  const { teamId } = useParams<{ teamId: string }>();

  return (
    <div style={{ margin: "20px" }}>
      <h3>Chi tiết team</h3>
      <p>Team ID: {teamId}</p>
    </div>
  );
};

export default Team;
