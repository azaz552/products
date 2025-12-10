export default function ProductItem({ product, onAdd }) {
  return (
    <div className="card">
      <img src={product.image} alt={product.name} />
      <h3>{product.name}</h3>
      <p>{product.price} MAD</p>
      <button onClick={() => onAdd(product)}>أضف للسلة</button>
    </div>
  );
}








import { Link } from "react-router-dom";

export default function ProductItem({ product, onAdd }) {
  return (
    <div className="product-card">
      <Link to={`/product/${product.id}`}/>
        <img src={product.image} alt={product.title} />
      

      <h3>{product.title}</h3>
      <p>{product.price} $</p>

      <button onClick={() => onAdd(product)}>
        Ajouter au panier 🛒
      </button>
    </div>
  );
}
