import "@fontsource-variable/dm-sans";
import { createRoot } from "react-dom/client";
import MomentsAndMilestones from "./components/MomentsAndMilestones";
import { email, linkedin } from "./data";
import { Credentials, Education, Experience, Header, Intro } from "./index";
import "./style.css";

function App() {
  return (
    <div id="home" className="w-[90%] max-w-295 mx-auto">
      <Header />
      <main>
        <Intro />
        <Experience />
        <Education />
        <Credentials />
        <MomentsAndMilestones />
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
