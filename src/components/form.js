import { useState } from "react";
import { useDispatch } from "react-redux";
import { addProduct } from "../features/ProductSlice";
import { useNavigate } from "react-router-dom";

export default function AddProductForm() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    price: "",
    image: "",
    description: "",
  });

  const [errors, setErrors] = useState({});

  // ----------------- Validation ----------------
  const validate = () => {
    let newErrors = {};

    if (!form.title.trim()) newErrors.title = "Le nom est obligatoire";
    if (!form.price || form.price <= 0)
      newErrors.price = "Le prix doit être valide";
    if (!form.image.trim()) newErrors.image = "L'image est obligatoire";
    if (!form.description.trim())
      newErrors.description = "La description est obligatoire";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // ----------------- Submit ----------------
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    const newProduct = {
      id: Date.now(), // id unique
      ...form,
    };

    dispatch(addProduct(newProduct));

    navigate("/"); // رجوع للصفحة الرئيسية
  };

  // ----------------- Input Change ----------------
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <div className="form-container">
      <h2>Ajouter un produit</h2>

      <form onSubmit={handleSubmit} className="form">

        <label>Nom du produit</label>
        <input
          type="text"
          name="title"
          value={form.title}
          onChange={handleChange}
        />
        {errors.title && <p className="error">{errors.title}</p>}

        <label>Prix</label>
        <input
          type="number"
          name="price"
          value={form.price}
          onChange={handleChange}
        />
        {errors.price && <p className="error">{errors.price}</p>}

        <label>URL de l'image</label>
        <input
          type="text"
          name="image"
          value={form.image}
          onChange={handleChange}
        />
        {errors.image && <p className="error">{errors.image}</p>}

        <label>Description</label>
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
        ></textarea>
        {errors.description && <p className="error">{errors.description}</p>}

        <button type="submit" className="btn">Ajouter</button>
      </form>
    </div>
  );
}
