import React, { useContext } from 'react';
import { ShopContext } from '../context/ShopContext';
import { Link } from 'react-router-dom';

const ProductItem = ({ id, name, price, image }) => {
    const { currency } = useContext(ShopContext);

    return (
        <div className="group relative max-w-[384px] w-full mx-auto bg-white rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden">
            {/* Image */}
            <Link to={`/product/${id}`} className="block aspect-square overflow-hidden">
                <img
                    src={image[0]}
                    alt={name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 rounded-2xl"
                />
            </Link>

            {/* Product Info */}
            <div className="p-4">
                <Link to={`/product/${id}`}>
                    <h6 className="font-medium text-xl leading-8 text-black mb-2 group-hover:text-gray-700 transition-colors duration-300">
                        {name}
                    </h6>
                </Link>
                <h6 className="font-semibold text-xl leading-8 text-black">
                    {currency} {price}
                </h6>
            </div>

            {/* Cart Icon Button - only navigate, do not add to cart */}
            <Link to={`/product/${id}`} className="absolute top-3 right-3">
                <button
                    className="p-2 bg-black/80 hover:bg-black text-white rounded-full transition duration-300 shadow-md hover:shadow-lg"
                    title="View product details"
                >
                    <svg
                        className="stroke-white"
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        viewBox="0 0 26 26"
                        fill="none"
                    >
                        <path
                            d="M12.6892 21.125C12.6892 22.0225 11.9409 22.75 11.0177 22.75C10.0946 22.75 9.34632 22.0225 9.34632 21.125M19.3749 21.125C19.3749 22.0225 18.6266 22.75 17.7035 22.75C16.7804 22.75 16.032 22.0225 16.032 21.125M4.88917 6.5L6.4566 14.88C6.77298 16.5715 6.93117 17.4173 7.53301 17.917C8.13484 18.4167 8.99525 18.4167 10.7161 18.4167H18.0056C19.7266 18.4167 20.587 18.4167 21.1889 17.9169C21.7907 17.4172 21.9489 16.5714 22.2652 14.8798L22.8728 11.6298C23.3172 9.25332 23.5394 8.06508 22.8896 7.28254C22.2398 6.5 21.031 6.5 18.6133 6.5H4.88917ZM4.88917 6.5L4.33203 3.25"
                            strokeWidth="1.6"
                            strokeLinecap="round"
                        />
                    </svg>
                </button>
            </Link>
        </div>
    );
};

export default ProductItem;
