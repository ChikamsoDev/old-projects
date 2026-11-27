import axios, { AxiosError, AxiosHeaders } from 'axios';

import type { AppError } from '@/types/api';

const TMDB_BASE_URL = import.meta.env.VITE_TMDB_BASE_URL ?? 'https://api.themoviedb.org/3';
const TMDB_READ_TOKEN = import.meta.env.VITE_TMDB_READ_ACCESS_TOKEN;

export const tmdbClient = axios.create({
  baseURL: TMDB_BASE_URL,
  timeout: 10_000,
  params: {
    language: 'en-US',
  },
});

tmdbClient.interceptors.request.use((config) => {
  if (!TMDB_READ_TOKEN) {
    const authError = new Error('Missing TMDB token. Set VITE_TMDB_READ_ACCESS_TOKEN in your environment.');
    (authError as Error & { status?: number; code?: string }).status = 401;
    (authError as Error & { status?: number; code?: string }).code = 'TMDB_TOKEN_MISSING';
    throw authError;
  }

  const headers = new AxiosHeaders(config.headers);
  headers.set('Authorization', `Bearer ${TMDB_READ_TOKEN}`);
  headers.set('accept', 'application/json');
  config.headers = headers;

  return config;
});

function readStatusMessage(data: unknown): string | null {
  if (typeof data !== 'object' || data === null || !('status_message' in data)) {
    return null;
  }

  const candidate = (data as { status_message?: unknown }).status_message;
  return typeof candidate === 'string' ? candidate : null;
}

export function normalizeTMDBError(error: unknown): AppError {
  if (error instanceof AxiosError) {
    return {
      message: readStatusMessage(error.response?.data) ?? error.response?.statusText ?? error.message ?? 'Unknown API error',
      status: error.response?.status,
      code: error.code,
    };
  }

  if (error instanceof Error) {
    const enriched = error as Error & { status?: number; code?: string };
    return {
      message: enriched.message,
      status: enriched.status,
      code: enriched.code,
    };
  }

  return {
    message: 'Unexpected error',
  };
}
