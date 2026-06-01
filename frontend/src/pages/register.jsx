// src/pages/Register.jsx
import React, { useState } from 'react';
import axios from 'axios';

export default function Register() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            // Direct axios POST request to your backend registration endpoint
            const response = await axios.post("http://localhost:5000/api/auth/register", {
                username,
                password
            });

            setUsername('');
            setPassword('');
            alert("Account registered successfully!");
            console.log(response.data);

            // Redirect smoothly straight to your login template path
            window.location.href = "/login";
        } 
        catch (err) {
            console.error(err); 
            setError(err.response?.data?.error || err.response?.data?.message || "Registration failed");
        } 
        finally {
            setLoading(false);
        }
    };

    return (
        <div className='bg-black min-h-screen flex flex-col items-center justify-center text-white font-sans'>
            <form onSubmit={handleSubmit} method="post" className='bg-gray-800 w-80 p-6 flex flex-col gap-4 text-center rounded shadow-lg'>
                <h1 className='text-white/95 font-bold uppercase text-2xl tracking-wide'>Create Account</h1>
                <p className='text-gray-400 text-sm'>Join our procurement manager platform</p>
                
                {error && (
                    <div className='bg-red-600/20 p-2 rounded text-red-400 border border-red-600/30 text-sm'>
                        {error}
                    </div>
                )}
                
                <input 
                    type="text"
                    value={username}
                    placeholder='Create a username'
                    onChange={(e) => setUsername(e.target.value)}
                    className='mt-2 bg-gray-950 text-white p-3 rounded border border-gray-700 outline-none focus:border-blue-500'
                    required
                />
                
                <input 
                    type="password"
                    value={password}
                    placeholder='Create a strong password'
                    onChange={(e) => setPassword(e.target.value)}
                    className='bg-gray-950 text-white p-3 rounded border border-gray-700 outline-none focus:border-blue-500'
                    required
                />
                
                <button 
                    type='submit' 
                    disabled={loading} 
                    className='bg-emerald-600 hover:bg-emerald-500 disabled:bg-gray-600 text-white font-semibold p-3 mt-2 rounded transition-colors cursor-pointer w-full'
                >
                    {loading ? "Registering..." : "Register"}
                </button>

                <p className='text-xs text-gray-400 mt-2'>
                    Already have an account?{' '}
                    <a href="/login" className='text-blue-400 hover:underline'>Login here</a>
                </p>
            </form>
        </div>
    );
}