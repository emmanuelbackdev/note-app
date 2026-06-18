"use client"

import AddNoteModal from "@/components/AddNoteModal";
import Header from "@/components/Header";
import NoteCard from "@/components/NoteCard";
import NotesFilter from "@/components/NotesFilter";
import { INote } from "@/types/note";
import { Search } from "lucide-react";
import { nanoid } from "nanoid";
import { useEffect, useMemo, useState } from "react";

export default function Home() {
  const [showAddNoteModal, setShowAddNoteModal] = useState(false); 
  const [notes, setNotes] = useState<INote[]>([]);
  const [editingNote, setEditingNote] = useState<INote | null>(null);
  const [searchText, setSearchText] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all")
  const [completionFilter, setCompletionFilter] = useState("all")

  const filteredNotes = useMemo(() => {
    let allNotes = notes;
    const searchQuery = searchText.trim().toLowerCase();

    if (searchQuery) {
      allNotes = allNotes.filter(({ title, description }) => {
        return (
          title.toLocaleLowerCase().includes(searchQuery) ||
          description.toLowerCase().includes(searchQuery)
        )
      })
    }

    if (categoryFilter !== "all") {
      allNotes = allNotes.filter(({category}) => category === categoryFilter);
    }

    if (completionFilter !== "all") {
      const completeStatus = completionFilter === "complete" ? true : false;
      allNotes = allNotes.filter(
        ({ isComplete }) => isComplete === completeStatus,
      );
    }

    return allNotes;
  }, [notes, searchText, categoryFilter, completionFilter]);

  const handleAddNote = (FormData: INote) => {
    if (editingNote) {
    setNotes((prev) => prev.map((note) => (note.id === editingNote.id ? FormData : note)),
    );
    } else {
      setNotes((prev) => [...prev, { ...FormData, id: nanoid() }]);
    }
    setShowAddNoteModal(false);
  };

  const onToggleComplete = (noteId: string) => {
    setNotes((prev) => 
      prev.map((note) =>
      note.id === noteId ? { ...note, isComplete: !note.isComplete } : note,),
    );
  };

  const handleEdit = (note: INote) => {
    setShowAddNoteModal(true);
    setEditingNote(note);
    // set edit note here
  }

  const handleDelete = (noteId: string) => {
    setNotes((prev) => prev.filter((note) => note.id !== noteId));
  };

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchText(e.target.value);
  };

  useEffect(() => {
    const storedNotes = localStorage.getItem("notes");
    if (storedNotes) {
      setNotes(JSON.parse(storedNotes));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);
  
  return (
    <div>
      <Header setShowAddNoteModal={setShowAddNoteModal}/>
        <div className="max-w-6xl m-auto">
          <div className="relative w-full border border-athens-gray mt-4 rounded-md overflow-hidden">
            <Search 
            className="h-4 w-4 absolute top-1/2 -translate-y-1/2 left-3 text-pale-sky"
            />
            <input 
            placeholder="Search notes..."
            className="pl-10 text-sm w-full py-2 px-3 bg-white outline-none"
            value={searchText}
            onChange={onChange}/>
          </div>

          <NotesFilter
            categoryFilter={categoryFilter}
            setCategoryFilter={setCategoryFilter}
            completionFilter={completionFilter}
            setCompletionFilter={setCompletionFilter}/>
        </div>
      <div className="max-w-6xl m-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
          {filteredNotes.map((note) => (
            <NoteCard
              key={note.id}
              note={note}
              onToggleComplete={onToggleComplete}
              handleEdit={handleEdit}
              handleDelete={handleDelete}
              />
          ))}
        </div>
      </div>

      {showAddNoteModal ? (
        <AddNoteModal
        showAddNoteModal={showAddNoteModal}
        setShowAddNoteModal={setShowAddNoteModal}
        handleAddNote={handleAddNote}
        editingNote={editingNote}
        setEditingNote={setEditingNote}
        />
      ) : null }
    </div>
  );
}
