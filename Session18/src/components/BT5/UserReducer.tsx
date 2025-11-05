import React, { useReducer } from "react";
type State = {
  text: string;
};
type Action = {
  type: "SET_TEXT";
  payload: string;
};
const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case "SET_TEXT":
      return { ...state, text: action.payload };
    default:
      return state;
  }
};

const InputText: React.FC = () => {
  const [state, dispatch] = useReducer(reducer, { text: "" });
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    dispatch({ type: "SET_TEXT", payload: e.target.value });
  };

  return (
    <div style={{ padding: "20px", border: "1px solid black", width: "300px" }}>
      <h2>{state.text || "Nhập gì đó..."}</h2>
      <input
        type="text"
        value={state.text}
        onChange={handleChange}
        placeholder="Nhập văn bản..."
        style={{ width: "100%", padding: "5px" }}
      />
    </div>
  );
};

export default InputText;
