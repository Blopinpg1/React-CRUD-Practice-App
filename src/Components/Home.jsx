import Nav from "./Nav";
import { useContext, useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ProductContext } from "../utils/Context";
import Loading from "./Loading";

const Home = () => {
  const [products] = useContext(ProductContext);
  const { search } = useLocation();

  const query = new URLSearchParams(search);
  const catergory = query.get("category");

  const [filterProducts, setfilterProducts] = useState(null);

  useEffect(() => {
    if (!catergory || catergory === "undefined") {
      setfilterProducts(products);
    } else {
      setfilterProducts(products.filter((p) => p.category === catergory));
    }
  }, [catergory, products]);

  return products ? (
    <>
      <Nav />
      <div className="w-[85%] flex flex-wrap p-10 pt-[5%] gap-2 overflow-x-hidden overflow-y-auto">
        {filterProducts &&
          filterProducts.map((p) => (
            <Link
              key={p.id}
              to={`/details/${p.id}`}
              className="mr-3 mb-3 card p-3 border shadow rounded w-[18%] h-[30vh] flex flex-col justify-center items-center"
            >
              <div
                className="hover:scale-110 mb-3 w-full h-[80%] bg-contain bg-no-repeat bg-center"
                style={{ backgroundImage: `url(${p.image})` }}
              ></div>
              <h1 className="hover:text-blue-300">{p.title}</h1>
            </Link>
          ))}
      </div>
    </>
  ) : (
    <Loading />
  );
};

export default Home;
