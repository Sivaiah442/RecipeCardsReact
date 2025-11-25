import {createRoot} from "react-dom/client";
import RecipeCard from "./Recipe";
const root=createRoot(document.getElementById("root"));
import data from "./data";
import { useState } from "react";
function Cards(){
    return(
       <div className="mainparent">
        {
           data.map((item)=>(
             <RecipeCard con={item}/>
           )) 
        }
       </div>
    )
}

root.render(< Cards/>);

