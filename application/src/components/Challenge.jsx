
import Apple from "./Apple"
import Stocks from "./Stocks"
import Nvda from "./Nvda"
import Opportunity from "./Opportunity"
import code from "../assets/code.png"

const Challenge = () => {
    return (
        <div>
            <div className="flex justify-between flex-col lg:flex-row md:flex-col mt-10 mb-10">
                <div className="w-200">
                    <div className="mb-10">
                        <p className="flex items-center text-2xl text-left font-sans"><div className="w-2 h-2 bg-black rounded-2xl mr-1"></div><span>Challenges</span></p>
                    </div>
                    <div>
                        <p className="font-bold lg:text-5xl md:text-3xl font-sans">Instant AI Insights <br /> in Seconds</p>
                    </div>
                    <div className="grid gap-1 w-70 mt-10
                    grid-cols-2
                    md:grid-cols-2
                    lg:grid-cols-4 lg:w-150
                    ">
                        <div className="bg-gray-300 px-4 py-1 rounded-sm">
                            <Nvda />
                        </div>
                        <div className="bg-gray-300 px-4 py-1 rounded-sm">
                            <Apple />
                        </div>
                        <div className="bg-gray-300 px-4 py-1 rounded-sm">
                            <Stocks />
                        </div>
                        <div className="bg-gray-300 px-4 py-1 rounded-sm">
                            <Opportunity />
                        </div>
                    </div>
                </div>
                <div className="mt-5 md:mt-5 sm:mt-5">
                    <p className='lg:text-2xl md:text-xl font-sans'>Institutional-grade Ai agents analyze stocks, crypto, forex <br /> and ETFs in real-time providing actionable insights<br /> for quick informed decision </p>
                </div>
            </div>
            <div className="mt-10">
                <img className="w-full rounded-xl" src={code} alt="code" />
            </div>
        </div>
    )
}

export default Challenge