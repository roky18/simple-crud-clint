import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import User from "./User.jsx";
import UserDetaiil from "./Components/UserDetaiil.jsx";
import UpdateUser from "./Components/UpdateUser.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App></App>,
  },
  {
    path: "user/:id",
    loader: ({ params }) => fetch(`http://localhost:3000/user/${params.id}`),
    Component: UserDetaiil,
  },
  {
    path: "update/:id",
    loader: ({ params }) => fetch(`http://localhost:3000/user/${params.id}`),
    Component: UpdateUser,
  },
]);
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
