
import { navLinks } from "../constants/navigation"
import { resourceLinks } from "../constants/resource"
import { tooLink } from "../constants/tools"
import Logo from "./Logo"

const Footer = () => {
    return (
        <div>
            <div className='flex flex-wrap justify-between mt-30
            flex-col items-start
            md:flex-col
            lg:flex-row
            '>
                <div className='flex flex-col'>
                    <div className="flex items-center">
                        <div className="w-7 h-7 border-2 border-black rounded-2xl z-50 bg-black"></div>
                        <div className="w-7 h-7 border-2 border-black bg-white rounded-2xl -ml-2"></div>
                        <div className="flex justify-center items-center">
                            <h1 className="text-3xl font-semibold">FinSage</h1>
                        </div>
                    </div>
                    <div className="flex justify-between flex-col w-70 mt-30">
                        <p className="font-sans text-xl">Private Policy</p>
                        <p className="font-sans text-xl">Terms for Use</p>
                    </div>
                </div>
                <ul>
                    <h1 className="font-sans text-xl mb-10">Navigation</h1>
                    {navLinks.map((link) => (
                        <li className="font-sans text-xl" key={link.id}>
                            <a href="#">{link.title}</a>
                        </li>
                    ))}
                </ul>

                <ul>
                    <h1 className="font-sans text-xl mb-10">Tools</h1>
                    {tooLink.map((tool) => (
                        <li className="font-sans text-xl" key={tool.id}>{tool.title}</li>
                    ))}
                </ul>

                <ul>
                    <h1 className="font-sans text-xl mb-10">Resources</h1>
                    {resourceLinks.map((resource) => (
                        <li className="font-sans text-xl" key={resource.id}>{resource.title}</li>
                    ))}
                </ul>
            </div>
            {/* <div>
                <Logo />
            </div> */}
        </div>
    )
}

export default Footer