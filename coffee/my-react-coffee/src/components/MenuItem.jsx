export default function MenuItem({ item, onAdd }) {
    return (
        <div className="menu-item">
            <img src={item.img} alt={item.name} />

            <div className="details">
                <p className="name">{item.name}</p>
                <p className="price">Rp {item.price.toLocaleString("id-ID")}</p>
            </div>

            <button className="add-btn" onClick={() => onAdd(item.id)}>Add</button>
        </div>
    );
}
