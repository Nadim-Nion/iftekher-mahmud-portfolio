import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";
import { navigation } from "../constant";

export const Header = () => {
  const [open, setOpen] = useState(false);

  return (
    <header
      className="relative z-10 flex items-center justify-between py-5 lg:py-7 border-b border-black/15"
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
    >
      {/* Logo */}
      <a
        href="#home"
        aria-label="Home"
        onClick={() => setOpen(false)}
        className="text-4xl font-black tracking-[-.09em]"
      >
        IM<span>.</span>
      </a>

      {/* Navigation Menu */}
      <nav
        id="nav"
        aria-label="Main navigation"
        className={`
          ${open ? "flex" : "hidden"}
          absolute inset-x-0 top-full
          bg-paper flex-col py-5 gap-5
          font-semibold text-sm
          lg:static lg:flex lg:flex-row
          lg:gap-8 xl:gap-10 lg:py-0
        `}
      >
        {navigation.map(({ label, href }) => (
          <a
            key={href}
            href={href}
            onClick={() => setOpen(false)}
            className="whitespace-nowrap transition-colors duration-300 hover:text-accent"
          >
            {label}
          </a>
        ))}
      </nav>

      {/* Contact & Mobile Menu */}
      <div className="flex items-center gap-4">
        {/* Contact Button */}
        <a
          className="pill bg-black text-white"
          onClick={() => setOpen(false)}
          href="#contact"
        >
          Get in touch
          <ArrowUpRight size={17} />
        </a>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-controls="nav"
          aria-expanded={open}
          className="lg:hidden"
          onClick={() => setOpen((prev) => !prev)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
};
