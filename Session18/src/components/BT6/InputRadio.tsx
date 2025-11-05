import React, { useReducer } from "react";
interface State {
  gender: string;
}
interface Action {
  type: "SET_GENDER";
  payload: string;
}
const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case "SET_GENDER":
      return { ...state, gender: action.payload };
    default:
      return state;
  }
};

const InputRadio: React.FC = () => {
  const [state, dispatch] = useReducer(reducer, { gender: "Nam" });
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    dispatch({ type: "SET_GENDER", payload: e.target.value });
  };

  return (
    <div style={{ padding: "20px", border: "1px solid black", width: "200px" }}>
      <label>
        <input
          type="radio"
          name="gender"
          value="Nam"
          checked={state.gender === "Nam"}
          onChange={handleChange}
        />
        Nam
      </label>
      <br />
      <label>
        <input
          type="radio"
          name="gender"
          value="Nữ"
          checked={state.gender === "Nữ"}
          onChange={handleChange}
        />
        Nữ
      </label>
      <br />
      <label>
        <input
          type="radio"
          name="gender"
          value="Khác"
          checked={state.gender === "Khác"}
          onChange={handleChange}
        />
        Khác
      </label>

      <p>Selected gender: {state.gender}</p>
    </div>
  );
};

export default InputRadio;
