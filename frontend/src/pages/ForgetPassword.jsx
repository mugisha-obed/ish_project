// src/pages/ForgotPassword.jsx
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function ForgotPassword() {
    const [username, setUsername] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [successMessage, setSuccessMessage] = useState('');
    const navigate = useNavigate();

    const handleRecoverySubmit = async (e) => {
        e.preventDefault();
        setError("");
        setSuccessMessage("");
        setLoading(true);

        try {
            // ✅ FIXED: Added '/api/auth' prefix to match your server middleware configuration
            const response = await axios.post("http://localhost:5000/api/auth/recover-password", {
                username,
                newPassword
            });

            setSuccessMessage(response.data.message || "Password updated successfully!");
            setUsername('');
            setNewPassword('');
            
            // Redirect smoothly back to your /login path layout after success window
            setTimeout(() => {
                navigate('/login');
            }, 2000);
        } catch (err) {
            console.error("Recovery Error Profile:", err);
            setError(err.response?.data?.error || "Account recovery request failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className='bg-black min-h-screen flex flex-col items-center justify-center text-white font-sans px-4 relative'>
            <form onSubmit={handleRecoverySubmit} className='bg-gray-800 w-full max-w-sm p-8 flex flex-col gap-4 text-center rounded-xl shadow-2xl border border-gray-700/50'>
                <h1 className='text-white font-black uppercase text-2xl tracking-wide'>Reset Password</h1>
                <p className='text-gray-400 text-sm -mt-2'>Provide account details to set new password</p>
                
                {error && (
                    <div className='bg-red-600/10 p-3 rounded-lg text-red-400 border border-red-600/20 text-xs font-medium text-center'>
                        {error}
                    </div>
                )}

                {successMessage && (
                    <div className='bg-emerald-600/20 p-3 rounded-lg text-emerald-400 border border-emerald-600/30 text-xs font-medium text-center'>
                        {successMessage}
                    </div>
                )}
                
                <div className='text-left flex flex-col gap-1.5'>
                    <label className='text-xs uppercase font-bold tracking-wider text-gray-400'>Confirm Username</label>
                    <input 
                        type="text"
                        value={username}
                        placeholder='Enter your user account name'
                        onChange={(e) => setUsername(e.target.value)}
                        className='bg-gray-950 text-white p-3 rounded-lg border border-gray-700 outline-none focus:border-blue-500 transition-colors text-sm w-full'
                        required
                    />
                </div>
                
                <div className='text-left flex flex-col gap-1.5'>
                    <label className='text-xs uppercase font-bold tracking-wider text-gray-400'>Choose New Password</label>
                    <input 
                        type="password"
                        value={newPassword}
                        placeholder='Enter new secure password'
                        onChange={(e) => setNewPassword(e.target.value)}
                        className='bg-gray-950 text-white p-3 rounded-lg border border-gray-700 outline-none focus:border-blue-500 transition-colors text-sm w-full'
                        required
                    />
                </div>
                
                <button 
                    type='submit' 
                    disabled={loading} 
                    className='bg-emerald-600 hover:bg-emerald-500 disabled:bg-gray-700 text-white font-bold py-3 mt-2 rounded-lg transition-colors cursor-pointer w-full text-sm'
                >
                    {loading ? "Processing..." : "OVERWRITE PASSWORD"}
                </button>

                <div className="text-sm mt-2">
                    <Link to="/login" className="text-gray-400 hover:text-white transition-colors text-xs">
                        &larr; Back to Login
                    </Link>
                </div>
            </form>
        </div>
    );
}