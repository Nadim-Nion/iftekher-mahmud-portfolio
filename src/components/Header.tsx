import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";

export const Header = () => {
  const [open, setOpen] = useState(false);
  return (
    <header
      className="relative z-10 flex items-center justify-between py-5 lg:py-7 border-b border-black/15"
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
    >
      <a
        href="#home"
        aria-label="Home"
        className="text-4xl font-black tracking-[-.09em]"
      >
        IM<span>.</span>
      </a>
      <nav
        id="nav"
        className={
          (open ? "flex" : "hidden") +
          " absolute inset-x-0 top-full bg-paper flex-col py-5 gap-5 font-semibold text-sm lg:static lg:flex lg:flex-row lg:gap-10 lg:py-0"
        }
      >
        {[
          "Home",
          "Experience",
          "Education",
          "Credentials",
          "Moments and Milestones",
        ].map((label) => (
          <a
            key={label}
            className="hover:text-accent"
            onClick={() => setOpen(false)}
            href={"#" + label.toLowerCase()}
          >
            {label}
          </a>
        ))}
      </nav>
      <div className="flex items-center gap-4">
        <a
          className="pill bg-black text-white"
          onClick={() => setOpen(false)}
          href="#contact"
        >
          Get in touch <ArrowUpRight size={17} />
        </a>
        <button
          aria-label="Toggle navigation"
          aria-controls="nav"
          aria-expanded={open}
          className="lg:hidden"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
};
