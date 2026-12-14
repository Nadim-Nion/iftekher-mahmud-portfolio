import { useState } from "react";
import { ArrowUpRight, FileCheck2 } from "lucide-react";
import { groups, asset } from "./data";
export function Credentials() {
  type Group = keyof typeof groups;
  const [group, setGroup] = useState<Group>("Certifications");
  return (
    <section id="credentials" className="block-section">
      <h2>Credentials</h2>
      <div className="flex flex-wrap gap-2 my-6">
        {(Object.keys(groups) as Group[]).map((key) => (
          <button
            key={key}
            aria-pressed={key === group}
            onClick={() => setGroup(key)}
            className="pill aria-pressed:bg-black aria-pressed:text-white"
          >
            {key}
          </button>
        ))}
      </div>
      {group === "Leadership" && (
        <p className="mb-5">
          At the Army IBA Business & Leadership Club, I started as a volunteer
          and later led the executive committee, managed event budgets and
          mentored incoming members.
        </p>
      )}
      <div className="grid md:grid-cols-2 gap-4">
        {groups[group].map(([id, title, issuer]) => (
          <a
            key={id}
            className="flex items-center gap-4 rounded-2xl border border-black/15 hover:border-black p-5"
            href={asset(id + (group === "Leadership" ? ".webp" : ".pdf"))}
            target="_blank"
            rel="noopener noreferrer"
          >
            <FileCheck2 className="text-accent shrink-0" />
            <span className="grow font-bold">
              {title}
              <small className="block font-normal mt-1">{issuer}</small>
            </span>
            <ArrowUpRight className="shrink-0" />
          </a>
        ))}
      </div>
    </section>
  );
}
