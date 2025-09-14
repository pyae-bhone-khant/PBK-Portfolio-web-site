import { ThemeProvider, createTheme } from "@mui/material/styles";
import { useState, createContext, useEffect } from "react";

export const ModeContext = createContext();

import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom"; // <-- use react-router-dom, not react-router
import MainLayOut from "../MainLayout/MainLayout";
import Home from "../pages/Home/Home";
import About from "../pages/About/About";
import Project from "../pages/Project/Project";
import Skill from "../pages/Skills/skill";
import Contact from "../pages/Contact/Contact";
import Error from "../pages/Error/Error";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayOut />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/about", element: <About /> },
      { path: "/project", element: <Project /> },
      { path: "/skills", element: <Skill /> },
      { path: "/contact", element: <Contact /> },
       { path: "*", element: <Error /> },
    ],
  },
]);

export default function ModeProvider({ children }) {
  const [mode, setMode] = useState("dark");
  useEffect(() => {
    if (mode === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [mode]);

  const theme = createTheme({
    palette: {
      mode,
    },
  });

  return (
    <ModeContext.Provider value={{ mode, setMode }}>
      <ThemeProvider theme={theme}>
        <RouterProvider router={router} />
        {/* If you want to render children, put them here */}
        {children}
      </ThemeProvider>
    </ModeContext.Provider>
  );
}