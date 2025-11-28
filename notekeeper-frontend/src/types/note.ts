export interface Note {
    _id?: string; // Optionnel car une nouvelle note n'a pas encore d'ID
    userId: string;
    title: string;
    content: string;
    createdAt?: number;
}