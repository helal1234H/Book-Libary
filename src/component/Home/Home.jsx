
import { NavLink, useLoaderData } from 'react-router';

const Home = () => {
    const user = useLoaderData()



    return (
        <div className='max-w-[1140px] mx-auto'>
            <div className='md:flex space-y-4 items-center justify-center gap-24 bg-[#1313130d] h-[400px] py-4 rounded-sm'>
                <div >
                    <h1 className='text-5xl font-bold'>Books to freshen up <br /> your bookshelf</h1>
                    <NavLink to={`/booklist`}> <button className='mt-6 bg-[#23BE0A] p-3 rounded-sm text-white'>View The List</button></NavLink>
                </div>
                <div className=''>
                    <figure className='h-48 flex justify-center items-center'>
                        <img src="https://i.ibb.co.com/YdQDMpn/81me-ud-V63-L-AC-UF1000-1000-QL80.jpg" className='h-70' alt="" />
                    </figure>
                </div>
            </div>

            <div className='text-6xl font-bold text-center mt-[100px] mb-10' ><h1>Books</h1></div>
            <div className='md:grid grid-cols-3 gap-6'>

                {
                    user.map(book => <div className='border-2 border-gray-300 p-4 space-y-3 rounded-md'>
                        <div className='w-[326px] h-[220px] bg-[#1313130d] flex items-center justify-center rounded-2xl '><figure><img src={book.image} className='h-30  ' alt="" /></figure></div>

                        <div className='  space-x-5'><span className='bg-[#23be0a0d] text-[#23be0a] rounded-2xl py-2 px-3'>Young Adult</span>
                            <span className='py-2 px-3 bg-[#23be0a0d] text-[#23be0a] rounded-2xl'>Identity</span></div>
                        <p className='text-3xl font-bold'>{book.bookName}</p>
                        <p className='font-bold'>{book.author}</p>
                        <div className='border-1 border-gray-300 border-dotted'></div>
                        <div className='flex items-center justify-between  px-5'>
                            <span>{book.category}</span>
                            <span className='flex'>{book.rating}
                                <img src="https://i.ibb.co.com/MxJ6LTFS/star-icon-vector.jpg" className='h-6' alt="" />
                            </span>
                        </div>
                    </div>
                    )
                }
            </div>

        </div>
    );
};

export default Home;
