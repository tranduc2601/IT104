const AdminInterface = () => {
  const employees = [
    {
      name: "Nguyễn Văn A",
      dob: "01/01/1990",
      gender: "Nam",
      email: "a.nguyen@example.com",
      address: "123 Đường ABC, Quận 1, TPHCM",
      phone: "0909123456",
    },
    {
      name: "Trần Thị B",
      dob: "05/05/1998",
      gender: "Nữ",
      email: "b.tran@example.com",
      address: "456 Đường XYZ, Quận 3, TPHCM",
      phone: "0987654321",
    },
    {
      name: "Lê Minh C",
      dob: "08/08/1996",
      gender: "Nam",
      email: "c.le@example.com",
      address: "789 Đường DEF, Quận 10, TPHCM",
      phone: "0912345678",
    },
  ];

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-white p-4">
        <h2 className="text-lg font-bold mb-6">Trang quản trị</h2>
        <ul className="space-y-2">
          <li className="hover:bg-slate-700 p-2 rounded">Quản lý nhân viên</li>
          <li className="hover:bg-slate-700 p-2 rounded">Quản lý đơn hàng</li>
          <li className="hover:bg-slate-700 p-2 rounded">Quản lý dữ liệu</li>
        </ul>
      </aside>

      {/* Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="flex justify-between items-center bg-white border-b px-6 py-3">
          <input
            type="text"
            placeholder="Nhập từ khóa tìm kiếm"
            className="border rounded px-3 py-1 w-1/3"
          />
          <button className="bg-blue-500 text-white px-4 py-2 rounded">
            Thêm mới nhân viên
          </button>
        </header>

        {/* Table */}
        <main className="flex-1 bg-gray-50 p-6">
          <h3 className="text-lg font-semibold mb-4">Nhân Viên</h3>
          <table className="w-full border-collapse border">
            <thead>
              <tr className="bg-gray-100 text-left">
                <th className="border px-3 py-2">Họ và tên</th>
                <th className="border px-3 py-2">Ngày sinh</th>
                <th className="border px-3 py-2">Giới tính</th>
                <th className="border px-3 py-2">Email</th>
                <th className="border px-3 py-2">Địa chỉ</th>
                <th className="border px-3 py-2">Số điện thoại</th>
                <th className="border px-3 py-2">Hành động</th>
              </tr>
            </thead>
            <tbody>
              {employees.map((emp, idx) => (
                <tr key={idx} className="hover:bg-gray-50">
                  <td className="border px-3 py-2">{emp.name}</td>
                  <td className="border px-3 py-2">{emp.dob}</td>
                  <td className="border px-3 py-2">{emp.gender}</td>
                  <td className="border px-3 py-2">{emp.email}</td>
                  <td className="border px-3 py-2">{emp.address}</td>
                  <td className="border px-3 py-2">{emp.phone}</td>
                  <td className="border px-3 py-2 space-x-2">
                    <button className="px-3 py-1 bg-yellow-400 text-white rounded">
                      Sửa
                    </button>
                    <button className="px-3 py-1 bg-red-500 text-white rounded">
                      Xóa
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Pagination */}
          <div className="flex justify-end mt-4 space-x-2">
            <button className="px-3 py-1 border rounded">1</button>
            <button className="px-3 py-1 border rounded">2</button>
            <button className="px-3 py-1 border rounded">3</button>
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminInterface;
