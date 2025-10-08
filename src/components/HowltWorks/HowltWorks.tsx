import { HOW_IT_WORKS } from '@/Constants'
import { CircleCheckBig } from 'lucide-react'
import React from 'react'

const HowltWorks = () => {
  return (
    <div className='container mx-auto my-10 border-b pd-10'>
      <h2 className='text-neutral-800 text-center text-3xl tracking-tighter md:text-4xl lg:text-5xl'>{HOW_IT_WORKS.title}</h2>
      <p className='mx-auto my-10 max-w-4xl text-center'>{HOW_IT_WORKS.content}</p>

      <div className='works relative h-[640px] rounded-xl'>
        <div className='absolute top-0 left-0 h-full overflow-hidden p-10'>
          {HOW_IT_WORKS.steps.map((step, index) => (
            <div className='' key={index}>
              <div className='flex items-center'>
                <CircleCheckBig className='text-green-400 mr-4' />
                <h6 className='font-medium uppercase text-neutral-200'>{step.title}</h6>
              </div>
              <p className='text-neutral-300 my-2 max-w-80 p-2'>{step.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default HowltWorks
