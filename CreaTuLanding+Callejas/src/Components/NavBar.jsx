import CartWidget from "./CartWidget";
import "../Styles/navbar.css";

const NavBar = () => {
    return (
        <nav className="navbar">
            <div className="navbar__logo">Makeup MORENA</div>
            
         <ul className="navbar__links">
          <li><a href="#" >Inicio</a></li>
          <li><a href="#" >Maquillaje</a></li>
          <li><a href="#" >Cuidado del Cabello</a></li>
          <li><a href="#" >Cuidado Facial</a></li>
          <li><a href="#" >Perfumes</a></li>
         </ul>

         <CartWidget />
        </nav>
    );
};

export default NavBar;