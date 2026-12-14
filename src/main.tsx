import "@fontsource-variable/dm-sans";
import { createRoot } from "react-dom/client";
import { Credentials } from "./Credentials";
import { email, linkedin, skills } from "./data";
import "./style.css";

function Education() {
  return (
    <section id="education" className="block-section grid gap-8 md:grid-cols-2">
      <div>
        <h2>Education</h2>
        <h3>BBA in Marketing</h3>
        <p>
          Army Institute of Business Administration
          <br />
          Bangladesh University of Professionals
        </p>
        <p className="mt-3 text-stone-600">
          Minor in Supply Chain Management · 2020
        </p>
      </div>
      <dl className="space-y-5">
        {skills.map(([title, items]) => (
          <div key={title}>
            <dt className="font-bold">{title}</dt>
            <dd className="text-stone-600">{items}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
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
