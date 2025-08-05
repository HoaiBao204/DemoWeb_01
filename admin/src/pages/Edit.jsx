import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { backendUrl } from '../App'
import { toast } from 'react-toastify'
import { useParams, useNavigate } from 'react-router-dom'
import { assets } from '../assets/assets'

const Edit = ({ token }) => {
    const { id } = useParams()
    const navigate = useNavigate()
    const [loading, setLoading] = useState(true)

    // State for images
    const [image1, setImage1] = useState(null);
    const [image2, setImage2] = useState(null);
    const [image3, setImage3] = useState(null);
    const [image4, setImage4] = useState(null);

    // State for existing images
    const [existingImages, setExistingImages] = useState([]);

    // State for other fields
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [price, setPrice] = useState('');
    const [category, setCategory] = useState('Men');
    const [subcategory, setSubcategory] = useState('Topwear');
    const [bestseller, setBestseller] = useState(false);
    const [sizes, setSizes] = useState([]);

    // Fetch product details
    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const response = await axios.post(backendUrl + '/api/product/single', {
                    productId: id
                })
                if (response.data.success) {
                    const product = response.data.product;
                    setName(product.name);
                    setDescription(product.description);
                    setPrice(product.price);
                    setCategory(product.category);
                    setSubcategory(product.subCategory);
                    setBestseller(product.bestseller);
                    setSizes(product.sizes);
                    setExistingImages(product.image);
                    setLoading(false)
                } else {
                    toast.error(response.data.message)
                }
            } catch (error) {
                console.log(error)
                toast.error(error.message)
            }
        }
        fetchProduct()
    }, [id])

    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            const formData = new FormData();
            formData.append("_id", id);
            formData.append("name", name);
            formData.append("description", description);
            formData.append("price", price);
            formData.append("category", category);
            formData.append("subCategory", subcategory);
            formData.append("bestseller", bestseller);
            formData.append("sizes", JSON.stringify(sizes));
            formData.append("existingImages", JSON.stringify(existingImages));

            if (image1) formData.append("image1", image1);
            if (image2) formData.append("image2", image2);
            if (image3) formData.append("image3", image3);
            if (image4) formData.append("image4", image4);

            const response = await axios.post(
                backendUrl + '/api/product/update',
                formData,
                { headers: { token } }
            )
            if (response.data.success) {
                toast.success(response.data.message)
                navigate('/list')
            } else {
                toast.error(response.data.message)
            }
        } catch (error) {
            console.log(error)
            toast.error(error.message)
        }
    }

    if (loading) {
        return <div>Loading...</div>
    }

    return (
        <form onSubmit={handleSubmit} className='flex flex-col w-full items-start gap-3'>
            <div>
                <p className='mb-2'>Upload Image</p>
                <div className='flex gap-2'>
                    <label htmlFor="image1">
                        <img
                            className='w-20'
                            src={!image1 ? (existingImages[0] || assets.upload_area) : URL.createObjectURL(image1)}
                            alt=""
                        />
                        <input
                            onChange={(e) => setImage1(e.target.files[0])}
                            type="file"
                            id="image1"
                            hidden
                        />
                    </label>

                    <label htmlFor="image2">
                        <img
                            className='w-20'
                            src={!image2 ? (existingImages[1] || assets.upload_area) : URL.createObjectURL(image2)}
                            alt=""
                        />
                        <input
                            onChange={(e) => setImage2(e.target.files[0])}
                            type="file"
                            id="image2"
                            hidden
                        />
                    </label>

                    <label htmlFor="image3">
                        <img
                            className='w-20'
                            src={!image3 ? (existingImages[2] || assets.upload_area) : URL.createObjectURL(image3)}
                            alt=""
                        />
                        <input
                            onChange={(e) => setImage3(e.target.files[0])}
                            type="file"
                            id="image3"
                            hidden
                        />
                    </label>

                    <label htmlFor="image4">
                        <img
                            className='w-20'
                            src={!image4 ? (existingImages[3] || assets.upload_area) : URL.createObjectURL(image4)}
                            alt=""
                        />
                        <input
                            onChange={(e) => setImage4(e.target.files[0])}
                            type="file"
                            id="image4"
                            hidden
                        />
                    </label>
                </div>
            </div>

            <div className='w-full'>
                <p className='mb-2'>Product Name</p>
                <input
                    onChange={(e) => setName(e.target.value)}
                    value={name}
                    className='w-full max-w-[500px] px-3 py-2'
                    type="text"
                    placeholder='Type here'
                    required
                />
            </div>

            <div className='w-full'>
                <p className='mb-2'>Product Description</p>
                <textarea
                    onChange={(e) => setDescription(e.target.value)}
                    value={description}
                    className='w-full max-w-[500px] px-3 py-2'
                    placeholder='Write content here'
                    required
                />
            </div>

            <div className='flex flex-col sm:flex-row gap-2 w-full sm:gap-8'>
                <div>
                    <p className='mb-2'>Product Category</p>
                    <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className='w-full px-3 py-2'
                    >
                        <option value="Men">Men</option>
                        <option value="Women">Women</option>
                        <option value="Kids">Kids</option>
                    </select>
                </div>

                <div>
                    <p className='mb-2'>Sub Category</p>
                    <select
                        value={subcategory}
                        onChange={(e) => setSubcategory(e.target.value)}
                        className='w-full px-3 py-2'
                    >
                        <option value="Topwear">Topwear</option>
                        <option value="Bottomwear">Bottomwear</option>
                        <option value="Winterwear">Winterwear</option>
                    </select>
                </div>

                <div>
                    <p className='mb-2'>Product Price</p>
                    <input
                        onChange={(e) => setPrice(e.target.value)}
                        value={price}
                        className='w-full px-3 py-2 sm:w-[120px]'
                        type="number"
                    />
                </div>
            </div>

            <div>
                <p className='mb-2'>Product Sizes</p>
                <div className='flex gap-3'>
                    {["S", "M", "L", "XL", "XXL"].map((size) => (
                        <div
                            key={size}
                            onClick={() =>
                                setSizes((prev) =>
                                    prev.includes(size) ? prev.filter((item) => item !== size) : [...prev, size]
                                )
                            }
                        >
                            <p className={`${sizes.includes(size) ? "bg-pink-100" : "bg-slate-200"} px-3 py-1 cursor-pointer`}>{size}</p>
                        </div>
                    ))}
                </div>
            </div>

            <div className='flex gap-2 mt-2'>
                <input
                    onChange={() => setBestseller(prev => !prev)}
                    checked={bestseller}
                    type="checkbox"
                    id='bestseller'
                />
                <label className='cursor-pointer' htmlFor="bestseller">Add to bestseller</label>
            </div>

            <button type="submit" className='w-28 py-3 mt-4 bg-black text-white'>UPDATE</button>
        </form>
    )
}

export default Edit