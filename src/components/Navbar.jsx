import { HashLink } from "react-router-hash-link";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary px-4">
      <h2 className="navbar-brand">SoftLand</h2>
      <ul className="navbar-nav ms-auto d-flex flex-row gap-3">
        <li className="nav-item"><HashLink smooth className="nav-link" to="#home">Home</HashLink></li>
        <li className="nav-item"><HashLink smooth className="nav-link" to="#about">About</HashLink></li>
        <li className="nav-item"><HashLink smooth className="nav-link" to="#features">Features</HashLink></li>
        <li className="nav-item"><HashLink smooth className="nav-link" to="#pricing">Pricing</HashLink></li>
        <li className="nav-item dropdown">
          <span className="nav-link dropdown-toggle">Dropdown</span>
          <ul className="dropdown-menu">
            <li><HashLink smooth className="dropdown-item" to="#option1">Option 1</HashLink></li>
            <li><HashLink smooth className="dropdown-item" to="#option2">Option 2</HashLink></li>
          </ul>
        </li>
        <li className="nav-item"><HashLink smooth className="nav-link" to="#contact">Contact</HashLink></li>
      </ul>
    </nav>
  );
}

export default Navbar