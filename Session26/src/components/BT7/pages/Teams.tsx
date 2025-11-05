import { Link, Outlet } from "react-router-dom";

const Teams = () => {
  const teamList = [
    { id: 1, name: "Frontend" },
    { id: 2, name: "Backend" },
    { id: 3, name: "DevOps" },
  ];

  return (
    <div style={{ margin: "40px" }}>
      <h2>Trang Teams</h2>
      <ul>
        {teamList.map((team) => (
          <li key={team.id}>
            <Link to={`/teams/${team.id}`}>{team.name}</Link>
          </li>
        ))}
      </ul>

      <Outlet />
    </div>
  );
};

export default Teams;
