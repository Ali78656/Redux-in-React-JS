import "./App.css";
import Counter from "./components/Counter";
import { Routes, Route } from "react-router";
import Login from "./components/Login";
function App() {
  return (
    <div>
      <Routes>
        <Route path="/count" element={<Counter />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </div>
  );
}

export default App;
