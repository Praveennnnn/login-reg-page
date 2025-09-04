import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from './Login';
import Reg from './Reg';
import Home from './Home';
import Profile from './Profile';
import Example from './Example';





function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />}></Route> 
        <Route path="/Register" element={<Reg />}></Route>
        <Route path="/Home" element={<Home />}></Route>
        <Route path='/Profile' element={<Profile />}></Route>
        <Route path='/Example' element={<Example />}></Route>
      </Routes>
    </BrowserRouter>
  
  );
}

export default App;
