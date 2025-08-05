import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import NewsletterBox from '../components/NewsletterBox'

const About = () => {
    return (
        <div>
            {/* Section Title */}
            <div className='text-3xl font-semibold text-center pt-10 pb-6 text-gray-800'>
                <Title text1={'ABOUT'} text2={'US'} />
            </div>

            {/* About Us Content */}
            <div className='my-12 flex flex-col md:flex-row gap-12'>
                <img className='w-full md:max-w-[450px] rounded-lg shadow-lg' src={assets.about_img} alt="About Us" />
                <div className='flex flex-col justify-center gap-6 md:w-2/4 text-gray-700'>
                    <p className='text-lg leading-relaxed'>
                        Forever was born out of a passion for innovation and a desire to revolutionize the way people shop online. Our journey began with a simple idea: to provide a platform where customers can easily discover, explore, and purchase a wide range of products from the comfort of their homes.
                    </p>
                    <p className='text-lg leading-relaxed'>
                        Since our inception, we've worked tirelessly to curate a diverse selection of high-quality products that cater to every taste and preference. From fashion and beauty to electronics and home essentials, we offer an extensive collection sourced from trusted brands and suppliers.
                    </p>
                    <b className='text-xl text-gray-800'>Our Mission</b>
                    <p className='text-lg leading-relaxed'>
                        Our mission at Forever is to empower customers with choice, convenience, and confidence. We're dedicated to providing a seamless shopping experience that exceeds expectations, from browsing and ordering to delivery and beyond.
                    </p>
                </div>
            </div>

            {/* Why Choose Us Section */}
            <div className='text-2xl font-semibold text-center py-6'>
                <Title text1={'WHY'} text2={'CHOOSE US'} />
            </div>

            <div className='flex flex-col md:flex-row gap-8 mb-20'>
                {/* Quality Assurance */}
                <div className='border border-gray-300 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 px-8 py-10 flex flex-col gap-6'>
                    <b className='text-lg text-gray-800'>Quality Assurance:</b>
                    <p className='text-gray-600'>
                        We meticulously select and vet each product to ensure it meets our stringent quality standards.
                    </p>
                </div>

                {/* Convenience */}
                <div className='border border-gray-300 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 px-8 py-10 flex flex-col gap-6'>
                    <b className='text-lg text-gray-800'>Convenience:</b>
                    <p className='text-gray-600'>
                        With our user-friendly interface and hassle-free ordering process, shopping has never been easier.
                    </p>
                </div>

                {/* Exceptional Customer Service */}
                <div className='border border-gray-300 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 px-8 py-10 flex flex-col gap-6'>
                    <b className='text-lg text-gray-800'>Exceptional Customer Service:</b>
                    <p className='text-gray-600'>
                        Our team of dedicated professionals is here to assist you every step of the way, ensuring your satisfaction is our top priority.
                    </p>
                </div>
            </div>

            {/* Newsletter Subscription */}
            <div className='my-12'>
                <NewsletterBox />
            </div>
        </div>
    )
}

export default About
