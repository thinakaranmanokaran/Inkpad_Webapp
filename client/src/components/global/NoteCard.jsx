import React from 'react'

const NoteCard = ({ title, content, onDelete, onUpdate, id }) => {
    return (
        <div className='bg-dark p-6 font-generalRegular text-white shadow-lg max-w-96 min-w-80 min-h-40 space-y-3' key={id}>  
            <h3 className='text-xl  font-generalSemiBold '>{title}</h3>
            <p>{content}</p>
            <div className='flex justify-end items-cente mt-2 space-x-2 '>
                <button className="w-20 h-10 text-dark bg-light cursor-pointer" onClick={onDelete}>delete</button>
                <button className="w-20 h-10 text-dark bg-light  cursor-pointer" onClick={onUpdate}>update</button>
            </div>
        </div>
    )
}

export default NoteCard