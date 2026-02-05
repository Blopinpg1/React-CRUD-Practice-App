import {  useNavigate, useParams } from "react-router-dom";
import { useEffect, useState, useContext } from "react";
import Loading from "./Loading";
import { ProductContext } from "../utils/Context";
import { toast } from "react-toastify";

const Details = () => {
  const navigate = useNavigate()
  const [products,setproducts] = useContext(ProductContext);
  const [product, setproduct] = useState(null);
  const { id } = useParams();

  useEffect(() => {
    if (!product) {
      const found = products.find((p) => String(p.id) === String(id));
      setproduct(found);
    }
  }, [product, id, products]);

  const handleDelete = () => {
    // Filter out the product with current id
    const updatedProducts = products.filter((p) => String(p.id) !== String(id));
    setproducts(updatedProducts);
    localStorage.setItem("products", JSON.stringify(updatedProducts)); // update localStorage

    // Redirect back to home page or product list
      toast.success("Product deleted successfully!");
    navigate("/");
  };


  const handleEdit = () => {
    navigate(`/edit/${id}`); // Navigate to the edit page for this product
  };


  

  return product ? (
    <div className="w-[70%] flex h-full m-auto p-[10%] items-center">
      <img
        className="w-[40%] h-[80%] object-contain justify-between"
        src={product.image}
        alt={product.title}
      />
      <div className="content w-[50%]">
        <h1 className="text-4xl">{product.title}</h1>
        <h3 className="text-zinc-400 my-5">{product.category}</h3>
        <h2 className="text-red-200 mb-3">${product.price}</h2>
        <p className="mb-[8%]">{product.description}</p>
        <button  onClick={handleEdit} className="mr-5 py-3 px-5 border rounded border-blue-200 text-blue-300">
          Edit
        </button>
        <button onClick={handleDelete} className="py-3 px-5 border rounded border-red-200 text-red-300">
          Delete
        </button>
      </div>
    </div>
  ) : (
    <Loading />
  );
};

export default Details;
