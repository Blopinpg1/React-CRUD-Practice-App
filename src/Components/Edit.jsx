import { useState, useEffect, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ProductContext } from "../utils/Context";
import {toast} from "react-toastify";

const Edit = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [products, setProducts] = useContext(ProductContext);

  // Find the product to edit
  const productToEdit = products.find((p) => String(p.id) === String(id));

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");

  useEffect(() => {
    if (productToEdit) {
      setTitle(productToEdit.title);
      setCategory(productToEdit.category);
      setPrice(productToEdit.price);
      setDescription(productToEdit.description);
      setImage(productToEdit.image);
    }
  }, [productToEdit]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const updatedProduct = {
      ...productToEdit,
      title,
      category,
      price: parseFloat(price),
      description,
      image,
    };

    const updatedProducts = products.map((p) =>
      p.id === updatedProduct.id ?  updatedProduct : p
    );

    setProducts(updatedProducts);
    localStorage.setItem("products", JSON.stringify(updatedProducts));
     toast.success("Product edited successfully!");
    navigate(-1); // Go back 
  };

  if (!productToEdit) {
    return <p>Product not found!</p>;
  }

  return (
    <div className="max-w-xl mx-auto p-6 bg-zinc-100 rounded shadow mt-10 w-1/2 h-1/2">
      <h2 className="text-2xl font-semibold mb-6">Edit Product</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-4 w">
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="border px-3 py-2 rounded"
          required
        />
        <input
          type="text"
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="border px-3 py-2 rounded"
          required
        />
        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className="border px-3 py-2 rounded"
          required
          min="0"
          step="0.01"
        />
        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="border px-3 py-2 rounded"
          rows="10"
          required
        />
        <input
          type="text"
          placeholder="Image URL"
          value={image}
          onChange={(e) => setImage(e.target.value)}
          className="border px-3 py-2 rounded"
          required
        />
        <button
          type="submit"
          className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
        >
          Update Product
        </button>
      </form>
    </div>
  );
};

export default Edit;
