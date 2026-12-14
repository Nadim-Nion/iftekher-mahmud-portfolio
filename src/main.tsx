import "@fontsource-variable/dm-sans";
import {
  ArrowDown,
  ArrowUpRight,
  Download,
  MapPin,
  Menu,
  Plus,
  X,
} from "lucide-react";
import { useState } from "react";
import { createRoot } from "react-dom/client";
import { Credentials } from "./Credentials";
import { asset, email, linkedin, roles, skills } from "./data";
import { Gallery } from "./Gallery";
import "./style.css";



function Intro() {
  return (
    <>
      <section className="grid items-center gap-10 py-11 md:grid-cols-2 lg:gap-16 lg:py-16 xl:py-20">
        <div>
          <p className="flex gap-2 items-center uppercase tracking-[.15em] text-xs font-bold">
            <MapPin size={17} className="text-accent" />
            Dhaka, Bangladesh
          </p>
          <h1 className="font-bold tracking-[-.075em] leading-[.93] my-6">
            Iftekher
            <br />
            Mahmud<span>.</span>
          </h1>
          <p className="text-xl lg:text-2xl font-semibold tracking-tight">
            B2B SaaS Sales & Customer Success
          </p>
          <p className="mt-4 max-w-[28em] text-stone-600 leading-relaxed lg:text-lg">
            I help sales teams forecast revenue and work with customers from
            their first demo through onboarding, renewal and expansion.
          </p>
          <div className="flex flex-wrap gap-3 mt-8">
            <a href="#experience" className="pill bg-accent text-white">
              Experience <ArrowDown size={17} />
            </a>
            <a className="pill" download href={asset("Iftekher-Mahmud.pdf")}>
              Download CV <Download size={17} />
            </a>
          </div>
        </div>
        <Gallery />
      </section>
      <ul className="grid grid-cols-2 lg:grid-cols-4 gap-y-7 py-9 border-y border-black/15">
        {metrics.map(({ Icon, value, label }) => (
          <li
            key={label}
            className="even:border-l lg:not-first:border-l border-black/15 even:pl-4 lg:not-first:pl-8"
          >
            <div className="flex items-center gap-2 sm:gap-4">
              <Icon className="text-accent size-5 sm:size-7" />
              <strong className="text-2xl sm:text-4xl tracking-tighter">
                {value}
              </strong>
            </div>
            <p className="text-xs sm:text-sm text-stone-600 mt-2">{label}</p>
          </li>
        ))}
      </ul>
    </>
  );
}
function Experience() {
  return (
    <section id="experience" className="block-section">
      <h2>Experience</h2>
      {roles.map(({ company, role, dates, body }, i) => (
        <details
          className="group border-t border-black/15"
          key={company}
          open={i === 0}
        >
          <summary className="flex items-center py-6 gap-3 cursor-pointer">
            <div className="grow">
              <h3>{company}</h3>
              {role}
            </div>
            <small>{dates}</small>
            <Plus className="shrink-0 group-open:rotate-45" />
          </summary>
          <p className="max-w-3xl leading-7 pb-7 text-stone-600">{body}</p>
        </details>
      ))}
    </section>
  );
}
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
