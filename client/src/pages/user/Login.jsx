import React, { useState } from 'react';
import { loginUser } from '../../services/authService';
import { Link, useNavigate } from 'react-router-dom';

const Login = () => {
    const navigate = useNavigate();
    const [form, setForm] = useState({ email: '', password: '' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        try {
            const data = await loginUser(form);
            localStorage.setItem('token', data.token);
            navigate('/profile'); // or home
        } catch (err) {
            setError(err.response?.data?.error || 'Login failed');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="h-screen flex flex-col justify-center items-center w-screen">
            <div className="p-4 w-1/3">
                <div className="flex justify-between items-center mb-2">
                    <h2 className="text-4xl  mb-4 font-generalBold ">Signin</h2>
                    <Link className="text-4xl  mb-4 font-generalBold opacity-30 hover:opacity-100 transition-color duration-300  " to="/register">Register</Link>
                </div>
                <form onSubmit={handleSubmit} className="space-y-4 flex flex-col items-end font-generalRegular">
                    <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        value={form.email}
                        onChange={handleChange}
                        required
                        className="w-full border px-6 py-4 focus:outline-none"
                    />
                    <input
                        type="password"
                        name="password"
                        placeholder="Password"
                        value={form.password}
                        onChange={handleChange}
                        required
                        className="w-full border px-6 py-4 focus:outline-none"
                    />
                    <button
                        type="submit"
                        disabled={loading}
                        className="bg-dark text-white px-6 py-4 w-1/2 cursor-pointer"
                    >
                        {loading ? 'Logging in...' : 'Login'}
                    </button>
                    {error && <p className="text-dark">{error}</p>}
                </form>
            </div>
        </div>
    );
};

export default Login;
