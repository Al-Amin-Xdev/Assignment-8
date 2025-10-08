import React from 'react';
import { Outlet } from 'react-router';
import NavBar from '../../All-Components/Navigation-Bar/NavBar';

const Root = () => {
    return (
        <div className='max-w-6xl mx-auto'>
            <NavBar></NavBar>
            <Outlet></Outlet>
        </div>
    );
};

export default Root;