import React from 'react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { FaTimes } from "react-icons/fa";
import { FaBars } from "react-icons/fa";


const Header = () => {
    const [menuOpen, setMenuOpen] = useState(false)
    return (
        <>
            <header className='flex justify-between items-center  py-3 mt-5  px-5 md:px-10'>
                <div className='flex gap-3  items-center'>
                    <img src="https://toppng.com/uploads/preview/open-book-icon-png-download-book-black-and-white-11563256975aruucvosij.png" alt="" style={{ height: '30px', width: '30px' }} className='mt-1' />
                    <h1 className='text-3xl text-amber-950 font-semibold '>StudySync</h1>
                </div>

                <nav className='hidden md:flex  items-center gap-8 font-semibold'>
                    <Link to='/'>Features</Link>
                    <Link to='/'>How it works</Link>
                    <Link to='/'>Testimonials</Link>
                    <Link to='/'>Contacts</Link>
                </nav>
                <div className='hidden md:flex gap-3'>
                    <Link to='/login' className='bg-amber-950 text-white p-2 me-3 rounded hover:bg-black'>Get started</Link>

                    <Link to='/login' className='bg-amber-950 text-white p-2 me-10 rounded hover:bg-black'>Sign in</Link>
                </div>

                <button className='md:hidden text-2xl' onClick={() => setMenuOpen(!menuOpen)}>
                    {menuOpen ? <FaTimes /> : <FaBars />}

                </button>
            </header>
{menuOpen &&(
            <div className='md:hidden flex flex-col items-center gap-6 py-5  font-semibold'>
                <Link to='/' onClick={() => setMenuOpen(false)}>Features</Link>
                <Link to='/' onClick={() => setMenuOpen(false)}>How it works</Link>
                <Link to='/' onClick={() => setMenuOpen(false)}>Testimonials</Link>
                <Link to='/' onClick={() => setMenuOpen(false)}>Contacts</Link>
                <Link to='/login' onClick={() => setMenuOpen(false)} className='bg-amber-950 text-white p-2 me-3 rounded hover:bg-black'>Get started</Link>
                <Link to='/login' onClick={() => setMenuOpen(false)} className='bg-amber-950 text-white p-2 me-10 rounded hover:bg-black'>Sign in</Link>

            </div>
)}
        </>
    )
}

export default Header