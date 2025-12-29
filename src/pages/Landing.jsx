import React from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import HeroSection from '../components/HeroSection'
import Features from '../components/Features'
import Steps from '../components/Steps'
import Testimonials from '../components/Testimonials'
import Contacts from '../components/Contacts'
import CTAsection from '../components/CTAsection'

const Landing = () => {
  return (
    <>
    <Header/>
    <HeroSection/>
    <Features/>
    <Steps/>
    <Testimonials/>
    <Contacts/>
    <CTAsection/>
    <Footer/>
    </>
  )
}

export default Landing