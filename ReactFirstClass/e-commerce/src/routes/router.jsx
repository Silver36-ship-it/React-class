import {createBrowserRouter} from "react-router";
import Login from "../assets/auth/login/login";
import Register from "../assets/auth/register/Register";
import Products from "../components/Products";

const router = createBrowserRouter([
    {
        path:"/", 
        element:<Login/>,

   },
   {
        path:"/register",
        element: <Register/>
   },
   {
     path: "/products",
     element : <Products/>
   }
])
export default router;