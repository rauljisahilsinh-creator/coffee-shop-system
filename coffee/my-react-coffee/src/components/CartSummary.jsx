export default function CartSummary({ cart }) {
    const totalPrice = cart.reduce((sum, i) => sum + i.price * i.quantity, 0);

    return (
        <aside id="cart-summary">
            <h2>🛒 Your Cart</h2>

            <ul>
                {cart.map((c) => (
                    <li key={c.id}>
                        {c.name} x{c.quantity} — Rp {(c.price * c.quantity).toLocaleString("id-ID")}
                    </li>
                ))}
            </ul>

            <p>Total: Rp {totalPrice.toLocaleString("id-ID")}</p>
        </aside>
    );
}
