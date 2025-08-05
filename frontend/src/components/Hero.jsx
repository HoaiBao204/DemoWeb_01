import React from 'react';
import { assets } from '../assets/assets';
import { Link } from 'react-router-dom';

const Hero = () => {
    return (
        <div className="flex flex-col sm:flex-row overflow-hidden shadow-md rounded-2xl border border-gray-200 bg-white">
            {/* Hero Left Side */}
            <div className="w-full sm:w-1/2 flex flex-col justify-center px-6 sm:px-12 py-14 sm:py-20 bg-gradient-to-r from-[#fdfdfd] via-[#f9f9f9] to-[#f1f1f1]">
                <div className="space-y-5 text-[#222]">
                    {/* Tagline */}
                    <div className="flex items-center gap-3">
                        <span className="w-12 md:w-16 h-[3px] bg-[#555] rounded-full"></span>
                        <span className="font-semibold text-sm md:text-base uppercase tracking-wide text-[#666]">
                            Our Bestsellers
                        </span>
                    </div>

                    {/* Heading */}
                    <h1 className="prata-regular text-4xl sm:text-5xl lg:text-6xl leading-tight text-[#111] transition-transform hover:scale-[1.02] duration-300 hover:text-[#333]">
                        Latest Arrivals
                    </h1>

                    {/* Shop Now Button with Link */}
                    <div className="mt-6">
                        <Link to="/collection">
                            <button className="group inline-flex items-center gap-3 px-6 py-3 text-sm md:text-base font-semibold border border-[#333] text-[#333] hover:text-white hover:bg-[#333] rounded-full transition-all duration-300">
                                Shop Now
                                <span className="w-5 h-[2px] bg-[#333] group-hover:bg-white transition-all duration-300"></span>
                            </button>
                        </Link>
                    </div>
                </div>
            </div>

            {/* Hero Right Side */}
            <div className="w-full sm:w-1/2 relative">
                <img
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                    src={assets.hero_img}
                    alt="Hero Image"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent z-10"></div>
            </div>
        </div>
    );
};

export default Hero;
