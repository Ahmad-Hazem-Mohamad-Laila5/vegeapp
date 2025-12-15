import React from 'react'
import Navbar from '../components/Navbar'
import ItemsHome from '../components/ItemsHome'
import Footer from '../components/Footer'
import Newletter from '../components/Newletter'

const Home = () => {
  return (
    <div>
          <Navbar />
          <ItemsHome />
         <Newletter/>
    </div>
  )
}

export default Home
