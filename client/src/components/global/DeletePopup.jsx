import React from 'react';

const DeletePopup = ({ note, onCancel, onConfirm }) => {
    return (
        <div className='bg-dark p-6 font-generalRegular text-white shadow-lg w-1/3'>
            <h2 className="text-xl mb-4">Confirm Deletion</h2>
            <p>Are you sure you want to delete <b>{note.title}</b>?</p>
            <div className="flex justify-between mt-4">
                <button className='w-28 h-12 bg-light text-dark cursor-pointer ' onClick={onCancel}>Cancel</button>
                <button className='w-28 h-12 bg-red-500 text-white cursor-pointer ' onClick={onConfirm}>Delete</button>
            </div>
        </div>
    );
};

export default DeletePopup;
