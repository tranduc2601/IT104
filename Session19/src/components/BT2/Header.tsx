import { useContext } from "react";
import { ThemeContext } from "./ThemeContext";

const Header = () => {
  const ctx = useContext(ThemeContext);
  if (!ctx) return null;

  return (
    <header>
      <h1>My Themed App</h1>
      <button onClick={ctx.toggleTheme}>Toggle Theme</button>
    </header>
  );
};

export default Header;
