function Projects() {
  const projects = [
    {
      id: 1,
      nama: "Website Portfolio",
      deskripsi: "Membuat website portfolio pribadi menggunakan HTML dan CSS."
    },
    {
      id: 2,
      nama: "Aplikasi Kalkulator",
      deskripsi: "Membuat aplikasi kalkulator sederhana menggunakan JavaScript."
    },
    {
      id: 3,
      nama: "Website Profil",
      deskripsi: "Membuat halaman profil pribadi menggunakan React."
    }
  ];

  const sudahAdaProject = projects.length > 0;

  return (
    <section className="section">
      <h2>My Projects</h2>

      {sudahAdaProject ? (
        <div className="projects-list">
          {projects.map((project) => (
            <div className="project-card" key={project.id}>
              <h3>{project.nama}</h3>
              <p>{project.deskripsi}</p>
            </div>
          ))}
        </div>
      ) : (
        <p>Belum ada proyek.</p>
      )}
    </section>
  );
}

export default Projects;