import { createBrowserRouter } from "react-router-dom";
import  { Layout } from "../../components/templates/Layout/Layout";
import { Home } from "../../components/pages/Home/Home";

export const router = createBrowserRouter([
    {
        path : "/",
        element : <Layout />,
        children : [
            {
                index : true,
                 element : <Home/>,
            },
            {
                path : '/film/:id',
                element : <>Fillm BY Id</>
            }
            
        ]
    }
])