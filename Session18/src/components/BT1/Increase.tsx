import { useReducer } from "react";

type Action = { type: "INCREASE" };

function reducer(state: number, action: Action): number {
  switch (action.type) {
    case "INCREASE":
      return state + 1;
    default:
      return state;
  }
}

function Increase() {
  const [count, dispatch] = useReducer(reducer, 0);

  return (
    <div
      style={{
        border: "1px solid black",
        width: "100px",
        textAlign: "center",
        padding: "10px",
      }}
    >
      <p>{count}</p>
      <button onClick={() => dispatch({ type: "INCREASE" })}>Increase</button>
    </div>
  );
}

export default Increase;
