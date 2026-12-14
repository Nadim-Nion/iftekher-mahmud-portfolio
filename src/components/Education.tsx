import { skills } from "../data";

export const Education = () => {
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