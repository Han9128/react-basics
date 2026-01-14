// props receive an object of properties given to this component in its parent module
// function Navbar(props){
//     return (
//        <p>{props.isLoggedIn?"Welcome!":"Pleae Log In"}</p>
//     );
// }

// we can also destructure the props while receiving it and directly use the name

function Navbar({isLoggedIn}){
    return(
        <p>{isLoggedIn ?"Welcome!":"Pleae Log In"}</p>
    );
}

export default Navbar;