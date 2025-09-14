 import React, { useContext } from "react";
 
    import { ModeContext } from "../../ModeProvider/Modeprovider";

 import {
   IconButton
 } from "@mui/material";
 
    import {
          LightModeOutlined, DarkModeOutlined
    } from "@mui/icons-material"
import { Icon } from "lucide-react";
   
export default function Mode() { 
    const {mode , setMode} =  useContext(ModeContext);
     return ( 
        <>
      {mode === "dark" ? (
         <IconButton color="inherit" onClick={() => setMode("light")}>
        <LightModeOutlined  />
       </IconButton>
      ) : (
         <IconButton color="inherit" onClick={() => setMode("dark")}>
        <DarkModeOutlined />
       </IconButton>
      ) } 
     
        </> 
     )
}