import type { NewNote, Note } from '../types/note.ts';
import axios from 'axios';

export interface FetchNotesRequest {
  page: number;
  search: string;
  perPage: number;
}

export interface FetchNotesResponse {
  notes: Note[];
  totalPages: number;
}

const API = axios.create({
  baseURL: 'https://notehub-public.goit.study/api/notes',
  headers: {
    Authorization: `Bearer ${import.meta.env.VITE_NOTEHUB_TOKEN}`,
  },
});

export const fetchNotes = async (data: FetchNotesRequest): Promise<FetchNotesResponse> => {
  const res = await API.get<FetchNotesResponse>('/', {
    params: data,
  });
  return res.data;
};

export const createNote = async (createNoteObj: NewNote): Promise<Note> => {
  const res = await API.post<Note>('/', createNoteObj);
  return res.data;
};

export const deleteNote = async (id: string): Promise<Note> => {
  const res = await API.delete<Note>(`/${id}`);
  return res.data;
};
