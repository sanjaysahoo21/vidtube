import React from 'react';
import './Home.css';
import Sidebar from "../../Components/Sidebar/Sidebar.jsx";
function Home({sidebar}) {
    return (
        <>
            <Sidebar sidebar={sidebar}/>
        </>
    );
}

export default Home;