import React, { useEffect, useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';
import { assets } from '../assets/assets';
import Title from '../components/Title';
import ProductItem from '../components/ProductItem';

const Collection = () => {
    const { products, search, showSearch } = useContext(ShopContext);
    const [showFilter, setShowFilter] = useState(false);
    const [filterProducts, setFilterProducts] = useState([]);
    const [category, setCategory] = useState([]);
    const [subCategory, setSubCategory] = useState([]);
    const [sortType, setSortType] = useState('relavent');
    const navigate = useNavigate();

    // Toggle main category filter
    const toggleCategory = (e) => {
        if (category.includes(e.target.value)) {
            setCategory(prev => prev.filter(item => item !== e.target.value));
        } else {
            setCategory(prev => [...prev, e.target.value]);
        }
    };

    // Toggle subcategory filter
    const toggleSubCategory = (e) => {
        if (subCategory.includes(e.target.value)) {
            setSubCategory(prev => prev.filter(item => item !== e.target.value));
        } else {
            setSubCategory(prev => [...prev, e.target.value]);
        }
    };

    // Apply filters
    const applyFilter = () => {
        let productsCopy = products.slice();
        if (showSearch && search) {
            productsCopy = productsCopy.filter(item => item.name.toLowerCase().includes(search.toLowerCase()));
        }
        if (category.length > 0) {
            productsCopy = productsCopy.filter(item => category.includes(item.category));
        }
        if (subCategory.length > 0) {
            productsCopy = productsCopy.filter(item => subCategory.includes(item.subCategory));
        }
        setFilterProducts(productsCopy);
    };

    // Sort products
    const sortProduct = () => {
        let fpCopy = filterProducts.slice();
        switch (sortType) {
            case 'low-high':
                setFilterProducts(fpCopy.sort((a, b) => (a.price - b.price)));
                break;
            case 'high-low':
                setFilterProducts(fpCopy.sort((a, b) => (b.price - a.price)));
                break;
            default:
                applyFilter();
                break;
        }
    };

    useEffect(() => {
        setFilterProducts(products);
    }, [products]);

    useEffect(() => {
        applyFilter();
    }, [category, subCategory, search, showSearch, products]);

    useEffect(() => {
        sortProduct();
    }, [sortType]);

    return (
        <div className='flex flex-col sm:flex-row gap-6 sm:gap-10 pt-10 border-t'>
            {/* Filter options */}
            <div className='min-w-60'>
                <p onClick={() => setShowFilter(!showFilter)} className='my-4 text-xl font-semibold flex items-center cursor-pointer gap-2 transition-all duration-300 hover:text-indigo-600'>
                    FILTERS
                    <img className={`h-3 sm:hidden transition-transform duration-300 ${showFilter ? 'rotate-90' : ''}`} src={assets.dropdown_icon} alt="dropdown icon" />
                </p>
                {/* Main category filter */}
                <div className={`border border-gray-300 rounded-lg p-5 mt-6 transition-all duration-300 ${showFilter ? '' : 'hidden'} sm:block bg-gray-50 shadow-lg`}>
                    <p className='mb-3 text-sm font-medium text-gray-800'>CATEGORIES</p>
                    <div className='flex flex-col gap-3 text-sm font-light text-gray-700'>
                        <label className='flex items-center gap-2 cursor-pointer hover:text-blue-500 transition-all'>
                            <input className='w-4 h-4 transition-all duration-300' type="checkbox" value={'Men'} onChange={toggleCategory} />
                            Men
                        </label>
                        <label className='flex items-center gap-2 cursor-pointer hover:text-blue-500 transition-all'>
                            <input className='w-4 h-4 transition-all duration-300' type="checkbox" value={'Women'} onChange={toggleCategory} />
                            Women
                        </label>
                        <label className='flex items-center gap-2 cursor-pointer hover:text-blue-500 transition-all'>
                            <input className='w-4 h-4 transition-all duration-300' type="checkbox" value={'Kids'} onChange={toggleCategory} />
                            Kids
                        </label>
                    </div>
                </div>
                {/* Subcategory filter */}
                <div className={`border border-gray-300 rounded-lg p-5 my-5 transition-all duration-300 ${showFilter ? '' : 'hidden'} sm:block bg-gray-50 shadow-lg`}>
                    <p className='mb-3 text-sm font-medium text-gray-800'>TYPE</p>
                    <div className='flex flex-col gap-3 text-sm font-light text-gray-700'>
                        <label className='flex items-center gap-2 cursor-pointer hover:text-blue-500 transition-all'>
                            <input className='w-4 h-4 transition-all duration-300' type="checkbox" value={'Topwear'} onChange={toggleSubCategory} />
                            Topwear
                        </label>
                        <label className='flex items-center gap-2 cursor-pointer hover:text-blue-500 transition-all'>
                            <input className='w-4 h-4 transition-all duration-300' type="checkbox" value={'Bottomwear'} onChange={toggleSubCategory} />
                            Bottomwear
                        </label>
                        <label className='flex items-center gap-2 cursor-pointer hover:text-blue-500 transition-all'>
                            <input className='w-4 h-4 transition-all duration-300' type="checkbox" value={'Winterwear'} onChange={toggleSubCategory} />
                            Winterwear
                        </label>
                    </div>
                </div>
            </div>

            {/* Title and Products */}
            <div className='flex-1'>
                <div className='flex justify-between text-base sm:text-2xl mb-4'>
                    <Title text1={'ALL'} text2={'COLLECTION'} />
                    {/* Price sort */}
                    <select onChange={(e) => setSortType(e.target.value)} className='border-2 border-gray-300 text-sm px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all duration-300'>
                        <option value="relavent">Sort by: Relavent</option>
                        <option value="low-high">Sort by: Low to High</option>
                        <option value="high-low">Sort by: High to Low</option>
                    </select>
                </div>
                {/* All products */}
                <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 gap-y-6'>
                    {
                        filterProducts.map((item, index) => (
                            <div key={index} onClick={() => navigate(`/product/${item._id}`)} className="cursor-pointer transition-transform transform hover:scale-105">
                                <ProductItem name={item.name} item={item._id} price={item.price} image={item.image} />
                            </div>
                        ))
                    }
                </div>
            </div>
        </div>
    );
};

export default Collection;
