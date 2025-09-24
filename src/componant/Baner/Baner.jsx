import React from 'react';
import Button from '../Navbar/Button';

const Baner = () => {
    return (
        <div>
            <div className=' rounded-2xl border-2 max-w-[1600px] p-3 grid grid-cols-3 text-white gap-4 mx-auto mt-5'>
            <div className=' bg-gray-400 h-[250px] rounded-2xl justify-center flex flex-col  items-center'>
                <h1 className='text-3xl font-bold'>Pending</h1>
                <p><span className='text-2xl font-bold' >0</span></p>

            </div>
            <div className=' bg-pink-400 h-[250px] rounded-2xl justify-center flex flex-col  items-center'>
                 <h1 className='text-3xl font-bold'>Pending</h1>
                <p><span className='text-2xl font-bold' >0</span></p>
            </div>
            <div className=' bg-green-500 h-[250px] rounded-2xl justify-center flex flex-col  items-center'>
                 <h1 className='text-3xl font-bold'>Pending</h1>
                <p><span className='text-2xl font-bold' >0</span></p>
            </div>
        </div>
        <Button></Button>
        </div>
        
    );
};

export default Baner;