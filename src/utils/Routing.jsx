import { Route, Routes } from "react-router-dom";
import Home from "../Components/Home";
import Details from "../Components/Details";
import Create from "../Components/Create";
import Edit  from "../Components/Edit";



// This component handles the routing of the application.
// It uses React Router to define the routes for the home page and the details page.
// The home page is displayed at the root path ("/") and the details page is displayed at "/details/:id".


const Routing = () => {
  return (
    <div className="h-screen w-screen flex">
      <Routes>
        
        <Route path="/" element={<Home />} />
        <Route path="/details/:id" element={<Details />} />
        <Route path="/create" element={<Create/>} />
         <Route path="/edit/:id" element={<Edit />} />
      </Routes>
    </div>
  );
}

export default Routing
