import CartWidget from "./CartWidget";

const NavBar = () => {
    return (
        <nav
        style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "12px 18px",
            borderBottom: "1px solid #e5e5e5",
        }}

        >
        <div style={{ fontWeight: "700", fontSize: "18px" }}>
        Makeup MORENA
        </div>
        
        <ul style={{ display: "flex", listStyle: "none", gap: "14px", margin: 0, padding: 0 }}>
        <li><a href="#" style={{ textDecoration: "none" }}>Inicio</a></li>
        <li><a href="#" style={{ textDecoration: "none" }}>Maquillaje</a></li>
        <li><a href="#" style={{ textDecoration: "none" }}>Cuidado del Cabello</a></li>
        <li><a href="#" style={{ textDecoration: "none" }}>Cuidado Facial</a></li>
        <li><a href="#" style={{ textDecoration: "none" }}>Perfumes</a></li>
        </ul>

        <CartWidget />

        </nav>
    );
};

export default NavBar;