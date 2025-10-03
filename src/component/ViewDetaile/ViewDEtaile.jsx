
import js from '@eslint/js';
import { useLoaderData, useNavigate } from 'react-router';


const ViewDEtaile = () => {
    const book = useLoaderData();

    const navigate = useNavigate()
    const navigatehandalar = () => {
        navigate('/booklist')
    }

    const { image, bookName, author, review,
        totalPages
        , rating, category, tags, publisher, yearOfPublishing } = book

    return (
        <div className='max-w-[1140px] mx-auto flex gap-12'>

            <div className='w-[573px] h-[550px] bg-[#1313130d] flex items-center justify-center flex-1'>
                <img src={image} className='h-[500px]' alt="" />
            </div>
            <div className='flex-1'>
                <h1 className='text-4xl font-bold'>{bookName}</h1>
                <h1 className='text-2xl font-bold'>{author}</h1>
                <div className='border-b-2 border-t-2 border-gray-300 mt-5'>{category}</div>

                <div className='border-b-2 border-gray-300 py-4'>
                    <h1><span className='font-bold'>Review:</span>   {review}</h1>


                    <div className='  space-x-5 mt-5'>
                        <span className='font-bold'>{tags}</span><span className='bg-[#23be0a0d] text-[#23be0a] rounded-2xl py-2 px-3'>Young Adult</span>
                        <span className='py-2 px-3 bg-[#23be0a0d] text-[#23be0a] rounded-2xl'>Identity</span></div>
                </div>
                <div className='flex gap-2'>
                    <div className=' space-x-5'>
                        <span> Number of Pages:</span>
                        <br /><span>publisher: </span>
                        <br /><span>Year Of Publishing:</span>
                        <br /><span>Raing</span>


                    </div>
                    <div className='font-bold'>
                        <span>{totalPages}</span> <br />
                        <span>{publisher}</span> <br />
                        <span>{yearOfPublishing}</span> <br />
                        <span>{rating}</span>
                    </div>

                </div>
                <div className=' space-x-3.5'>   <button className=' py-1 px-2.5 rounded-sm border-2 border-gray-300'>Read</button>

                    <button className='bg-[#59C6D2] py-1 px-2.5 rounded-sm text-white'>Wishlist</button>
                    <button onClick={navigatehandalar} className='bg-[#59C6D2] py-1 px-2.5 rounded-sm text-white'>Back</button>



                </div>

            </div>


        </div >
    );
};

export default ViewDEtaile; js