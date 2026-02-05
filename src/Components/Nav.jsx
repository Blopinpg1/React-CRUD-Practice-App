import { useContext, useMemo } from "react";
import { ProductContext } from "../utils/Context";
import { Link } from "react-router-dom";

// Hash function to convert string to HSL color
const getColorFromCategory = (str) => {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  const hue = hash % 360;
  return `hsl(${hue}, 70%, 70%)`; // pastel-like colors
};

const Nav = () => {
  const [products] = useContext(ProductContext);

  // Compute distinct categories
  const distinct_category = useMemo(() => {
    const cats = products?.reduce((acc, cv) => [...acc, cv.category], []) || [];
    return [...new Set(cats)];
  }, [products]);

  return (
    <nav className="w-[15%] h-full bg-zinc-100 flex flex-col items-center pt-5">
      <a
        className="py-3 px-5 border rounded border-blue-200 text-blue-300"
        href="/create"
      >
        Add New Products
      </a>
      <hr className="my-3 w-[80%]" />
      <h1 className="text-2xl mb-3 w-[80%] whitespace-nowrap">
        Category Filter
      </h1>
      <div className="w-[80%]">
        {distinct_category.map((c, i) => (
          <Link
            key={i}
            to={`/?category=${c}`}
            className="flex mb-3 items-center"
          >
            <span
              style={{ backgroundColor: getColorFromCategory(c) }}
              className="rounded-full mr-2 w-[15px] h-[15px]"
            ></span>
            {c}
          </Link>
        ))}
      </div>
    </nav>
  );
};

export default Nav;
