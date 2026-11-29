/**
 * Centralized API service for Second Brain.
 * All requests go to /api/* which Vite proxies to Django on port 8000.
 */

const PROD_BACKEND = 'https://superb-perception-production-ba828fdb.up.railway.app';
const API_URL = import.meta.env.VITE_API_URL || (import.meta.env.DEV ? '' : PROD_BACKEND);
const BASE = API_URL ? `${API_URL.replace(/\/$/, '')}/api` : '/api';

async function request(method, path, body = null, isFormData = false) {
    const options = {
        method,
        headers: isFormData ? {} : { 'Content-Type': 'application/json' },
    };

    if (body) {
        options.body = isFormData ? body : JSON.stringify(body);
    }

    const res = await fetch(`${BASE}${path}`, options);

    if (!res.ok) {
        const err = await res.json().catch(() => ({ error: res.statusText }));
        throw new Error(err.error || `Request failed: ${res.status}`);
    }

    return res.json();
}

// ---------------------------------------------------------------------------
// Document upload
// ---------------------------------------------------------------------------

/**
 * Upload a PDF to the backend and start the RAG pipeline.
 * @param {File} file
 * @param {string} chatName
 * @param {string} sessionId  — unique UUID for this chat session
 */
export async function uploadDocument(file, chatName, sessionId) {
    const form = new FormData();
    form.append('file', file);
    form.append('chat_name', chatName);
    form.append('session_id', sessionId);
    return request('POST', '/upload/', form, true);
}

// ---------------------------------------------------------------------------
// Pipeline status
// ---------------------------------------------------------------------------

/**
 * Poll the RAG pipeline processing status for a session.
 * @param {string} sessionId
 * @returns {{ status: 'chunking'|'embedding'|'indexing'|'ready'|'error'|'not_found', filename: string }}
 */
export async function getPipelineStatus(sessionId) {
    return request('GET', `/pipeline/status/?session_id=${sessionId}`);
}

// ---------------------------------------------------------------------------
// Chat
// ---------------------------------------------------------------------------

/**
 * Send a question to the AI.
 * @param {string} question
 * @param {string} sessionId
 * @returns {{ answer: string }}
 */
export async function sendMessage(question, sessionId) {
    return request('POST', '/chat/', { question, session_id: sessionId });
}

/**
 * Load chat history for a session.
 * @param {string} sessionId
 */
export async function getChatHistory(sessionId) {
    return request('GET', `/chat/history/?session_id=${sessionId}`);
}

// ---------------------------------------------------------------------------
// Documents archive
// ---------------------------------------------------------------------------

/**
 * Fetch all uploaded documents.
 */
export async function getDocuments() {
    return request('GET', '/documents/');
}

// ---------------------------------------------------------------------------
// Session helpers
// ---------------------------------------------------------------------------

/** Generate and persist a new unique session ID */
export function createSession() {
    const id = crypto.randomUUID();
    localStorage.setItem('currentSessionId', id);
    return id;
}

/** Get the active session ID from localStorage */
export function getSessionId() {
    return localStorage.getItem('currentSessionId') || 'default';
}
