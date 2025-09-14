import { Routes, Route } from "react-router-dom";
import React from "react";
import Contact from "../pages/Contact/Contact.jsx";
import About from "../pages/About/About.jsx";
import Project from "../pages/Project/Project.jsx";
import Navbar from "../Component/Navbar/Navbar.jsx";
import Home from "../pages/Home/Home.jsx";
import Skill from "../pages/Skills/skill.jsx";
import { Outlet } from "react-router-dom";
import { Container } from "lucide-react";

export default function MainLayOut() { 
    return (
       
 <div className="flex min-h-screen flex-col bg-background text-primary dark:bg-darkmode dark:text-white">
           <Navbar /> 
           <main className="flex-1">
                <Outlet />
            </main>           
        </div>
    );
}    

