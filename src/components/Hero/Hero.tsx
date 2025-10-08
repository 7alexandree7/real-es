import { HERO } from '@/Constants'
import React from 'react'
import SearchForm from '../SearchForm/SearchForm'

const Hero = () => {
    return (
        <div className='hero min-h-screen flex items-center justify-center'>
            <div className='flex flex-col items-center max-w-4xl gap-6 pb-10'>

                <div className='space-y-4'>
                    <h1 className='m-4 text-center text-white text-4xl md:text-5xl lg:text-6xl font-bold'>{HERO.title}</h1>            
                    <p className='p-4 text-center text-slate-300'>{HERO.description}</p>      
                </div>

                <SearchForm />
            </div>
        </div>
    )
}

export default Hero
