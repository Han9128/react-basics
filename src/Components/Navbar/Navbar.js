// props receive an object of properties given to this component in its parent module
// function Navbar(props){
//     return (
//        <p>{props.isLoggedIn?"Welcome!":"Pleae Log In"}</p>
//     );
// }

// we can also destructure the props while receiving it and directly use the name

import { useState } from "react";
import "./navbar.css"
import NavItem from "./NavItem";
import About from "../About";



function Navbar({isLoggedIn}){
    const [isClicked, setIsClicked] = useState(false);
    function handleClick(buttonType){
        setIsClicked(true);
    }


    return(
        <nav>
            <ul className="navbar">
                {/* <NavItem text= "Home" /> */}
                {/* we can also pass the text as children of this tag */}
                <NavItem onNavItemClick={handleClick}>{!isClicked && "Home"}</NavItem>
                <NavItem onNavItemClick={handleClick}>{isClicked? (<About />):"About"}</NavItem>
                <NavItem onNavItemClick={handleClick}>{!isClicked && "Home"}</NavItem>
            </ul>
        </nav>
    );
}

export default Navbar;

// Learning:
// we can pass text or elements between opening and closing tag as children props.