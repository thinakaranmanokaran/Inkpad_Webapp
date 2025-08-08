import React, { useState } from 'react';

const UpdateNote = ({ note, onClose, onSave }) => {
    const [title, setTitle] = useState(note.title);
    const [content, setContent] = useState(note.content);

    const handleUpdate = () => {
        if (!title.trim() || !content.trim()) return;
        onSave(note._id, { title, content });
    };

    return (
        <div className='bg-dark p-6 font-generalRegular text-white shadow-lg w-1/2 h-3/4'>
            <h2 className="text-2xl mb-4">Update Note</h2>
            <input
                type="text"
                className='w-full mb-2 border-1 border-light p-4 focus:outline-none'
                value={title}
                onChange={e => setTitle(e.target.value)}
            />
            <textarea
                className='w-full h-4/7 border-1 border-light p-4 focus:outline-none'
                value={content}
                onChange={e => setContent(e.target.value)}
            />
            <div className="flex justify-between mt-2">
                <button className='w-32 h-14 text-lg bg-light text-dark cursor-pointer ' onClick={onClose}>Close</button>
                <button className='w-32 h-14 text-lg bg-light text-dark cursor-pointer ' onClick={handleUpdate}>Update</button>
            </div>
        </div>
    );
};

export default UpdateNote;
