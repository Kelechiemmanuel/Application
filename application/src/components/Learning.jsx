
import Start from "./Start"

const Learning = () => {
    return (
        <div className="flex flex-col mb-20">
            <div className="flex justify-between flex-col md:flex-col lg:flex-row">
                <div className="">
                    <div className="mb-10">
                        <p className="flex items-center text-2xl text-left font-sans"><div className="w-2 h-2 bg-black rounded-2xl mr-1"></div><span>Insight & Learning</span></p>
                    </div>
                    <p className="font-bold lg:text-5xl font-sans md:text-2xl sm:mb-5">Expert Insights, AI Tools, <br /> Smarter Investing</p>
                </div>
                <div className="lg:mt-25 md:mt-5 mt-5">
                    <p className='lg:text-2xl md:text-xl font-sans'>Discover expert analysis, AI-driving guidances, and practical resources <br /> design to help you invest smarter and grow confidently </p>
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-1 mt-10">
                <div className="min-h-full sm:w-full rounded-sm p-6 bg-[#f795cf]">
                    <div className="text-center">
                        <h1 className="font-bold font-sans lg:text-4xl md:text-xl">Video Tutorials</h1>
                        <p className="mt-10 font-sans lg:text-xl md:text-sm">How-to video an AI tools, features, and smarter investing</p>
                    </div>
                    <div className="flex justify-between items-center mt-52">
                        <Start />
                    </div>
                </div>
                <div className="min-h-full sm:w-full rounded-sm p-6 bg-[#4a78e3]">
                    <div className="text-center">
                        <h1 className="font-bold font-sans lg:text-4xl md:text-xl">Academy</h1>
                       <p className="mt-10 font-sans lg:text-xl md:text-sm">How-to video an AI tools, features, and smarter investing</p>
                    </div>
                    <div className="flex justify-between items-center mt-52">
                        <Start />
                    </div>
                </div>
                <div className="min-h-full sm:w-full rounded-sm p-6 bg-[#3fe5ff]">
                    <div className="text-center">
                        <h1 className="font-bold font-sans lg:text-4xl md:text-xl">Market Lens</h1>
                        <p className="mt-10 font-sans lg:text-xl md:text-sm">How-to video an AI tools, features, and smarter investing</p>
                    </div>
                    <div className="flex justify-between items-center mt-52">
                        <Start />
                    </div>
                </div>
                <div className="min-h-full sm:w-full rounded-sm p-6 bg-[#dfa868]">
                    <div className="text-center">
                        <h1 className="font-bold font-sans lg:text-4xl md:text-xl">Video Tutorials</h1>
                        <p className="mt-10 font-sans lg:text-xl md:text-sm">How-to video an AI tools, features, and smarter investing</p>
                    </div>
                    <div className="flex justify-between items-center mt-52">
                        <Start />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Learning