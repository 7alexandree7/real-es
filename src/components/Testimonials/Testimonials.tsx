import { TESTIMONIALS } from '@/Constants'
import Image from 'next/image'
import React from 'react'

const Testimonials = () => {
    return (
        <section className='container mx-auto my-20 border-b pb-10'>
            <h2 className='mb-20 text-center text-3xl tracking-tighter md:text-4xl lg:text-5xl'>What Our Clients Said</h2>
            <div className='flex flex-wrap'>
                {TESTIMONIALS.map((testimonial, index) => (
                    <div className='w-full p-2 md:w-1/2 lg:w-1/4' key={index}>
                        <div className='rounded-xl border p-4'>


                            <div className='flex items-center'>
                                <Image
                                    src={testimonial.image}
                                    alt={testimonial.name}
                                    width={80}
                                    height={80}
                                    className='rounded-full mr-4 border-4 border-neutral-400'
                                />
                                <div>
                                    <h4 className='w-full'>{testimonial.name}</h4>
                                    <span className='text-sm text-neutral-600'>{testimonial.instagram}</span>
                                </div>
                            </div>
                            <p className='p-4'>{testimonial.feedback}</p>
                            <p className='ml-4 text-sm text-neutral-400'>{testimonial.city_country}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default Testimonials
