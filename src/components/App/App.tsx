import css from './App.module.css'
import {fetchNotes} from "../../services/noteService.ts";
import {keepPreviousData, useQuery} from "@tanstack/react-query";
import {NoteList} from "../NoteList/NoteList.tsx";
import {useState} from "react";
import Modal from "../Modal/Modal.tsx";
import NoteForm from "../NoteForm/NoteForm.tsx";
import Pagination from "../Pagination/Pagination.tsx";
import SearchBox from "../SearchBox/SearchBox.tsx";

function App() {
    const [currentPage, setCurrentPage] = useState(1);
    const [searchQuery, setSearchQuery] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleSearch = async (query: string) => {
        setSearchQuery(query.trim());
        setCurrentPage(1);
    };

    const handleClick = async () => setIsModalOpen(!isModalOpen);

    const handleClose = () => setIsModalOpen(false);

    const {data} = useQuery({
        queryKey: ['notes', currentPage, searchQuery],
        queryFn: () => fetchNotes(currentPage, searchQuery),
        placeholderData: keepPreviousData,
    });
    const totalPages = data?.totalPages ?? 0;

    return (
        <div className={css.app}>
            <header className={css.toolbar}>
                <SearchBox onChange={handleSearch}/>
                {totalPages > 1 &&
                    <Pagination totalPages={totalPages} currentPage={currentPage} onPageChange={setCurrentPage}/>}
                <button className={css.button} onClick={handleClick}>Create note +</button>
            </header>
            {data && <NoteList notes={data.notes}/>}
            {isModalOpen && <Modal onClose={handleClose}><NoteForm onSubmit={() => {}} onClose={handleClose}/></Modal>}
        </div>
    );
}

export default App
