export default function HomePage({ onStart }) {
    return (
        <section id="home-page" className="page active">
            <div className="home-content">
                <h1>Coffee Shop</h1>
                <button id="order-now-btn" onClick={onStart}>Order now</button>
            </div>
        </section>
    );
}
