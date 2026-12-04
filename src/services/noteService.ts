import type { CreateNoteRequest, FailedResponse, FetchNotesRequest, FetchNotesResponse, Note } from '../types/notes.ts';
import axios from "axios";

const API = axios.create({
  baseURL: 'https://notehub-public.goit.study/api/notes',
  headers: {
    'Authorization': `Bearer ${import.meta.env.VITE_NOTEHUB_TOKEN}`
  },
});

export const fetchNotes = async (data: FetchNotesRequest): Promise<FetchNotesResponse> => {
    const res = await API.get('/', {
        params: data,
    });
    return res.data
}

export const createNote = async (createNoteObj: CreateNoteRequest): Promise<Note | FailedResponse> => {
  const res = await API.post('/', createNoteObj);
  return res.data;
}

export const deleteNote = async (id: string): Promise<Note | FailedResponse> => {
  const res = await API.delete(`/${id}`);
  return res.data;
}
