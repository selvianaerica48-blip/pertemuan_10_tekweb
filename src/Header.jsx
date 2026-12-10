function Header() {
  const nama = "erica selviana putri";
  const tagline = "Mahasiswa | Web Developer";

  return (
    <header className="header">
      <div className="foto-placeholder">
        ER
      </div>

      <h1>{nama}</h1>
      <p>{tagline}</p>

      <span className="status">● Available for Learning</span>
    </header>
  );
}

export default Header;