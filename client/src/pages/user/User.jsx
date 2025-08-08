import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import axios from 'axios';

const User = () => {
    const { email } = useParams();
    const [userData, setUserData] = useState(null);
    const [userNotes, setUserNotes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const API_URL = import.meta.env.VITE_API_URL;
    console.log(email);

    useEffect(() => {
        const fetchUserAndNotes = async () => {
            setLoading(true);
            try {
                // Step 1: Search user by username
                // const searchRes = await axios.get(`${API_URL}/auth/search?query=${username}`);
                // const matchedUser = searchRes.data.find(u => u.username === username);

                // if (!matchedUser) {
                //     setError("User not found");
                //     setLoading(false);
                //     return;
                // }



                // Step 2: Fetch user data by email
                const userRes = await axios.get(`${API_URL}/auth/user/${email}`);
                const notesRes = await axios.get(`${API_URL}/notes/user/${email}`);

                setUserData(userRes.data);
                setUserNotes(notesRes.data);
                console.log("User data:", userRes.data);
                console.log("User notes:", notesRes.data);
                setError(null);
            } catch (err) {
                console.error(err);
                setError("Failed to fetch user or notes.");
            } finally {
                setLoading(false);
            }
        };

        fetchUserAndNotes();
    }, [email]);

    if (loading) return <div className="p-10">Loading user data...</div>;
    if (error) return <div className="p-10 text-red-500">{error}</div>;

    return (
        <div className="flex flex-col  gap-8 p-12 font-generalRegular bg-light text-dark">
            {/* User Info */}
            <div className="flex justify-between items-center" >
                <div className=''>
                    <h1 className="text-6xl font-generalMedium">
                        <span className="font-generalSemiBold">@{userData.username}</span>'s Profile
                    </h1>
                    <p className="font-generalRegular mt-2 text-lg">{userData.email || 'No email provided.'}</p>
                </div>
                <div className='h-full '>
                    <Link className='bg-dark text-white h-18 w-40 p-8 px-12 text-xl' to={`message`}>Message</Link>
                </div>
            </div>

            {/* Notes Section */}
            <div>
                <h2 className="text-4xl underline  mb-4"><span className="font-generalMedium">{userData?.username.charAt(0).toUpperCase() + userData?.username.slice(1)}</span>'s Notes</h2>

                {userNotes.length > 0 ? (
                    <div className="flex flex-wrap gap-4 py-6 pr-6">
                        {userNotes.map(note => (
                            <div
                                key={note._id}
                                className="border border-gray-300 bg-dark text-light p-6  min-w-80 max-w-96 min-h-60"
                            >
                                <h3 className="text-2xl font-generalMedium mb-2">{note.title}</h3>
                                <p className="text-lg">
                                    {note.content.length > 100
                                        ? note.content.substring(0, 100) + '...'
                                        : note.content}
                                </p>
                            </div>
                        ))}
                    </div>
                ) : (
                    <p className="text-gray-500">No notes found.</p>
                )}
            </div>
        </div>
    );
};

export default User;
