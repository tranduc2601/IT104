import  { useState } from "react";
type Callback = () => void;

const task1 = (callback: Callback) => {
  setTimeout(() => {
    callback();
  }, 1000);
};
const task2 = (callback: Callback) => {
  setTimeout(() => {
    callback();
  }, 1500);
};
const task3 = (callback: Callback) => {
  setTimeout(() => {
    callback();
  }, 2000);
};

const AppBT6 = () => {
  const [logs, setLogs] = useState<string[]>([]);

  const handleRunTasks = () => {
    setLogs([]);

    task1(() => {
      setLogs((prev) => [...prev, "Task 1 được thực thi"]);

      task2(() => {
        setLogs((prev) => [...prev, "Task 2 được thực thi"]);

        task3(() => {
          setLogs((prev) => [...prev, "Task 3 được thực thi! Hoàn thành"]);
        });
      });
    });
  };

  return (
    <div style={{ padding: "20px" }}>
      <button onClick={handleRunTasks} style={{ padding: "8px 12px" }}>
        Chạy chuỗi tác vụ
      </button>

      <div style={{ marginTop: "15px" }}>
        {logs.map((log, index) => (
          <p key={index}>{log}</p>
        ))}
      </div>
    </div>
  );
};

export default AppBT6;
