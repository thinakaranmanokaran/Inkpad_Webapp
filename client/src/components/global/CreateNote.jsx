import React, { useState } from 'react';

const CreateNote = ({ onClose, onSave }) => {
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');

    const handleSave = () => {
        if (!title.trim() || !content.trim()) return;
        onSave({ title, content });
    };

    return (
        <div className='bg-dark p-6 font-generalRegular text-white shadow-lg w-1/2 max-h-fit h-3/4 '>
            <h2 className="text-2xl mb-4">Create a New Note</h2>
            <input
                type="text"
                name="title"
                className='w-full mb-2 border-1 border-light p-4 focus:outline-none'
                placeholder="Title"
                value={title}
                onChange={e => setTitle(e.target.value)}
            />
            <textarea
                name="content"
                className='w-full h-4/7 border-1 border-light p-4 focus:outline-none'
                placeholder="Content"
                value={content}
                onChange={e => setContent(e.target.value)}
            />
            <div className="flex justify-between mt-2">
                <button className='w-32 h-14 text-lg bg-light text-dark cursor-pointer' onClick={onClose}>Close</button>
                <button className='w-32 h-14 text-lg bg-light text-dark cursor-pointer' onClick={handleSave}>Save</button>
            </div>
        </div>
    );
};

export default CreateNote;
