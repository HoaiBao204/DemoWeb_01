import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import NewsletterBox from '../components/NewsletterBox'

const Contact = () => {
    return (
        <div>
            {/* Section Title */}
            <div className='text-3xl font-semibold text-center pt-12 pb-6 text-gray-800'>
                <Title text1={'CONTACT'} text2={'US'} />
            </div>

            {/* Contact Info Section */}
            <div className='my-12 flex flex-col justify-center md:flex-row gap-12'>
                {/* Image Section */}
                <img className='w-full md:max-w-[480px] rounded-lg shadow-lg' src={assets.contact_img} alt="Contact Us" />

                {/* Contact Details */}
                <div className='flex flex-col justify-center items-start gap-6 md:w-1/2'>
                    {/* Store Info */}
                    <div className='bg-white shadow-lg rounded-lg p-6'>
                        <p className='font-semibold text-xl text-gray-800'>Our Store</p>
                        <p className='text-gray-600'>331 QL1A <br /> An Phu Dong, Quan 12, TPHCM, Vietnam</p>
                        <p className='text-gray-600'>Tel: 01234 567 890 <br /> Email: hoaibaovo.300804@gmail.com</p>
                    </div>

                    {/* Careers Info */}
                    <div className='bg-white shadow-lg rounded-lg p-6'>
                        <p className='font-semibold text-xl text-gray-800'>Careers at Forever</p>
                        <p className='text-gray-600'>Learn more about our teams and job openings.</p>
                        <button className='mt-4 border border-black px-8 py-3 text-sm rounded-md hover:bg-black hover:text-white transition-all duration-300'>
                            Explore Jobs
                        </button>
                    </div>
                </div>
            </div>

            {/* Newsletter Section */}
            <div className='my-16'>
                <NewsletterBox />
            </div>
        </div>
    )
}

export default Contact
