import { FEATURED_PROPERTIES } from '@/Constants'
import { Star } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const FeaturedProperties = () => {
  return (
    <section className='container mx-auto border-b py-6 pb-10'>
      <h2 className='text-center text-3xl tracking-tighter md:text-4xl lg:text-5xl'>Featured Properties</h2>

      <div className='text-center flex flex-wrap'>
        {FEATURED_PROPERTIES.map((property, index) => (
          <div className='w-full sm:w-1/2 md:w-1/3 lg:w-1/4' key={index}>
            <Link className='m-2 inline-block' href={'#'}>
            <div className='p-8'>
              <Image src={property.image} alt={property.name} width={300} height={300} className='rounded-lg object-cover mb-8'/>
              <div className='text-center'>
                <h6 className='mb-1 mt-1 font-medium'>{property.name}</h6>
                  <span>{property.price}</span>
              </div>
              <div className='mt-2 flex justify-center items-center'>
                <Star fill='gold'  strokeWidth={0}/>
                <span>{property.rating} ({property.reviews})</span>
              </div>
            </div>
            </Link>
          </div>
        ))}
      </div>
    </section>
  )
}

export default FeaturedProperties
