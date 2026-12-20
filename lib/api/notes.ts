import axios from 'axios';
import type { Note, NotesResponse } from '@/types/note';

const API_BASE_URL = 'https://notehub-public.goit.study/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    Authorization: 'Bearer ' + (process.env.NEXT_PUBLIC_NOTEHUB_TOKEN ?? ''),
  },
});

function normalizeNote(n: any): Note {
  return {
    id: String(n.id),
    title: n.title ?? '',
    content: n.content ?? '',
    tag: n.tag ?? '',
    createdAt: n.createdAt ? String(n.createdAt) : '',
    updatedAt: n.updatedAt ? String(n.updatedAt) : '',
  };
}

export async function fetchNotes(params?: {
  tag?: string;
  page?: number;
  perPage?: number;
}): Promise<NotesResponse> {
  const { data } = await api.get('/notes', { params });
  const raw = Array.isArray(data) ? data : (data.notes ?? []);
  return {
    notes: raw.map(normalizeNote),
    total: data.total ?? raw.length,
  };
}

export async function fetchNoteById(id: string): Promise<Note> {
  const { data } = await api.get('/notes/' + id);
  return normalizeNote(data);
}
