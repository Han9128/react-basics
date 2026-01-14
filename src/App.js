import './App.css';
import Navbar from './Components/Navbar/Navbar';

const isLoggedIn = true;
function App() {
  return (
    <div>
    <Navbar isLoggedIn = {isLoggedIn}/>
    {/* <h1>Hello from React</h1> */}
    </div>
  );
}

export default App;
