import{Routes , Route} from "react-router-dom"
import Login from "./components/login.jsx";
import Register from "./components/register.jsx";

function App() {
  return (
    <Routes>
    <Route path="/" element={<Login />}/>
   <Route path="register" element={<Register />}/>
  </Routes>

  );
          

}

export default App;