// props receive an object of properties given to this component in its parent module
// function Navbar(props){
//     return (
//        <p>{props.isLoggedIn?"Welcome!":"Pleae Log In"}</p>
//     );
// }

// we can also destructure the props while receiving it and directly use the name

import "./navbar.css"

function Navbar({isLoggedIn}){
    return(
        <nav>
            <ul className="navbar">
                <li className="nav-item">
                    <div className="nav-link">Home</div>
                </li>
                <li className="nav-item">
                    <div className="nav-link">About</div>
                </li>
                <li className="nav-item">
                    <div className="nav-link">Contact</div>
                </li>
            </ul>
        </nav>
    );
}

export default Navbar;