
import React from "react";


function NavItem({children, onNavItemClick}){
    
    return (
        <li className="nav-item">
            <div className="nav-link" onClick={()=> onNavItemClick(children)}>{children}</div>
        </li>
    )
}

export default NavItem;