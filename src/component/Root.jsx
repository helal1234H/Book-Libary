import React from 'react';
import '../component/HaderBav/Nav'
import Navli from '../component/HaderBav/Nav';
import { Home } from 'lucide';
import Booklish from './BookLis/Booklish';
import { Outlet } from 'react-router';

const Root = () => {
    return (
        <div className=''>
            <Navli></Navli>

            <div>

                <Outlet></Outlet>

            </div>



        </div>
    );
};

export default Root;