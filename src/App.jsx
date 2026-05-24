import About from "./components/AboutMe";
import Certifications from "./components/Certifications";
import Contact from "./components/Contacts";
import Education from "./components/Education";
import Footer from "./components/Footer";
import Home from "./components/Home";
import Navbar from "./components/Navbar";
import Project from "./components/Projects";
import Skills from "./components/Skills";

const App = () => {
  return (
    <div
      className="
        bg-bg-color
        w-full
        overflow-x-hidden 
      "
    >
      <Navbar />
      <Home />
      <Education />
      <Certifications />
      <About />
      <Skills />
      <Project />
      <Contact />
      <Footer />  
    </div>
  );
};

export default App;