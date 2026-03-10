
import tools from "../assets/tools.png"

const Roles = () => {
    return (
        <div className="mb-20">
            <div className="">
                <div className="mb-10 text-center">
                    <p className="flex items-center justify-center text-2xl text-left font-sans"><div className="w-2 h-2 bg-black rounded-2xl mr-1"></div><span>Roles</span></p>
                    <h1 className='lg:text-5xl sm:text-3xl font-bold mt-20 font-sans '>Solution For Every Market Role</h1>
                    <p className='lg:text-xl mt-10 md:text-xl sm:text-sm'>Whether you invest, trade, advise, and research, FinSage seamlessly <br /> integrates into your workflow</p>
                </div>
            </div>

            <div className='flex justify-between flex-col lg:flex-row md:flex-col'>
                <div className='w-0.5 h-30 bg-black'></div>
                <div className='flex'>
                    <div className='flex justify-center items-center w-10 h-10 rounded-4xl bg-black'>
                        <div className='flex justify-around items-baseline'>
                            <div className='w-1 h-2 bg-white m-0.5'></div>
                            <div className='w-1 h-4 bg-white m-0.5'></div>
                            <div className='w-1 h-3.5 bg-white m-0.5'></div>
                        </div>
                    </div>
                    <div className='flex flex-col ml-2'>
                        <h1 className='font-bold text-2xl'>Day Traders</h1>
                        <div className='mt-5'>
                            <p>
                                <p>
                                    Live signals and momentum <br /> indicators to capture intra-day <br /> and swing opportunities
                                </p>
                            </p>
                        </div>
                    </div>
                </div>
                <div className='w-0.5 h-30 bg-black'></div>
                <div className='flex'>
                    <div className='flex justify-center items-center w-10 h-10 rounded-4xl bg-black'>
                        <div className='flex justify-around items-baseline'>
                            <div className='w-1 h-2 bg-white m-0.5'></div>
                            <div className='w-1 h-4 bg-white m-0.5'></div>
                            <div className='w-1 h-3.5 bg-white m-0.5'></div>
                        </div>
                    </div>
                    <div className='flex flex-col ml-2'>
                        <h1 className='font-bold text-2xl'>Long-Term Investors</h1>
                        <div className='mt-5'>
                            <p>
                                <p>
                                    In-dept research and strategic value <br /> assessment to create lasting wealth <br /> through time.
                                </p>
                            </p>
                        </div>
                    </div>
                </div>
                <div className='w-0.5 h-30 bg-black'></div>
                <div className='flex'>
                    <div className='flex justify-center items-center w-10 h-10 rounded-4xl bg-black'>
                        <div className='flex justify-around items-baseline'>
                            <div className='w-1 h-2 bg-white m-0.5'></div>
                            <div className='w-1 h-4 bg-white m-0.5'></div>
                            <div className='w-1 h-3.5 bg-white m-0.5'></div>
                        </div>
                    </div>
                    <div className='flex flex-col ml-2'>
                        <h1 className='font-bold text-2xl'>Advisors & Planners</h1>
                        <div className='mt-5'>
                            <p>
                                Clients-ready report and portfolio <br /> optimization features for superior <br /> advisory outcomes
                            </p>
                        </div>
                    </div>
                </div>
                <div className='w-0.5 h-30 bg-black'></div>
            </div>
            <div className="mt-30">
                <img className="w-full" src={tools} alt="tools" />
            </div>
        </div>
    )
}

export default Roles