
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Insight from './components/Insight'
import Challenge from './components/Challenge'
import Roles from './components/Roles'
import Learning from './components/Learning'
import Trade from './components/Trade'
import Footer from './components/Footer'

const App = () => {
  return (
    <div className='w-full'>
      <div className=''>
        <div className='bg-linear-to-r from-white via-blue-400 to-pink-100 p-20'>
          <Navbar />
        </div>
        <div className='bg-linear-to-r from-white via-blue-400 to-pink-100 p-20'>
          <Hero />
        </div>
        <div className='bg-linear-to-r   via-pink-50 to-blue-200 p-20'>
          <Insight />
        </div>
        <div className='bg-linear-to-r  via-pink-200 to-blue-100 p-20'>
          <Challenge />
        </div>
        <div className='bg-linear-to-r  via-pink-50 to-blue-200 p-20'>
          <Roles />
        </div>
        <hr  />
        <div className='bg-linear-to-r  via-pink-50 to-blue-200 p-20'>
          <Learning />
        </div>
           <hr  />
        <div className='bg-linear-to-r  via-pink-50 to-blue-200 p-20'>
          < Trade/>
        </div>
        <hr />
        <div className='bg-linear-to-r  via-blue-200 to-pink-50 p-20 pt-20'>
          <Footer />
        </div>
      </div>
    </div>
  )
}

export default App