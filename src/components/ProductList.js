import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setProducts } from "../features/productSlice";
import { addToCart } from "../features/cartSlice";
import ProductItem from "./ProductItem";

export default function ProductList() {
  const dispatch = useDispatch();
  const products = useSelector(state => state.products);

  useEffect(() => {
    // مثال بيانات مؤقتة بدل API
    const fakeData = [
      { id: 1, name: "منتج 1", price: 100, image: "https://via.placeholder.com/150" },
      { id: 2, name: "منتج 2", price: 200, image: "https://via.placeholder.com/150" },
      { id: 3, name: "منتج 3", price: 300, image: "https://via.placeholder.com/150" },
    ];
    dispatch(setProducts(fakeData));
  }, [dispatch]);

  const handleAdd = (product) => dispatch(addToCart(product));

  return (
    <div className="store">
      {products.map(item => (
        <ProductItem key={item.id} product={item} onAdd={handleAdd} />
      ))}
    </div>
  );
}



ou 
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setProducts } from "../features/productSlice";
import { addToCart } from "../features/cartSlice";
import ProductItem from "./ProductItem";

export default function ProductList() {
  const dispatch = useDispatch();
  const products = useSelector(state => state.products);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products") // API
      .then(res => res.json())
      .then(data => {
        const formatted = data.map(item => ({
          id: item.id,
          name: item.title,
          price: item.price,
          image: item.image,
        }));
        dispatch(setProducts(formatted));
      })
      .catch(err => console.log("Erreur API :", err));
  }, [dispatch]);

  const handleAdd = (product) => dispatch(addToCart(product));

  return (
    <div className="store">
      {products.map(item => (
        <ProductItem key={item.id} product={item} onAdd={handleAdd} />
      ))}
    </div>
  );
}






// src/components/ProductList.jsx
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setProducts } from "../features/ProductSlice";
import { addToCart } from "../features/CartSlice";
import ProductItem from "./components/ProductItem";

export default function ProductList() {
  const dispatch = useDispatch();
  const products = useSelector(state => state.products);

  // جلب المنتجات من API
  useEffect(() => {
    fetch("https://productList") 
      .then(res => res.json())
      .then(data => dispatch(setProducts(data))); 
  }, [dispatch]);

  const add = (p) => dispatch(addToCart(p));

  return (
    <div className="store">
      {products.map(p => (
        <ProductItem key={p.id} product={p} onAdd={add} />
      ))}
    </div>
  );
}


"دير ليا دالة add لي كتشد منتوج p، ومن بعد صيفط هاد المنتوج ل Redux باش يزيدوه فالسلة".