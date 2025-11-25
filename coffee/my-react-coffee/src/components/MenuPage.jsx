import MenuItem from "./MenuItem";
import CartSummary from "./CartSummary";

export default function MenuPage({ menuData, cart, onAdd }) {
    return (
        <section id="menu-page" className="page active">
            <header className="menu-header">
                <nav className="menu-tabs">
                    <button className="tab-btn active">Hot coffee</button>
                    <button className="tab-btn">Cold coffee</button>
                    <button className="tab-btn">Others</button>
                </nav>

                <div className="search-bar">
                    <input type="text" placeholder="Search your coffee" />
                    <button>🔍</button>
                </div>
            </header>

            <main id="menu-list">
                {menuData.map((item) => (
                    <MenuItem key={item.id} item={item} onAdd={onAdd} />
                ))}
            </main>

            <CartSummary cart={cart} />
        </section>
    );
}
