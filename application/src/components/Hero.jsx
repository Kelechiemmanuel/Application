
import Askai from "./Askai"

const Hero = () => {
  return (
    <div className="flex flex-col items-center justify-center mt-0 lg:-mt-50">
        <div className="flex justify-center items-center">
            <div className="w-30 h-30 border-2 border-black rounded-full"></div>
            <div className="w-30 h-30 border-2 border-black rounded-full -ml-25"></div>
            <div className="w-30 h-30 border-2 border-black rounded-full -ml-25"></div>
            <div className="w-30 h-30 border-2 border-black rounded-full -ml-20"></div>
            <div className="w-30 h-30 border-2 border-black rounded-full -ml-35"></div>
            <div className="w-30 h-30 border-2 border-black rounded-full -ml-35"></div>
        </div>
        <div className=" text-center mt-10">
            <p className="text-center lg:text-xl md:sm font-sans">
                On-demand Ai insights for stocks, ETFs, crypto and forex
            </p>
            <h1 className="font-sans font-bold lg:text-8xl md:text-4xl sm:text-xl mb-20">Data-Powered<br /> Investment Strategies</h1>

            <div>
                <input  type="text" placeholder="Type a ticker or question" className="border-2 border-black  text-black rounded-2xl text-sm 
                px-9 py-10
                md:px-40
                lg:text-2xl" />
            </div>
            <div className="mt-2">
                <button className="bg-black text-white rounded-2xl
                px-20 py-5
                md:px-50 
                lg:px-65
                ">
                    <Askai />
                </button>
            </div>
        </div>
    </div>
  )
}

export default Hero