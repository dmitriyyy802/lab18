import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Header from "./components/Header/Header.jsx";
import Footer from "./components/Footer/Footer.jsx";

import AboutMe from "./pages/AboutMe/AboutMe";
import MyCity from "./pages/MyCity/MyCity";
import MyFuture from "./pages/MyFuture/MyFuture";


function App() {
  return (
    <Router>
      <Header />

      <Routes>
        <Route path="/" element={<AboutMe />} />
        <Route path="/about" element={<AboutMe />} />
        <Route path="/my-city" element={<MyCity />} />
        <Route path="/my-future" element={<MyFuture />} />
      </Routes>

      <Footer />
    </Router>
  );
}

export default App;