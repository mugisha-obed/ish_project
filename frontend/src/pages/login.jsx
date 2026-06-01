import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

export default function Login() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleLoginSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            // ✅ CORRECTED: Now accurately targeting your backend router mount point
            const response = await axios.post("http://localhost:5000/api/auth/login", {
                username,
                password
            });

            setUsername('');
            setPassword('');
            alert("Login successfully!");

            localStorage.setItem("token", response.data.token);
            localStorage.setItem("username", response.data.username);
            
            // Redirects to your primary workspace route
            window.location.href = "/";
        } 
        catch (err) {
            console.error("Login Error Profile:", err); 

            // Explicit error checking to guide you directly if things break
            if (err.response) {
                if (err.response.status === 404) {
                    setError("Backend Route Missing (404): The server cannot find '/api/auth/login'. Ensure your server.js matches your router prefix.");
                } else {
                    setError(err.response.data?.message || `Server Error (${err.response.status}): Failed to authenticate.`);
                }
            } else if (err.request) {
                setError("Network Connection Refused: Your backend server is turned off. Run 'node server.js' in your backend terminal window.");
            } else {
                setError(`Application Error: ${err.message}`);
            }
        } 
        finally {
            setLoading(false);
        }
    };

    return (
        <div className='bg-black min-h-screen flex flex-col items-center justify-center text-white font-sans px-4 relative'>
            <form onSubmit={handleLoginSubmit} className='bg-gray-800 w-full max-w-sm p-8 flex flex-col gap-4 text-center rounded-xl shadow-2xl border border-gray-700/50'>
                <h1 className='text-white font-black uppercase text-2xl tracking-wide'>Please, Login</h1>
                <p className='text-gray-400 text-sm -mt-2'>Welcome back to SupplyNet Ltd</p>
                
                {error && (
                    <div className='bg-red-600/10 p-3 rounded-lg text-red-400 border border-red-600/20 text-xs font-semibold text-center whitespace-pre-line leading-relaxed'>
                        {error}
                    </div>
                )}
                
                <div className='text-left flex flex-col gap-1.5'>
                    <label className='text-xs uppercase font-bold tracking-wider text-gray-400'>Username</label>
                    <input 
                        type="text"
                        value={username}
                        placeholder='Enter your account username'
                        onChange={(e) => setUsername(e.target.value)}
                        className='bg-gray-950 text-white p-3 rounded-lg border border-gray-700 outline-none focus:border-blue-500 transition-colors text-sm w-full'
                        required
                    />
                </div>
                
                <div className='text-left flex flex-col gap-1.5'>
                    <label className='text-xs uppercase font-bold tracking-wider text-gray-400'>Password</label>
                    <input 
                        type="password"
                        value={password}
                        placeholder='Enter your secure password'
                        onChange={(e) => setPassword(e.target.value)}
                        className='bg-gray-950 text-white p-3 rounded-lg border border-gray-700 outline-none focus:border-blue-500 transition-colors text-sm w-full'
                        required
                    />
                </div>
                
                <button 
                    type='submit' 
                    disabled={loading} 
                    className='bg-blue-600 hover:bg-blue-500 disabled:bg-gray-700 text-white font-bold py-3 mt-2 rounded-lg transition-colors cursor-pointer w-full text-sm'
                >
                    {loading ? "Logging in..." : "SIGN IN"}
                </button>

              <div className="text-sm mt-2 flex justify-center">
    <Link 
        to="/forgot-password" 
        className="text-blue-400 hover:text-blue-300 hover:underline text-xs transition-colors block py-1 font-medium"
    >
        Forgot Password?
    </Link>
</div>
            </form>
        </div>
    );
}