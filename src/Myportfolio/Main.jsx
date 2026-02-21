import React from 'react'
import Home from './Home'
import About from './About'
import Skills from './Skills'
import Project from './Project'
import Contact from './Contact'
import Navbar from './Navbar'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

const Main = () => {
    return (
        <>
            <BrowserRouter>
                <Navbar />

                <Routes>
                    <Route element={<Home />} path='/' />
                    <Route element={<About />} path='/about' />
                    <Route element={<Skills />} path='/skills' />
                    <Route element={<Project />} path='/project' />
                    <Route element={<Contact />} path='/contact' />
                </Routes>

            </BrowserRouter>
            

        </>

    )
}

export default Main


