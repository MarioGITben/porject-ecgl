import React from 'react'
import Navbar from '../components/navbar'
import Main from '../components/main'
import Courses_programs from '../components/courses_programs'
import About_us from '../components/about_us'
import Courses_section from '../components/courses_section'
import Map from '../components/map_section'
import Footer from '../components/footer'
import '../styles/fonts.css'
import '../styles/landingPage.css'

const landingpage = () => {
  return (
    <>
        <Navbar></Navbar>
        <Main></Main> 
        <Courses_programs></Courses_programs>
        <About_us></About_us>
        <Courses_section></Courses_section>
        <Map></Map>
        <Footer></Footer>
    </>
  )
}

export default landingpage