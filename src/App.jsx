import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import TodoList from "./pages/TodoList";  // ← Changed
import Contact from "./pages/Contact";
import "./index.css";

export default function App() {
  return (
    <BrowserRouter>
      <Header />
      <nav className="main-nav">
        <div className="nav-container">
          <span className="logo">My SPA</span>
          <div className="nav-links">
            <Link to="/">Home</Link>
            <Link to="/todolist">TodoList</Link>  {/* ← Changed */}
            <Link to="/contact">Contact</Link>
          </div>
        </div>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/todolist" element={<TodoList />} />  {/* ← Changed */}
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}
