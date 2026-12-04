export interface Note {
    id: string,
    title: string,
    content: string,
    createdAt: Date,
    updatedAt: Date,
    tag: string
}

export interface FetchNotesRequest {
    page: number,
    search: string,
    perPage: number
}

export interface FetchNotesResponse {
    notes: Note[],
    totalPages: number
}

export interface CreateNoteRequest {
    title: string,
    content: string,
    tag: string
}

export interface FailedResponse {
    message: string,
    error?: string
}