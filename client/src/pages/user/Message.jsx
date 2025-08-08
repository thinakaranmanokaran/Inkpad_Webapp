import axios from 'axios';
import React, { useEffect, useRef, useState } from 'react';
import { useParams } from 'react-router-dom';
import { BiSolidSend } from "react-icons/bi";
import { useAuth } from "./../../context/authContext";
import { io } from 'socket.io-client';
import { BsThreeDotsVertical } from "react-icons/bs";

const Message = () => {
    const { email } = useParams();
    const { user } = useAuth();

    const [userData, setUserData] = useState(null);
    const [messages, setMessages] = useState([]);
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [showMenu, setShowMenu] = useState(false);
    const [showClearMenu, setShowClearMenu] = useState(false);

    const [isTyping, setIsTyping] = useState(false);
    const [otherTyping, setOtherTyping] = useState(false);
    let typingTimeout = useRef(null);


    const API_URL = import.meta.env.VITE_API_URL;
    const REST_URL = import.meta.env.VITE_REST_URL;
    const socketRef = useRef(null);
    const messageEndRef = useRef(null);

    // Scroll to latest message
    const scrollToBottom = () => {
        messageEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    // Connect socket once (only if not connected)
    // Connect once
    useEffect(() => {
        if (!user?.userId) return;
        const socket = io(REST_URL, { transports: ['websocket'] });
        socket.emit("join", user.userId);
        socketRef.current = socket;

        socket.on("receiveMessage", (msg) => {
            if (
                (msg.sender === user.userId && msg.receiver === userData?._id) ||
                (msg.receiver === user.userId && msg.sender === userData?._id)
            ) {
                setMessages(prev => [...prev, msg]);
                scrollToBottom();
            }
        });

        socket.on("typing", ({ sender }) => {
            if (sender === userData?._id) setOtherTyping(true);
        });

        socket.on("stopTyping", ({ sender }) => {
            if (sender === userData?._id) setOtherTyping(false);
        });


        return () => socket.disconnect();
    }, [user?.userId]); // only depends on userId


    // Fetch target user
    useEffect(() => {
        const fetchUser = async () => {
            setLoading(true);
            try {
                const res = await axios.get(`${API_URL}/auth/user/${email}`);
                setUserData(res.data);
                setError(null);
            } catch (err) {
                console.error(err);
                setError("Failed to fetch user.");
            } finally {
                setLoading(false);
            }
        };

        if (email) fetchUser();
    }, [email]);

    // Fetch messages once both users are loaded
    // ✅ Define at top level
    const fetchMessages = async () => {
        if (!user?.userId || !userData?._id) return;
        try {
            const res = await axios.get(`${API_URL}/messages/${user.userId}/${userData._id}`, {
                headers: {
                    Authorization: `Bearer ${user.token}`,
                }
            });
            setMessages(res.data);
            scrollToBottom();
        } catch (err) {
            console.error("Failed to fetch messages", err);
        }
    };

    useEffect(() => {
        if (user?.userId && userData?._id) {
            fetchMessages();
        }
    }, [user?.userId, userData?._id]);


    // Send message
    const handleSendMessage = () => {
        if (!message.trim()) return;

        const newMessage = {
            sender: user.userId,
            receiver: userData._id,
            content: message,
            createdAt: new Date().toISOString()
        };

        // Show instantly
        setMessages(prev => [...prev, newMessage]);
        scrollToBottom();

        // Send to server via socket (server will save to DB)
        socketRef.current?.emit("sendMessage", newMessage);
        setMessage('');
    };

    // Socket listener
    useEffect(() => {
        if (!socketRef.current) return;

        socketRef.current.on("receiveMessage", (msg) => {
            setMessages(prev => {
                const alreadyExists = prev.some(m =>
                    m.sender === msg.sender &&
                    m.receiver === msg.receiver &&
                    m.content === msg.content &&
                    Math.abs(new Date(m.createdAt) - new Date(msg.createdAt)) < 1000
                );
                return alreadyExists ? prev : [...prev, msg];
            });
            scrollToBottom();
        });

        return () => {
            socketRef.current.off("receiveMessage");
        };
    }, []);

    function handleMenuToggle() {
        setShowMenu(prev => !prev);
    }

    function handleClearMenu() {
        setShowClearMenu(prev => !prev);
    }



    if (loading) return <div className="p-10">Loading user data...</div>;
    if (error) return <div className="p-10 text-red-500">{error}</div>;

    return (
        <div className='flex justify-center h-full'>
            <div className='flex flex-col w-2/6 mt-10 font-generalRegular justify-between text-dark border-1 h-[85vh] '>
                <div className='flex items-center justify-between p-6 border-b-1'>
                    <div className='flex items-center space-x-4'>
                        <h1 className='text-4xl font-generalSemiBold '>{userData?.username}</h1>
                        {otherTyping && (
                            <span className='bg-dark text-white px-3 py-1 rounded-full'>typing...</span>
                        )}
                    </div>
                    <button className="border-1 text-2xl w-10 h-10 flex justify-center items-center hover:rounded-full transition-all cursor-pointer " onClick={handleMenuToggle}>
                        <BsThreeDotsVertical />
                    </button>
                </div>
                <div className='h-full overflow-hidden relative   '>
                    {showMenu && (<div className="absolute top-1 right-4 bg-light min-w-40 h-fit z-20 border-1 p-1  ">
                        <button className='h-12 w-full text-xl hover:bg-dark hover:text-light cursor-pointer ' onClick={handleClearMenu}>clear</button>
                    </div>)}
                    {showClearMenu && (<div className="absolute top-1/2 -translate-x-1/2 left-1/2 bg-light min-w-80 h-40 z-10 flex flex-col justify-center items-center space-y-4 -translate-y-1/2 border-1 px-6">
                        <p>need to Clear the both history?</p>
                        <div className="flex justify-center items-center space-x-4">
                            <button className='h-12 w-full text-lg hover:bg-dark hover:text-light cursor-pointer min-w-44'>Yes, clear both</button>
                            <button className='h-12 w-full text-lg hover:bg-dark hover:text-light cursor-pointer min-w-44'>No, only Mine</button>
                        </div>
                    </div>)}
                    <div className='bg-[#FFDCDC] h-full px-4 overflow-y-auto py-6'>
                        {messages.length === 0 ? (
                            <p className='text-lg mt-4'>No messages yet.</p>
                        ) : (
                            messages.map((msg, index) => (
                                <div
                                    key={index}
                                    className={`flex ${msg.sender === user.userId ? 'items-end justify-end' : 'justify-start w-fit'} mt-3 relative`}
                                >
                                    <div className={`${msg.sender === user.userId ? 'bg-transparent border-1' : 'bg-dark text-light'} w-fit px-6 py-3 rounded-full max-w-80 min-w-40`}>
                                        {msg.content}
                                    </div>
                                    <span className={`absolute text-xs px-2 py-1 rounded-full -bottom-1 right-1 ${msg.sender === user.userId ? 'bg-dark text-light' : 'bg-light text-dark'}`}>
                                        {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                    </span>
                                </div>
                            ))
                        )}
                        <div ref={messageEndRef} />
                    </div>
                </div>

                <div className='flex p-6 space-x-2 border-t-1'>
                    <input
                        type="text"
                        value={message}
                        onChange={(e) => {
                            setMessage(e.target.value);

                            if (userData?._id) {
                                if (!isTyping) {
                                    setIsTyping(true);
                                    socketRef.current.emit("typing", {
                                        sender: user.userId,
                                        receiver: userData._id
                                    });
                                }

                                clearTimeout(typingTimeout.current);
                                typingTimeout.current = setTimeout(() => {
                                    setIsTyping(false);
                                    socketRef.current.emit("stopTyping", {
                                        sender: user.userId,
                                        receiver: userData._id
                                    });
                                }, 1000);
                            }
                        }}
                        className='border-1 w-full h-16 rounded-full focus:outline-none text-2xl px-6'
                        placeholder='Type a message...'
                        onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                    />
                    <button
                        onClick={handleSendMessage}
                        className='bg-dark cursor-pointer group text-light min-h-16 min-w-16 rounded-full flex justify-center items-center'
                    >
                        <BiSolidSend className='text-2xl group-hover:-rotate-45 transition-all duration-300' />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Message;
