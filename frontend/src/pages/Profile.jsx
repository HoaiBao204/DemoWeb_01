import React, { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import { ShopContext } from '../context/ShopContext';
import { toast } from 'react-toastify';
import Title from '../components/Title'

const Profile = () => {
    const { token, backendUrl } = useContext(ShopContext);
    const [userData, setUserData] = useState({ name: '', email: '' });
    const [editMode, setEditMode] = useState(false);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);  // Thêm state để hiển thị mật khẩu

    useEffect(() => {
        const fetchUserData = async () => {
            try {
                const response = await axios.get(backendUrl + '/api/user/profile', {
                    headers: { token },
                });
                if (response.data.success) {
                    setUserData(response.data.user);
                    setName(response.data.user.name);
                    setEmail(response.data.user.email);
                } else {
                    toast.error(response.data.message);
                }
            } catch (error) {
                toast.error('Error fetching profile');
            }
        };
        fetchUserData();
    }, [token, backendUrl]);

    const handleUpdateProfile = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.put(
                backendUrl + '/api/user/profile',
                { name, email, password },
                { headers: { token } }
            );
            if (response.data.success) {
                toast.success('Profile updated successfully');
                setUserData({ name, email });
                setEditMode(false);
            } else {
                toast.error(response.data.message);
            }
        } catch (error) {
            toast.error('Error updating profile');
        }
    };

    return (
        <div className='w-full max-w-lg mx-auto mt-14'>
            <div className='text-center text-3xl pt-10 border-t'>
                <Title text1={'My'} text2={'Profile'} />
            </div>

            {editMode ? (
                <form onSubmit={handleUpdateProfile} className='flex flex-col gap-6 bg-gradient-to-r from-pink-100 via-indigo-100 to-blue-200 p-8 rounded-xl shadow-xl'>
                    <input
                        type='text'
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-400 transition-all duration-300'
                        placeholder='Name'
                        required
                    />
                    <input
                        type='email'
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-400 transition-all duration-300'
                        placeholder='Email'
                        required
                    />
                    <div className='w-full relative'>
                        <input
                            type={showPassword ? 'text' : 'password'}  // Thay đổi type của input dựa trên showPassword
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-400 transition-all duration-300'
                            placeholder='Password (Optional)'
                        />
                        <span
                            onClick={() => setShowPassword(!showPassword)}
                            className='absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer text-gray-500'
                        >
                            {showPassword ? (
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-5.523 0-10-4.477-10-10S6.477 1 12 1c5.523 0 10 4.477 10 10a10.05 10.05 0 01-.825 3.875M15 12a3 3 0 11-6 0 3 3 0 016 0zM2.458 12C3.732 7.943 7.497 5 12 5c.939 0 1.857.138 2.732.396" />
                                </svg>
                            ) : (
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 01-6 0 3 3 0 016 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.497 5 12 5c.939 0 1.857.138 2.732.396M18.364 18.364A9.985 9.985 0 0112 19c-5.523 0-10-4.477-10-10S6.477 1 12 1c2.4 0 4.6.822 6.364 2.364M22 22l-4.586-4.586" />
                                </svg>
                            )}
                        </span>
                    </div>

                    <button className='bg-indigo-500 hover:bg-indigo-600 text-white font-semibold px-8 py-3 mt-4 rounded-full transition-all duration-300'>
                        Update Profile
                    </button>
                </form>
            ) : (
                <div className='flex flex-col gap-6 bg-gradient-to-r from-pink-100 via-indigo-100 to-blue-200 p-8 rounded-xl shadow-xl'>
                    <p><strong>Name:</strong> {userData.name}</p>
                    <p><strong>Email:</strong> {userData.email}</p>
                    <button
                        onClick={() => setEditMode(true)}
                        className='bg-indigo-500 hover:bg-indigo-600 text-white font-semibold px-8 py-3 mt-4 rounded-full transition-all duration-300'
                    >
                        Edit Profile
                    </button>
                </div>
            )}
        </div>
    );
};

export default Profile;
