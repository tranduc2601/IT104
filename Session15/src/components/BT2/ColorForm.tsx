import { useState } from "react";
import "./ColorForm.css";

export default function ColorForm() {
  const [color, setColor] = useState<string>("#000000"); 
  const [submittedColor, setSubmittedColor] = useState<string>("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmittedColor(color);
  };

  return (
    <div className="color-form-container">
      <h3>Color: {submittedColor ? submittedColor : ""}</h3>
      <form onSubmit={handleSubmit}>
        <label>
          Màu sắc:
          <input
            type="color"
            value={color}
            onChange={(e) => setColor(e.target.value)}
          />
        </label>
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}
