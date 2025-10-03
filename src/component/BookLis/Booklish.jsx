import React from 'react';
import { NavLink, useLoaderData } from 'react-router';

const Booklish = () => {

    const user = useLoaderData()


    return (
        <div className='max-w-[1140px] mx-auto'>
            <div className='text-center h-[100px] text-4xl font-bold bg-[#1313130d] rounded-sm flex justify-center items-center '><h1>Book</h1></div>
            <div className='text-center mt-8'><button className='px-3.5 py-2 bg-[#23BE0A] text-white font-bold rounded-lg'>Sort By</button></div>
            <div className='flex'>

                <button className='border-t-1 border-r-1 border-gray-300 border-l-1 px-4 rounded-sm'>Read Books</button>
                <div className='border-b-1 w-full flex-1 border-gray-300'> <button className='text-sm p-2'>Wishlist Books</button></div>
            </div>

            {
                user.map(book => <div className='flex items-center space-x-6 mt-9 border-1  border-gray-300 border-l-1   '>
                    <div className='p-5 rounded-2xl'> <div className=' w-[200px] h-[220px] bg-[#1313130d] flex items-center justify-center rounded-2xl'> <img src={book.image} className='h-40 ' alt="" /></div></div>
                    <div className=''>

                        <p className='text-3xl font-bold'>{book.bookName}</p>
                        <p className='font-bold'>{book.author}</p>
                        <div className=' space-x-5'><span>{book.tags}</span>
                            <span className='py-2 px-3 bg-[#23be0a0d] text-[#23be0a] rounded-2xl'>#Young Adult</span>
                            <span className='py-2 px-3 bg-[#23be0a0d] text-[#23be0a] rounded-2xl'>#Identity</span>
                            <span>Year of Publishing: {book.yearOfPublishing}</span>
                            <span>Publisher: {book.publisher}</span>
                            <span>Total page:{book.totalPages}</span></div>
                        <div className='border-1  border-gray-300 border-l-1 mt-9'></div>

                        <div className='flex space-x-10 mt-5'>
                            <span className='py-2 px-3 bg-[#328eff26] text-[#328eff] rounded-2xl'>Category: {book.category}</span>
                            <span className='py-2 px-3 bg-[#ffac3326] text-[#ffac33] rounded-2xl'>Rating: {book.rating}</span>
                            <span className='py-2 px-3 bg-[#23be0a] text-white rounded-2xl'><NavLink to={`/books/${book.bookId}`}>View Details</NavLink></span>
                        </div>
                    </div>

                </div>)
            }


        </div>
    );
};

export default Booklish;