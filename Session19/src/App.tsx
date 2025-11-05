import ThemeProvider from "./components/BT2/ThemeProvider";
import Header from "./components/BT2/Header";
import Content from "./components/BT2/Content";
import "./App.css";

const App = () => {
  return (
    <ThemeProvider>
      <Header />
      <Content />
    </ThemeProvider>
  );
};

export default App;
