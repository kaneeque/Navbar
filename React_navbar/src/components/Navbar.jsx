import { useState } from "react";
import { GiHamburgerMenu } from "react-icons/gi";

export const Navbar = () => {

  const [showMenu, setShowMenu] = useState(false);
  const handleButtonToggle = () => {
    setShowMenu(!showMenu);
  };
  
  return (
    <header>
      <div className="container">
        <div className="grid navbar-grid">
          <div className="logo">
            <h1>My Website</h1>
          </div>
          <nav className={showMenu ? "menu-mobile" : "menu-web"}>
            <ul>
              <li><a href="#"></a>Home</li>
              <li><a href="#"></a>About Us</li>
              <li><a href="#"></a>Services</li>
              <li><a href="#"></a>Contact</li>
            </ul>
          </nav>
          <div className="ham-menu">
          <button onClick={handleButtonToggle}>
            <GiHamburgerMenu />
          </button>
          </div>
        </div>
      </div>
    </header>
  );
}