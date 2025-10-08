import { ABOUT_US_TEXT } from '@/Constants'
import React from 'react'

const AboutUs = () => {
    return (
        <section className='container mx-auto my-20 border-b pb-10'>
            <div className='mb-8'>
                <h2 className='mb-6 text-center text-3xl tracking-tighter md:text-4xl lg:text-5xl'>About Ts</h2>
                <p className='py-6 text-center text-lg tracking-tighter lg:pr-20'>{ABOUT_US_TEXT}</p>
            </div>

            <div className='flex flex-wrap text-center'>

                <div className='w-full lg:w-1/2 p-6 border-neutral-700 lg:border-r'>
                    <p className='bg-gradient-to-r from-purple-400 via-pink-500 to-purple-800 bg-clip-text text-transparent text-3xl  lg:text-6xl font-bold'>10000+</p>
                    <p className='my-8 font-medium'>Clients from 2020</p>
                </div>

                <div className='w-full lg:w-1/2 p-6'>
                    <p className='bg-gradient-to-r from-green-400  to-green-800 bg-clip-text text-transparent text-3xl  lg:text-6xl font-bold'>3000+</p>
                    <p className='my-8 font-medium'>Properties Sold</p>
                </div>
            </div>
        </section>
    )
}

export default AboutUs
