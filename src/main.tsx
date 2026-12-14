import "@fontsource-variable/dm-sans";
import { createRoot } from "react-dom/client";
import { Credentials } from "./Credentials";
import { email, linkedin } from "./data";
import "./style.css";
import { Header } from "./components/Header";
import { Experience } from "./components/Experience";
import { Education } from "./components/Education";
// @ts-ignore - Intro.jsx is a JavaScript component and does not provide a declaration file
import { Intro } from "./components/Intro";


function App() {
  return (
    <div id="home" className="w-[90%] max-w-295 mx-auto">
      <Header />
      <main>
        <Intro />
        <Experience />
        <Education />
        <Credentials />
      </main>
      <footer id="contact" className="py-16">
        <h2>
          Get in touch<span>.</span>
        </h2>
        <div className="flex flex-wrap gap-6 font-semibold">
          <a className="hover:underline break-all" href={"mailto:" + email}>
            {email}
          </a>
          <a href={linkedin}>LinkedIn ↗</a>
          <a className="sm:ml-auto" href="#home">
            Back to top ↑
          </a>
        </div>
      </footer>
    </div>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
