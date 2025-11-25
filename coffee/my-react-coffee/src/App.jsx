import React, { useState } from "react";
import HomePage from "./components/HomePage";
import MenuPage from "./components/MenuPage";
import menuData from "./data/menuData";
import "./app.css";

export default function App() {
    const [page, setPage] = useState("home");
    const [cart, setCart] = useState([]);

    const addToCart = (id) => {
        const item = menuData.find((i) => i.id === id);
        if (!item) return;

        setCart((prev) => {
            const existing = prev.find((p) => p.id === id);
            if (existing) {
                return prev.map((p) =>
                    p.id === id ? { ...p, quantity: p.quantity + 1 } : p
                );
            }
            return [...prev, { ...item, quantity: 1 }];
        });
    };

    return (
        <div>
            {page === "home" && <HomePage onStart={() => setPage("menu")} />}
            {page === "menu" && (
                <MenuPage
                    menuData={menuData}
                    cart={cart}
                    onAdd={addToCart}
                />
            )}
        </div>
    );
}
