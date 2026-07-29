import { useEffect, useState } from "react";

export default function TechnicalSkills() {
  const [skills, setSkills] = useState(null);

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/tskills`)
      .then((res) => res.json())
      .then((data) => setSkills(data));
  }, []);

  if (!skills) {
    return <p>Loading...</p>;
  }

  return (
    <section className="skills-section">
      <h2>Technical Skills</h2>

      <div className="skills-grid">
        <SkillCard
          title="Web Development"
          items={skills.webDevelopment}
        />

        <SkillCard
          title="Programming Languages"
          items={skills.programmingLanguages}
        />

        <SkillCard
          title="Database"
          items={skills.database}
        />

        <SkillCard
          title="Cloud & Container Technologies"
          items={skills.cloudAndContainerTechnologies}
        />

        <SkillCard
          title="Mobile Development"
          items={skills.mobileDevelopment}
        />
      </div>
    </section>
  );
}

function SkillCard({ title, items }) {
  return (
    <div className="skill-card">
      <h3>{title}</h3>

      <div className="skill-list">
        {items.map((skill, index) => (
          <span key={index} className="skill-tag">
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}