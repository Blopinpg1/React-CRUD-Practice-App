import Routing from "./utils/Routing";
import { Link, useLocation } from "react-router-dom";

const App = () => {
  const { search, pathname } = useLocation();
  return (
    <div className="h-screen w-screen flex">
      {(pathname != "/" || search.length > 0) && (
      <Link to="/" className="text-red-300 absolute top-[4%] left-[18%] ">
        Home
      </Link>
      )}
      <Routing />
    </div>
  );
};

export default App;
