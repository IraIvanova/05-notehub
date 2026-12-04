import type { CreateNoteRequest, FailedResponse, FetchNotesResponse, Note } from '../types/notes.ts';
import axios from "axios";

const API = axios.create({
  baseURL: 'https://notehub-public.goit.study/api/notes',
  headers: {
    'Authorization': `Bearer ${import.meta.env.VITE_NOTEHUB_TOKEN}`
  },
});

export const fetchNotes = async (page: number, searchQuery: string): Promise<FetchNotesResponse> => {
    const res = await API.get('/', {
        params: {
        search: searchQuery,
        page: page,
      },
    });
    return res.data
}

export const createNote = async (createNoteObj: CreateNoteRequest): Promise<Note|FailedResponse> => {
  const res = await API.post('/', createNoteObj);
  return res.data;
}

export function deleteNote() {}
