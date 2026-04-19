import { useEffect } from "react";
import Navbar from "./components/Navbar";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Contact from "./sections/Contact";

function App() {

  // ✅ Scroll animation
  useEffect(() => {
    const elements = document.querySelectorAll(".hidden");

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
        }
      });
    });

    elements.forEach((el) => observer.observe(el));
  }, []);

  // ✅ Typing animation
  useEffect(() => {
    const text = ["Web Developer", "Data Science Learner", "Frontend Designer"];
    let index = 0;
    let charIndex = 0;
    let currentText = "";
    let isDeleting = false;

    function typeEffect() {
      const typingElement = document.getElementById("typing");
      if (!typingElement) return;

      currentText = text[index];

      if (!isDeleting) {
        typingElement.textContent = currentText.substring(0, charIndex++);
      } else {
        typingElement.textContent = currentText.substring(0, charIndex--);
      }

      if (charIndex === currentText.length) isDeleting = true;
      if (charIndex === 0) {
        isDeleting = false;
        index = (index + 1) % text.length;
      }

      setTimeout(typeEffect, isDeleting ? 50 : 100);
    }

    typeEffect();
  }, []);

  return (
    <div>
      <Navbar />
      <About />
      <Skills />
      <Projects />
      <Contact />
    </div>
  );
}

export default App;