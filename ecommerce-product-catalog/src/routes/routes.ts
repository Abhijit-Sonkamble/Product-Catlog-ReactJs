import { createBrowserRouter } from "react-router"
import App from "../App"
import Dashboard from "../Pages/DashboardPage"
import ViewPage from "../Pages/ViewPage"


export const router = createBrowserRouter([
    {
        path: "/",
        Component: App,
        children: [
            {
                 path: "/",
                Component: Dashboard
            },
            {
                 path: "/products/:id",
                Component: ViewPage
            }
        ]
    }
])