import { createBrowserRouter, RouterProvider } from "react-router-dom";
import {
  AboutPage,
  BlogPage,
  CarouselPage,
  ComponentsPage,
  GridPage,
  HomePage,
} from "./pages";

const router = createBrowserRouter([
  {
    path: "/",
    element: <HomePage />,
  },
  {
    path: "/about",
    element: <AboutPage />,
  },
  {
    path: "/blog",
    element: <BlogPage />,
  },
  {
    path: "/carousel",
    element: <CarouselPage />,
  },
  {
    path: "/components",
    element: <ComponentsPage />,
  },
  {
    path: "/grid",
    element: <GridPage />,
  },
]);

export function Router() {
  return <RouterProvider router={router} />;
}
