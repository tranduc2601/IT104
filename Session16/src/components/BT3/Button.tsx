import React from "react";
import "./Button.css";

interface ButtonProps {
  label: string;
  type?: string; // primary, secondary, success, ...
  onClick?: () => void;
}

const Button: React.FC<ButtonProps> = ({ label, type = "primary", onClick }) => {
  return (
    <button className={`btn ${type}`} onClick={onClick}>
      {label}
    </button>
  );
};

export default Button;
