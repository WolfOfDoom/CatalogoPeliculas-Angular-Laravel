export interface Movie {
    id: number;
    title: string;
    synopsis: string;
    year: number;
    cover: string;

    // Si en tus plantillas usas todavía estos campos, déjalos opcionales:
    genre?: string;
    director?: string;
}
