import Api from "./Api"
import Dashboard from "./Dashboard"
import Excel from "./Excel"
import Mobile from "./Mobile"



const Explore = () => {
  return (
    <div className='mt-20'>
        <div className="mb-20">
            <button className='font-bold text-2xl font-sans'>Execute &#8594;</button>
        </div>
        <div className="mb-5">
            <p className="text-gray-500 font-sans">Integrations</p>
        </div>
        <div className="grid gap-1 text-center
        grid-cols-2
        md:grid-cols-4
        ">
            <div className="bg-gray-300 px-4 py-1 rounded-sm">
                <Api />
            </div>
            <div className="bg-gray-300 px-4 py-1 rounded-sm">
                <Dashboard />
            </div>
            <div className="bg-gray-300 px-4 py-1 rounded-sm">
                <Excel />
            </div>
            <div className="bg-gray-300 px-4 py-1 rounded-sm">
                <Mobile />
            </div>
        </div>
    </div>
  )
}

export default Explore