
import { navLink } from "../constants"

const Navbar = () => {
    return (
        <div className="">
            <div className="flex justify-between items-center">
                <div className="flex justify-center items-center -mt-20">
                    <div className="w-7 h-7 border-2 border-black rounded-2xl z-50 bg-black"></div>
                    <div className="w-7 h-7 border-2 border-black bg-white rounded-2xl -ml-2"></div>
                    <div className="flex justify-center items-center">
                        <h1 className="text-3xl font-semibold">FinSage</h1>
                    </div>
                </div>
                <nav className="hidden md:block">
                    {navLink.map((nav) => (
                        <li className="list-none text-2xl" key={nav.id}>
                            <a className="underline" href="#">{nav.title}</a>
                        </li>
                    ))}
                </nav>
            </div>
        </div>
    )
}

export default Navbar