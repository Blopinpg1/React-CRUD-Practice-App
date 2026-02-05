import axios from "./axios";
import { useEffect, createContext, useState } from "react";

export const ProductContext = createContext();

const Context = (props) => {
  const [products, setproducts] = useState(() => {
    try {
      const stored = localStorage.getItem("products");
      return stored ? JSON.parse(stored) : [];
    } catch (e) {
      console.error("Invalid JSON in localStorage:", e);
      return [];
    }
  });

  const getproducts = async () => {
    try {
      const { data } = await axios("/products");
      if (products.length === 0) {
        setproducts(data);
        localStorage.setItem("products", JSON.stringify(data));
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getproducts();
  }, []);

  return (
    <ProductContext.Provider value={[products, setproducts]}>
      {props.children}
    </ProductContext.Provider>
  );
};

export default Context;
