import React, { useContext, useState, useEffect } from 'react';
import { ShopContext } from '../context/ShopContext';
import axios from 'axios';
import { toast } from 'react-toastify';

const Login = () => {
    const [currentState, setCurrentState] = useState('Login');
    const [showPassword, setShowPassword] = useState(false);
    const { token, setToken, navigate, backendUrl } = useContext(ShopContext);

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const onSubmitHandle = async (event) => {
        event.preventDefault();
        try {
            if (currentState === 'Sign up') {
                const response = await axios.post(backendUrl + '/api/user/register', { name, email, password });
                if (response.data.success) {
                    setToken(response.data.token);
                    localStorage.setItem('token', response.data.token);
                } else {
                    toast.error(response.data.message);
                }
            } else {
                const response = await axios.post(backendUrl + '/api/user/login', { email, password });
                if (response.data.success) {
                    setToken(response.data.token);
                    localStorage.setItem('token', response.data.token);
                } else {
                    toast.error(response.data.message);
                }
            }
        } catch (error) {
            console.log(error);
            toast.error(error.message);
        }
    };

    useEffect(() => {
        if (token) {
            navigate('/');
        }
    }, [token]);

    return (
        <form onSubmit={onSubmitHandle} className='flex flex-col items-center w-[90%] sm:max-w-96 m-auto mt-14 gap-6 text-gray-800 bg-gradient-to-r from-pink-100 via-indigo-100 to-blue-200 p-8 rounded-xl shadow-xl'>
            <div className='inline-flex items-center gap-2 mb-4'>
                <p className='font-semibold text-3xl text-gray-800'>{currentState}</p>
                <hr className='border-none h-[1.5px] w-8 bg-gray-800' />
            </div>

            {currentState === 'Login' ? '' :
                <input
                    onChange={(e) => setName(e.target.value)}
                    value={name}
                    type="text"
                    className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-400 transition-all duration-300'
                    placeholder='Name'
                    required
                />
            }

            <input
                onChange={(e) => setEmail(e.target.value)}
                value={email}
                type="email"
                className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-400 transition-all duration-300'
                placeholder='Email'
                required
            />

            <div className='w-full relative'>
                <input
                    onChange={(e) => setPassword(e.target.value)}
                    value={password}
                    type={showPassword ? 'text' : 'password'}
                    className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-400 transition-all duration-300'
                    placeholder='Password'
                    required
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

            <div className='w-full flex justify-between text-sm mt-[-8px]'>
                <p className='cursor-pointer text-gray-700 hover:text-indigo-500'>Forgot your password?</p>
                {
                    currentState === 'Login'
                        ? <p onClick={() => setCurrentState('Sign up')} className='cursor-pointer text-gray-700 hover:text-indigo-500'>Create Account</p>
                        : <p onClick={() => setCurrentState('Login')} className='cursor-pointer text-gray-700 hover:text-indigo-500'>Login Here</p>
                }
            </div>
            <button className='bg-indigo-500 hover:bg-indigo-600 text-white font-semibold px-8 py-3 mt-6 rounded-full transition-all duration-300'>{currentState === 'Login' ? 'Sign In' : 'Sign Up'}</button>
        </form>
    );
};

export default Login;
