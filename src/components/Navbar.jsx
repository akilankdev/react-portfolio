function Navbar() {
  return (
    <header>
      <h1>Akilan</h1>

      <nav>
        <a href="#">Home <i className="fa-solid fa-house"></i></a>
        <a href="#about">About <i className="fa-solid fa-circle-info"></i></a>
        <a href="#projects">Projects <i className="fa-solid fa-diagram-project"></i></a>
        <a href="#contact">Contact <i className="fa-solid fa-envelope"></i></a>
      </nav>
    </header>
  );
}

export default Navbar;