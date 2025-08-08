import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { CreateNote, NoteCard, UpdateNote, DeletePopup } from '../../components';
import { useAuth } from "./../../context/authContext"

const Home = () => {
    const [notes, setNotes] = useState([]);
    const [open, setOpen] = useState(false); // 'create', 'update', 'delete'
    const [selectedNote, setSelectedNote] = useState(null);

    const API_URL = import.meta.env.VITE_API_URL;

    const { user } = useAuth();
    const email = user?.email;
    console.log("User email:", email);

    // Fetch notes on load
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
        <div className="">
            <div>
                <div className="flex flex-wrap gap-4 p-6">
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
                <div>
                    {!user ? (
                        <div className="flex justify-center items-center h-full">
                            <h1 className="text-2xl font-bold">Please Login to see your notes</h1>
                        </div>
                    ) : notes.length === 0 && (
                        <div className="flex justify-center items-center h-full">
                            <h1 className="text-2xl text-gray-500 font-generalMedium">No notes available. Create a new note!</h1>
                        </div>
                    )}
                </div>
            </div>

            {/* Create Note Modal */}
            {open === "create" && (
                <div className="absolute h-screen w-screen top-0 left-0 backdrop-blur-sm z-20 flex justify-center items-center">
                    <CreateNote
                        onClose={() => setOpen(false)}
                        onSave={handleCreate}
                    />
                </div>
            )}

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

            <div className="fixed bottom-4 right-4">
                <div
                    className='border-1 h-18 flex items-center w-40 justify-center bg-dark text-light transition-all cursor-pointer duration-300 font-generalRegular hover:text-lg hover:scale-90 z-10'
                    onClick={() => setOpen("create")}
                >
                    Create
                </div>
            </div>
        </div>
    );
};

export default Home;
