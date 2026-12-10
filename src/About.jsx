function About() {
  const bio = "Halo! Saya adalah seorang mahasiswa yang tertarik dengan dunia teknologi dan pengembangan website. Saya senang mempelajari hal-hal baru, terutama tentang pemrograman.";

  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "UI/UX Design"
  ];

  return (
    <section className="section">
      <h2>Tentang Saya</h2>

      <p>{bio}</p>

      <h3>My Skills</h3>

      <div className="skills-list">
        {skills.map((skill, index) => (
          <span className="skill-item" key={index}>
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
}

export default About;