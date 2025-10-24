import React from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "@/index.css";

import RootLayout from "@/routes/RootLayout";
import Home from "@/routes/Home";
import Arcade from "@/routes/Arcade";
import Games from "@/routes/Games";
import Leaderboard from "@/routes/Leaderboard"; // ถ้ายังไม่มี ใส่หน้าเปล่าๆก่อนได้

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,              // ← ครอบทุกหน้า
    children: [
      { index: true, element: <Home /> },
      { path: "games", element: <Games /> },
      { path: "arcade", element: <Arcade /> },
      { path: "leaderboard", element: <Leaderboard /> },
    ],
  },
]);

createRoot(document.getElementById("root")!).render(
  <React.StrictMode><RouterProvider router={router} /></React.StrictMode>
);
