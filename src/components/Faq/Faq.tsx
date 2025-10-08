import React from 'react'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { FAQ } from '@/Constants'

const Faq = () => {
    return (
        <section className='mx-auto container my-20'>
            <h2 className='mb-6 text-center text-3xl tracking-tighter md:text-4xl lg:text-5xl'>FAQ</h2>

            <Accordion type='single' collapsible className='w-full'>
                {FAQ.map((item, index) => (
                    <AccordionItem key={index} value={item.value}>
                        <AccordionTrigger>{item.question}</AccordionTrigger>
                        <AccordionContent>{item.answer}</AccordionContent>
                    </AccordionItem>

                ))}
            </Accordion>
        </section>
    )
}

export default Faq
