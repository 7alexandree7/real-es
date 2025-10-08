import { SERVICES_TEXT } from '@/Constants'
import Image from 'next/image'
import React from 'react'

const Services = () => {
    return (
        <section className='container mx-auto my-8 border-b pb-10'>
            <h2 className='text-center mb-20 tracking-tighter text-3xl md:text-4xl lg:text-5xl'>Services</h2>

            <div className='flex flex-wrap'>
                <div className='w-full lg:w-1/2'>
                    <div className='p-6'>
                        <Image src='/service.jpeg' alt='services' width={600} height={600} className='rounded-xl object-cover' />
                    </div>
                </div>

                <div className='w-full lg:w-1/2'>
                    <h2 className='mt-10 text-5xl lg:text-7xl'>We are
                        <span className='leading-snug lg:block'>available in</span>
                        <span className='lg:block'>40+ Countries!</span>
                    </h2>
                    <p className='max-w-xl py-6 px-4 text-lg tracking-tighter'>{SERVICES_TEXT}</p>
                </div>
            </div>
        </section>
    )
}

export default Services
