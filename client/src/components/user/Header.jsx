import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from "./../../context/authContext";
import axios from 'axios';
import NavButton from '../global/NavButton';

const Header = () => {
    const { user } = useAuth();
    const [openSearch, setOpenSearch] = useState(false);
    const [searchInput, setSearchInput] = useState('');
    const [suggestions, setSuggestions] = useState([]);
    const timeoutRef = useRef(null);

    const API_URL = import.meta.env.VITE_API_URL;

    const handleSearchToggle = () => {
        setOpenSearch(!openSearch);
        setSearchInput('');
        setSuggestions([]);
    };

    useEffect(() => {
        if (searchInput.trim() === '') {
            setSuggestions([]);
            return;
        }

        if (timeoutRef.current) clearTimeout(timeoutRef.current);

        timeoutRef.current = setTimeout(async () => {
            try {
                const res = await axios.get(`${API_URL}/auth/search?query=${searchInput}`);
                console.log("Search API response:", res.data);  // Check what comes back
                setSuggestions(Array.isArray(res.data) ? res.data : []);  // Ensure it's an array
            } catch (err) {
                console.error("Search failed", err);
                setSuggestions([]);  // Handle error case gracefully
            }
        }, 300);
    }, [searchInput]);


    return (
        <div className='border-b-[1px] border-dark min-h-18 max-h-20 w-full flex items-center justify-between pl-4 '>
            <Link className='font-generalSemiBold text-3xl' to="/">Inkpad</Link>
            {
                user ? (
                    <div className='relative flex items-center h-18 font-generalRegular text-xl tracking-wide'>
                        <div className="relative h-full">
                            <input
                                type="text"
                                className={`h-full focus:outline-none bg-dark ${openSearch ? "w-96 px-4 pl-8" : "w-0 px-0"} transition-all duration-500 text-light`}
                                placeholder='@search...'
                                value={searchInput}
                                onChange={(e) => setSearchInput(e.target.value)}
                            />
                            {Array.isArray(suggestions) && suggestions.length > 0 && openSearch && (
                                <ul className="absolute z-10 bg-dark text-light border mt-2 w-full rounded shadow-md">
                                    {suggestions.map(user => (
                                        <Link
                                            to={`/${user.email}`}
                                            key={user._id}
                                            onClick={() => {
                                                setSearchInput('');
                                                setSuggestions([]);
                                                setOpenSearch(false);
                                            }}
                                            className="block px-4 py-6 hover:bg-black cursor-pointer"
                                        >
                                            <li>
                                                @{user.username}
                                            </li>
                                        </Link>

                                    ))}
                                </ul>
                            )}
                        </div>
                        <NavButton as="button" onClick={handleSearchToggle}>
                            {openSearch ? "Close" : "Search"}
                        </NavButton>
                        <NavButton to="/profile">Profile</NavButton>
                    </div>
                ) : (
                    <div className='flex items-center h-18 font-generalRegular text-xl tracking-wide '>
                        <NavButton to="/register">Register</NavButton>
                        <NavButton to="/signin">Signin</NavButton>
                    </div>
                )
            }
        </div>
    );
};

export default Header;    