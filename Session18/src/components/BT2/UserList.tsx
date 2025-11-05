import { useMemo } from "react";

const users = [
  { id: 1, name: "An", age: 17 },
  { id: 2, name: "Bình", age: 20 },
  { id: 3, name: "Chi", age: 22 },
  { id: 4, name: "Dũng", age: 16 },
  { id: 5, name: "Hà", age: 19 },
];

const UserList = () => {
  const filteredUsers = useMemo(() => {
    console.log("Đang lọc danh sách...");
    return users.filter(user => user.age > 18);
  }, []); 

  return (
    <div>
      <h2>Danh sách người dùng trên 18 tuổi</h2>
      <ul>
        {filteredUsers.map(user => (
          <li key={user.id}>
            {user.name} - {user.age} tuổi
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UserList;
