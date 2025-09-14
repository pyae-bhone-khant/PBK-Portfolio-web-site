import { Link } from "react-router-dom";
import Mode from "./mode.jsx";
import { useContext } from "react";

export default function Navbar() {
    return (
        < div className=  " mb-8 flex justify-between px-6 py-4 shadow-lg dark:bg-gray-900 ">
            <h2 className="text-lg font-bold">PBK</h2>
            <nav className="gap-8 space-x-6 text-lg" >
                <Link to="/" className ="hover:text-green-500">Home</Link>
                <Link to="/about"  className ="hover:text-green-500" >About</Link>
                <Link to="/project"  className ="hover:text-green-500">Project</Link> 
                <Link to="/skills"  className ="hover:text-green-500">Skills</Link>
                <Link to="/contact"  className ="hover:text-green-500">Contact</Link>
            </nav>  
            <Mode />
        </ div>
    );
} 