import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./Layout";
import Home from "./Home";
import About from "./about";

import Contact from "./Contact";
import EventDemo from "./EventDemo";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="home" element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
          <Route path="event-demo" element={<EventDemo />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;