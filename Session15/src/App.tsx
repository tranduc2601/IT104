// import { useState } from "react";
// import StudentForm from "./components/BT5/StudentForm/StudentForm";
// import StudentTable from "./components/BT5/StudentTable/StudentTable";
// import Pagination from "./components/BT5/Pagination/Pagination";
// import type { Student } from "./types/student";

// function App() {
//   const [students, setStudents] = useState<Student[]>([
//     {
//       id: "SV001",
//       name: "Nguyễn Văn A",
//       birthday: "2023-12-21",
//       email: "nva@gmail.com",
//       status: "active",
//       role: ["Xem", "Sửa", "Xóa"],
//     },
//     {
//       id: "SV002",
//       name: "Nguyễn Thị B",
//       birthday: "2022-12-21",
//       email: "ntb@gmail.com",
//       status: "inactive",
//       role: ["Xem", "Sửa"],
//     },
//     {
//       id: "SV003",
//       name: "Lê Văn C",
//       birthday: "2000-05-20",
//       email: "lvc@gmail.com",
//       status: "active",
//       role: ["Xem"],
//     },
//   ]);

//   const [currentPage, setCurrentPage] = useState(1);
//   const studentsPerPage = 2;
//   const totalPages = Math.ceil(students.length / studentsPerPage);

//   const handleAddStudent = (student: Student) => {
//     setStudents((prev) => [...prev, student]);
//   };

//   const indexOfLast = currentPage * studentsPerPage;
//   const indexOfFirst = indexOfLast - studentsPerPage;
//   const currentStudents = students.slice(indexOfFirst, indexOfLast);

//   return (
//     <div>
//       <StudentForm onAddStudent={handleAddStudent} />
//       <StudentTable students={currentStudents} />
//       <Pagination
//         totalPages={totalPages}
//         currentPage={currentPage}
//         onPageChange={setCurrentPage}
//       />
//     </div>
//   );
// }

// export default App;
