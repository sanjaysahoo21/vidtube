import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './Components/Navbar/Navbar.jsx'
import {Route, Routes} from "react-router-dom";
import Home from "./Pages/Home/Home.jsx";
import Video from "./Pages/Video/Video.jsx";
function App() {

    const [sidebar, setSidebar] = useState(true);

  return (
    <>
        <Navbar setSidebar={setSidebar}/>
        <Routes>
            <Route path='/' element={<Home sidebar={sidebar}/>}/>
            <Route path='/video/:categoryId/:videoId' element={<Video />}/>
        </Routes>
    </>
  )
}

export default App
