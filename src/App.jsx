import { BrowserRouter, Routes, Route } from "react-router-dom";
import About from "./pages/About";
import Contacts from "./pages/Contacts";
import Courses from "./pages/Courses";
import Home from "./pages/Home";
import Merch from "./pages/Merch";
import Navbar from "./components/NavBar";
import Portfolio from "./pages/Portfolio";

function App() {
  return (
    <BrowserRouter>
      <style>{`body{margin: 0;}`}</style>
      <Navbar />
      {
        <Routes>
          <Route path="/about" element={<About />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/contacts" element={<Contacts />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/merch" element={<Merch />} />
          <Route path="/" element={<Home />} />
        </Routes>
      }
    </BrowserRouter>
  );
}
export default App;
