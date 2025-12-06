import React from "react";


const Header = () => {
  return (
    <header className="header">
      <div className="logo">DEEP NET SOFT</div>
      <nav>
        <ul>
          <li>HOME</li>
          <li className="active">MENU</li>
          <li>MAKE A RESERVATION</li>
          <li>CONTACT US</li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;