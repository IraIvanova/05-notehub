import css from './App.module.css';
import { createNote, deleteNote, fetchNotes } from '../../services/noteService.ts';
import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { NoteList } from '../NoteList/NoteList.tsx';
import { useState } from 'react';
import Modal from '../Modal/Modal.tsx';
import NoteForm from '../NoteForm/NoteForm.tsx';
import Pagination from '../Pagination/Pagination.tsx';
import SearchBox from '../SearchBox/SearchBox.tsx';
import type { CreateNoteRequest } from '../../types/notes.ts';
// import toast from 'react-hot-toast';

function App() {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const queryClient = useQueryClient();

  const handleSearch = async (query: string) => {
    setSearchQuery(query.trim());
    setCurrentPage(1);
  };
  const handleClick = async () => setIsModalOpen(!isModalOpen);
  const handleClose = () => setIsModalOpen(false);

  const fetchNotesRequest = {
    page: currentPage,
    search: searchQuery,
    perPage: 12
  }

  const { data } = useQuery({
    queryKey: ['notes', currentPage, searchQuery],
    queryFn: () => fetchNotes(fetchNotesRequest),
    placeholderData: keepPreviousData,
  });
  const totalPages = data?.totalPages ?? 0;

  const mutation = useMutation({
    mutationFn: async (newNote: CreateNoteRequest) => {
      await createNote(newNote);
    },
    onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ['notes'] });
    }
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      await deleteNote(id);
    },
    onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ['notes'] });
    }
  });

  const handleCreateNote = (newNote: CreateNoteRequest) => mutation.mutate(newNote);
  const handleDeleteNote = (id: string) =>  deleteMutation.mutate(id);

  return (
    <div className={css.app}>
      <header className={css.toolbar}>
        <SearchBox onChange={handleSearch} />
        {totalPages > 1 &&
          <Pagination totalPages={totalPages} currentPage={currentPage} onPageChange={setCurrentPage} />}
        <button className={css.button} onClick={handleClick}>Create note +</button>
      </header>
      {data && <NoteList notes={data.notes} onDelete={handleDeleteNote} />}
      {isModalOpen && <Modal onClose={handleClose}><NoteForm onSubmit={handleCreateNote} onClose={handleClose} /></Modal>}
    </div>
  );
}

export default App;
