import { Plus } from "lucide-react";
import { roles } from "../data";

export const Experience = () => {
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