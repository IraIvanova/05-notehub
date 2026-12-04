import css from './App.module.css';
import { createNote, deleteNote, fetchNotes } from '../../services/noteService.ts';
import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import Modal from '../Modal/Modal.tsx';
import NoteForm from '../NoteForm/NoteForm.tsx';
import Pagination from '../Pagination/Pagination.tsx';
import SearchBox from '../SearchBox/SearchBox.tsx';
import type { NewNote } from '../../types/note.ts';
import NoteList from '../NoteList/NoteList.tsx';
import { useDebouncedCallback } from 'use-debounce';
import toast, { Toaster } from 'react-hot-toast';

function App() {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const queryClient = useQueryClient();

  const handleSearch = useDebouncedCallback((query: string) => {
    setSearchQuery(query.trim());
    setCurrentPage(1);
  }, 300);

  const handleClick = async () => setIsModalOpen(!isModalOpen);
  const handleClose = () => setIsModalOpen(false);

  const fetchNotesRequest = {
    page: currentPage,
    search: searchQuery,
    perPage: 12,
  };

  const { data, isPending, isError, error } = useQuery({
    queryKey: ['notes', currentPage, searchQuery],
    queryFn: () => fetchNotes(fetchNotesRequest),
    placeholderData: keepPreviousData,
  });
  const totalPages = data?.totalPages ?? 0;

  const mutation = useMutation({
    mutationFn: async (newNote: NewNote) => {
      await createNote(newNote);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notes'] });
      setIsModalOpen(false);
    },
    onError: () => {
      toast.error('Failed to create note');
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      await deleteNote(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notes'] });
    },
    onError: () => {
      toast.error('Failed to delete note');
    },
  });

  const handleCreateNote = (newNote: NewNote) => mutation.mutate(newNote);
  const handleDeleteNote = (id: string) => deleteMutation.mutate(id);

  return (
    <div className={css.app}>
      <header className={css.toolbar}>
        <SearchBox onChange={handleSearch} />
        {totalPages > 1 && (
          <Pagination
            totalPages={totalPages}
            currentPage={currentPage}
            onPageChange={setCurrentPage}
          />
        )}
        <button className={css.button} onClick={handleClick}>
          Create note +
        </button>
      </header>
      <Toaster position="top-right" />
      {isPending && <p>Loading notes...</p>}
      {isError && <p>{error.message}</p>}
      {data && data.notes.length > 0 && <NoteList notes={data.notes} onDelete={handleDeleteNote} />}
      {data && data.notes.length === 0 && <p>No notes found.</p>}
      {isModalOpen && (
        <Modal onClose={handleClose}>
          <NoteForm
            onSubmit={handleCreateNote}
            onClose={handleClose}
            isPending={mutation.isPending}
          />
        </Modal>
      )}
    </div>
  );
}

export default App;
