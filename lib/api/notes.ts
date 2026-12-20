import axios from 'axios';
import type { Note, NotesResponse } from '@/types/note';

const API_BASE_URL = 'https://notehub-public.goit.study/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    Authorization: 'Bearer ' + (process.env.NEXT_PUBLIC_NOTEHUB_TOKEN ?? ''),
  },
});

export async function fetchNotes(params?: { tag?: string; page?: number; perPage?: number }): Promise<NotesResponse> {
  const { data } = await api.get<NotesResponse>('/notes', { params });
  return data;
}

export async function fetchNoteById(id: string): Promise<Note> {
  const { data } = await api.get<Note>('/notes/' + id);
  return data;
}
