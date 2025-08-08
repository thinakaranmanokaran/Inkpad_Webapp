import React from 'react';
import { Route, Routes } from 'react-router-dom';
import { Home, Login, Message, Profile, Register, User } from '../pages';
import UserLayout from '../layouts/user';

const UserRoute = () => {
    return (
        <Routes>
            <Route element={<UserLayout />}>
                <Route path="/" element={<Home />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/:email" element={<User />} />
                <Route path="/:email/message" element={<Message />} />
            </Route>
            <Route path="/register" element={<Register />} />
            <Route path="/signin" element={<Login />} />
        </Routes>
    );
};

export default UserRoute;
