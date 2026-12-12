
function Navbar() {
  return (
    <nav className="navbar" aria-label="Main navigation">
      <a
        href="#main-content"
        className="logo"
        aria-label="Aparna Singh - Home"
      >
        Aparna<span>.</span>
      </a>

      <div className="nav-links">
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#architecture">Architecture</a>
        <a href="#experience">Experience</a>
        <a href="#learning-journey">Learning Journey</a>
        <a href="#blog">Blog</a>
        <a href="#contact">Contact</a>
      </div>
    </nav>
  );
}

export default Navbar;
