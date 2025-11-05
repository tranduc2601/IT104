import { useReducer } from "react";
const reducer = (state: number, action: { type: string }) => {
  switch (action.type) {
    case "increment":
      return state + 1;
    case "decrement":
      return state - 1;
    default:
      return state;
  }
};

const Counter = () => {
  const [count, dispatch] = useReducer(reducer, 0);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Số đếm: {count}</h1>
      <button
        onClick={() => dispatch({ type: "increment" })}
        style={{ margin: "5px", padding: "10px 20px", fontSize: "16px", borderRadius: "4px" }}
      >
        Tăng
      </button>
      <button
        onClick={() => dispatch({ type: "decrement" })}
        style={{ margin: "5px", padding: "10px 20px", fontSize: "16px", borderRadius: "4px" }}
      >
        Giảm
      </button>
    </div>
  );
};

export default Counter;
