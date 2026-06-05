
import banner from './../../assets/banner.png'
const Header = () => {
    return (
       <div>
         <div className='flex justify-between gap-4 mt-12'>

            <div className=' flex flex-col items-center justify-center'>
                <h1 className='text-5xl font-bold'>
                    Supercharge your digital workflow
                </h1>
                <p>
                    Access premium AI tools, design assets, templates, and productivity
                    software—all in one place. Start creating faster today.

                    Explore Products
                </p>
                <div className="flex gap-2 mt-2">
                    <button className='btn btn-primary rounded-full'>Explore Products</button>
                    <button>Watch Demo</button>
                </div>
            </div>
            <div>
                <img src={banner} alt="" />
            </div>
        </div>

<div className='bg-blue-500 flex justify-around items-center text-center gap-2'>
    
        <div className='py-5'>
            <h1 className='text-3xl font-bold text-white'>50k+</h1>
            <p>Active Users</p>
        </div>
       
        <div className='py-5'>
            <h1 className='text-3xl font-bold text-white'>200+</h1>
            <p>premium Tools</p>
        </div>
         <div className='py-5'>
            <h1 className='text-3xl font-bold text-white'>4.9</h1>
            <p>Rating</p>
        </div>
</div>
       </div>
       
    );
};

export default Header;