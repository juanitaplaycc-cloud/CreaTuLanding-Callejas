const CartWidget = () => {
    return (
        <div style={{ display: "flex", alignItems: "center", gap: "8px"}}>
            <span role="img" aria-label="carrito">🛒</span>
            <span>0</span>
        </div>
    );
};

export default CartWidget;