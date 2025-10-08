'use client'

import { NAV_LINKS } from '@/Constants'
import Image from 'next/image'
import Link from 'next/link'
import React, { useState } from 'react'
import { Button } from '../ui/button'
import { Menu, X } from 'lucide-react'

const NavBar = () => {

    const [moblieMenuOpen, setMenuMoblieOpen] = useState<boolean>(false)

    const toggleMoblieMenu = () => {
        setMenuMoblieOpen(!moblieMenuOpen)
    }

    return (
        <nav className='w-screen fixed top-2 z-50 px-4'>
            <div className='container flex items-centrer justify-between rounded-lg bg-black py-3 mx-auto'>

                <div className='flex flex-shrink-0 items-center'>
                    <Image className='mr-2' src="/logo.png" alt="logo" width={60} height={30} />
                    <span className='text-xl text-white tracking-tight'>RealEs</span>
                </div>

                <div className='hidden lg:flex'>
                    <ul className='flex items-center'>
                        {NAV_LINKS.map((link, index) => (
                            <li key={index}>
                                <Link href={link.url} className='text-white text-sm px-4 py-2 hover:bg-red-600 rounded-lg'>{link.title}</Link>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className='hidden md:flex text-sm text-white mr-4'>
                    <Button variant="outline" className='mr-2 bg-black'>Sign In</Button>
                    <Button className='bg-slate-800'>Sign Up</Button>
                </div>

                <div className='lg:hidden md:flex flex-col text-whit mr-4'>
                    <Button className='cursor-pointer' onClick={toggleMoblieMenu}>
                        {moblieMenuOpen ? <X /> : <Menu />}
                    </Button>
                </div>


            </div>

            {moblieMenuOpen && (
                <div className='flex flex-col items-center justify-center mt-4 bg-black text-white p-4 rounded-lg lg:hidden'>
                    <ul className='flex flex-col text-center mb-2 '>
                        {NAV_LINKS.map((link, index) => (
                            <li key={index} className='mb-4'>
                                <Link href={link.url} className='text-white text-sm px-4 py-2 hover:bg-red-600 rounded-lg'>{link.title}</Link>
                            </li>
                        ))}
                    </ul>
                    <div className='text-sm text-white'>
                        <Button variant="outline" className='cursor-pointer mr-2 bg-black'>Sign In</Button>
                        <Button className='bg-red-800 cursor-pointer'>Sign Up</Button>
                    </div>
                </div>
            )}
        </nav>
    )
}

export default NavBar
