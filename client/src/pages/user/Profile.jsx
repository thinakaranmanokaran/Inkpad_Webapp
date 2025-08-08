import React, { useEffect, useState } from 'react'
import { useAuth } from '../../context/authContext'
import { DeletePopup, NoteCard, UpdateNote } from '../../components';
import axios from 'axios';

const Profile = () => {
    const [notes, setNotes] = useState([]);
    const [open, setOpen] = useState(false); // 'create', 'update', 'delete'
    const [selectedNote, setSelectedNote] = useState(null);

    const API_URL = import.meta.env.VITE_API_URL;
    const { user } = useAuth()

    const email = user?.email;
    const name = user?.username;
    // console.log("User email:", email);
    // console.log("User name:", name);

    useEffect(() => {
        fetchNotes();
    }, []);

    const fetchNotes = async () => {
        try {
            const res = await axios.get(`${API_URL}/notes/get/${email}`);
            setNotes(res.data);
            console.log("Fetched notes:", res.data);
        } catch (err) {
            console.error("Fetch failed", err);
        }
    };

    const handleCreate = async (newNote) => {
        try {
            const res = await axios.post(`${API_URL}/notes/create/${email}`, newNote);
            setNotes([...notes, res.data]);
            setOpen(false);
            alert("Note created successfully!");
        } catch (err) {
            alert(err)
            console.error("Create failed", err);
        }
    };

    const handleUpdate = async (id, updatedNote) => {
        try {
            const res = await axios.put(`${API_URL}/notes/put/${email}/${id}`, updatedNote);
            setNotes(notes.map(note => note._id === id ? res.data : note));
            alert("Note updated successfully!");
            setOpen(false);
        } catch (err) {
            console.error("Update failed", err);
        }
    };

    const handleDelete = async (id) => {
        try {
            await axios.delete(`${API_URL}/notes/delete/${email}/${id}`);
            setNotes(notes.filter(note => note._id !== id));
            alert("Note deleted successfully!");
            setOpen(false);
        } catch (err) {
            console.error("Delete failed", err);
        }
    };

    return (
        <div className='flex flex-col justify-center gap-8  p-12'>
            <div className='  '>
                <h1 className='text-6xl font-generalMedium'><span className="font-generalSemiBold">{user?.username || "user"}</span>'s Profile</h1>
                <p className='font-generalRegular mt-2 text-lg '>{user?.email}</p>
            </div>
            <div>
                <h1 className='text-4xl underline  font-generalMedium'>Your Notes</h1>
                <div className="flex flex-wrap gap-4  py-6 pr-6 ">
                    {notes?.map(note => (
                        <NoteCard
                            key={note._id}
                            title={note.title}
                            content={note.content}
                            id={note._id}
                            onDelete={() => {
                                setSelectedNote(note);
                                setOpen("delete");
                            }}
                            onUpdate={() => {
                                setSelectedNote(note);
                                setOpen("update");
                            }}
                        />
                    ))}
                </div>
                {/* Update Note Modal */}
                {open === "update" && selectedNote && (
                    <div className="absolute h-screen w-screen top-0 left-0 backdrop-blur-sm z-20 flex justify-center items-center">
                        <UpdateNote
                            note={selectedNote}
                            onClose={() => setOpen(false)}
                            onSave={handleUpdate}
                        />
                    </div>
                )}

                {/* Delete Confirmation Modal */}
                {open === "delete" && selectedNote && (
                    <div className="absolute h-screen w-screen top-0 left-0 backdrop-blur-sm z-20 flex justify-center items-center">
                        <DeletePopup
                            note={selectedNote}
                            onCancel={() => setOpen(false)}
                            onConfirm={() => handleDelete(selectedNote._id)}
                        />
                    </div>
                )}
            </div>
        </div>
    )
}

export default Profile