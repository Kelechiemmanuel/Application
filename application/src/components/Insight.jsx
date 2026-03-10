
import Chart from "./Chart"
import Valuation from "./Valuation"
import Opportunity from "./Opportunity"
import Sentiments from "./Sentiments"
import Signals from "./Signals"
import Explore from "./Explore"



const Insight = () => {
  return (
    <div>
      <div className="text-center">
        <p className="flex justify-center items-center text-2xl text-center font-sans"><div className="w-2 h-2 bg-black rounded-2xl mr-1"></div><span>Insight</span></p>
        <h1 className="font-bold lg:text-6xl md:text-3xl sm:text-xl mb-10">24/7 Ai-Driven Market <br /> Insight Team.</h1>
        <p className="text-center lg:text-xl md:sm">
          Institutional Agents Analyzing stocks, ETFs, crypto and forex for Insight
        </p>
      </div>
      <div className="flex justify-center items-center flex-wrap mt-10">
        <div className="p-2 pl-5 pr-5 m-1 bg-black text-white text-center rounded-sm cursor-pointer">
          <Signals />
        </div>
        <div className="p-2 pl-5 pr-5 m-1 bg-[#D3D3D3] text-gray-900 text-center rounded-sm cursor-pointer">
          <Chart />
        </div>
        <div className="p-2 pl-5 pr-5 m-1 bg-[#D3D3D3] text-gray-800 text-center rounded-sm cursor-pointer">
          <Valuation />
        </div>
        <div className="p-2 pl-5 pr-5 m-1 bg-[#D3D3D3] text-gray-900 text-center rounded-sm cursor-pointer">
          <Sentiments />
        </div>
        <div className="p-2 pl-5  pr-5 m-1 bg-[#D3D3D3] text-gray-900 text-center rounded-sm cursor-pointer">
          <Opportunity />
        </div>
      </div>

      <div>
        <div className="max-h-full flex justify-between min-[720]:p-10 flex-col lg:flex-row mt-10">
          <div className="">
            <div className="mb-10">
              <p className="flex items-center text-2xl text-left font-sans"><div className="w-2 h-2 bg-black rounded-2xl mr-1"></div><span>Signals</span></p>
            </div>
            <p className="font-bold lg:text-3xl md:text-2xl sm:text-sm">Real-Time Trade<br /> Signals for Smarter <br />Investment Decision</p>
            <p className="lg:text-xl md:sm mt-6">
              Receive immediate buy/sell recommendation <br /> powered by live market data and Ai-driven algorithm
            </p>

            <Explore />
          </div>

          <div className="flex justify-center mt-5 lg:p-20 md:p-10 bg-[#D3D3D3] p-10 rounded-xl ">
            <div className="flex justify-center items-center flex-col -mt-20 gap-2">
              <div className="w-2 h-2 bg-black rounded-2xl"></div>
              <div className="w-1 h-30 bg-black rounded-2xl"></div>
              <div className="w-2 h-2 bg-gray-500 rounded-2xl"></div>
              <div className="w-1 h-30 bg-gray-500 rounded-2xl"></div>
              <div className="w-2 h-2 bg-gray-400 rounded-2xl"></div>
            </div>

            <div className="ml-3">
              <div className="bg-white p-7 rounded-sm mb-5">
                <div className="flex justify-between items-center mb-3">
                  <h3 className="font-sans">Market Data</h3>
                  <button className="bg-gray-200 p-1 rounded-2xl text-sm">Complete</button>
                </div>
                <div className="font-sans">
                  <p>live price feeds, volume & order book</p>
                </div>
              </div>
              <div className="bg-white p-7 rounded-sm mb-5">
                <div className="flex justify-between items-center mb-3">
                  <h3 className="font-sans">Ai Analysis</h3>
                  <button className="bg-gray-200 p-1 rounded-2xl text-sm">processing</button>
                </div>
                <div className="font-sans">
                  <p>live price feeds, volume & order book</p>
                </div>
              </div>
              <div className="bg-white p-7 rounded-sm mb-5">
                <div className="flex justify-between items-center mb-3">
                  <h3 className="font-sans">Trade Signals</h3>
                  <button className="bg-gray-200 p-1 rounded-2xl text-sm">Waiting</button>
                </div>
                <div className="font-sans">
                  <p>Generating buy/sell recommendation</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Insight