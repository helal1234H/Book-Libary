
import { NavLink } from 'react-router';

const Navli = () => {





    return (
        <div className='max-w-[1140px] mx-auto p-4'>
            <div className='flex justify-between mx-w-[1140px] mx-auto'>
                <span>
                    <h1 className='text-2xl font-bold'>Book Vibe</h1>


                </span>
                <ul className={`flex gap-4  text-[#7a7a7a]  `}  >
                    <li ><NavLink >Home</NavLink></li>
                    <li><NavLink to={`/booklist`} className={({ isActive }) =>
                        isActive ? "text-green-600 font-bold border-2 border-green-400 p-1.5 rounded-sm" : "hover:text-green-500"
                    }  >Listed Books</NavLink></li>
                    <li><NavLink to={`/chart`} className={({ isActive }) =>
                        isActive ? "text-green-600 font-bold border-2 border-green-400 p-1.5 rounded-sm" : "hover:text-green-500"
                    } >Pages to Read</NavLink></li>
                    <li><NavLink to={`/helal`} className={({ isActive }) =>
                        isActive ? "text-green-600 font-bold border-2 border-green-400 p-1.5 rounded-sm" : "hover:text-green-500"
                    } >তারেখ এখানে ক্লিক করো </NavLink></li>

                </ul>
                <div className=' space-x-4'>

                    <button className='bg-[#23BE0A] py-1 px-2.5 rounded-sm text-white'>sin up</button>

                    <button className='bg-[#59C6D2] py-1 px-2.5 rounded-sm text-white'>sin up</button>
                </div>
            </div>

        </div>
    );
};

export default Navli;