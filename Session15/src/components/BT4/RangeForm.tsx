import { useState } from "react";
import "./RangeForm.css";

export default function RangeForm() {
  const [progress, setProgress] = useState<number>(0);
  const [submittedProgress, setSubmittedProgress] = useState<number | null>(
    null
  );

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmittedProgress(progress);
  };

  return (
    <div className="range-form-container">
      <h3>
        Tiến độ hoàn thành:{" "}
        {submittedProgress !== null ? `${submittedProgress}%` : "%"}
      </h3>
      <form onSubmit={handleSubmit}>
        <input
          type="range"
          min="0"
          max="100"
          value={progress}
          onChange={(e) => setProgress(Number(e.target.value))}
        />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}
