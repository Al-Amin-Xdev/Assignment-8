import React from 'react';
import { Outlet } from 'react-router';
import NavBar from '../../All-Components/Navigation-Bar/NavBar';
import Footer from '../../All-Components/Footer-Section/Footer';

const Root = () => {
    return (
        <div className='max-w-6xl mx-auto'>
            <NavBar></NavBar>
            <Outlet></Outlet>
            <Footer></Footer>
        </div>
    );
};

export default Root;