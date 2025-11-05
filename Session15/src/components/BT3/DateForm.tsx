import { useState } from "react";
import "./DateForm.css";

export default function DateForm() {
  const [birth, setBirth] = useState<string>("");
  const [submittedBirth, setSubmittedBirth] = useState<string>("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmittedBirth(birth);
  };

  return (
    <div className="date-form-container">
      <h3>Ngày sinh: {submittedBirth ? submittedBirth : ""}</h3>
      <form onSubmit={handleSubmit}>
        <label>
          Ngày sinh:
          <input
            type="date"
            value={birth}
            onChange={(e) => setBirth(e.target.value)}
          />
        </label>
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}
