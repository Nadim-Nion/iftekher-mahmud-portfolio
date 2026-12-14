import "@fontsource-variable/dm-sans";
import { createRoot } from "react-dom/client";
import { Credentials } from "./Credentials";
import { email, linkedin } from "./data";
import "./style.css";


function App() {
  return (
    <div id="home" className="w-[90%] max-w-[1180px] mx-auto">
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
