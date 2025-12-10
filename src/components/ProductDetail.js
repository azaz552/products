import { useParams } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { addToCart } from "../features/CartSlice";

export default function ProductDetails() {
  const { id } = useParams(); // جلب ID من URL
  const dispatch = useDispatch();

  // جلب المنتجات من Redux
  const product = useSelector((state) =>
    state.products.find((p) => p.id == id)
  );

  // لو المنتج غير موجود (مثلاً API مازال ماجاب البيانات)
  if (!product) {
    return <h2>Chargement...</h2>;
  }

  return (
    <div className="details">
      <img src={product.image} alt={product.title} className="details-img" />

      <div className="details-info">
        <h2>{product.title}</h2>
        <p>{product.description}</p>

        <h3>Prix : {product.price} $</h3>

        <button
          onClick={() => dispatch(addToCart(product))}
          className="btn-add"
        >
          Ajouter au panier 🛒
        </button>
      </div>
    </div>
  );
}
