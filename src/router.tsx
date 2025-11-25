import { createBrowserRouter } from "react-router-dom";
import Root from "./layouts/Root";
import Home from "./pages/Home";
import Research from "./pages/Research";
import Teams from "./pages/Teams";

const router = createBrowserRouter([
    {
        path: "/",
        element: <Root />,
        children: [
            {
                path: "",
                element: <Home />
            },
            {
                path: "research",
                element: <Research />
            },
            {
                path: "team",
                element: <Teams />
            },
        ]
    }
])

export default router;