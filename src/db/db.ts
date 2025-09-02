import { Ator } from "../ator/ator.model";
import { Filme } from "../filme/filme.model";
import { Genero } from "../genero/genero.model";

interface FilmeAtor {
    filmeId: string;
    atorId: string;
}

interface FilmeGenero {
    filmeId: string;
    generoId: string;
}

export class InMemoryDatabase {
    private generos: Genero[] = [
        { id: "1", nome: "Fantasia" },
        { id: "2", nome: "Ficção Científica" },
        { id: "3", nome: "Crime" },
        { id: "4", nome: "Drama" },
        { id: "5", nome: "Ação" },
        { id: "6", nome: "Comédia" },
    ];

    private filmes: Filme[] = [
        {
            id: "1",
            titulo: "O Senhor dos Anéis: A Sociedade do Anel",
            anoDeLancamento: 2001
        },
        {
            id: "2",
            titulo: "Matrix",
            anoDeLancamento: 1999
        },
        {
            id: "3",
            titulo: "Pulp Fiction",
            anoDeLancamento: 1994
        },
        {
            id: "4",
            titulo: "A Origem",
            anoDeLancamento: 2010
        },
        {
            id: "5",
            titulo: "Clube da Luta",
            anoDeLancamento: 1999
        },
        {
            id: "6",
            titulo: "Forrest Gump",
            anoDeLancamento: 1994
        },
        {
            id: "7",
            titulo: "Vingadores: Ultimato",
            anoDeLancamento: 2019
        }
    ];

    private atores: Ator[] = [
        { id: "1", nome: "Elijah Wood", dataDeNascimento: 1981, nacionalidade: "Americana" },
        { id: "2", nome: "Keanu Reeves", dataDeNascimento: 1964, nacionalidade: "Canadense" },
        { id: "3", nome: "John Travolta", dataDeNascimento: 1954, nacionalidade: "Americana" },
        { id: "4", nome: "Leonardo DiCaprio", dataDeNascimento: 1974, nacionalidade: "Americana" },
        { id: "5", nome: "Brad Pitt", dataDeNascimento: 1963, nacionalidade: "Americana" },
        { id: "6", nome: "Tom Hanks", dataDeNascimento: 1956, nacionalidade: "Americana" },
        { id: "7", nome: "Robert Downey Jr.", dataDeNascimento: 1965, nacionalidade: "Americana" },
        { id: "8", nome: "Scarlett Johansson", dataDeNascimento: 1984, nacionalidade: "Americana" },
    ];

    private filmesAtores: FilmeAtor[] = [
        { filmeId: "1", atorId: "1" }, // Elijah Wood em LOTR
        { filmeId: "2", atorId: "2" }, // Keanu em Matrix
        { filmeId: "3", atorId: "3" }, // Travolta em Pulp Fiction
        { filmeId: "4", atorId: "4" }, // DiCaprio em A Origem
        { filmeId: "5", atorId: "5" }, // Brad Pitt em Clube da Luta
        { filmeId: "6", atorId: "6" }, // Tom Hanks em Forrest Gump
        { filmeId: "7", atorId: "7" }, // Downey Jr. em Ultimato
        { filmeId: "7", atorId: "8" }, // Scarlett em Ultimato
    ];

    private filmeGeneros: FilmeGenero[] = [
        { filmeId: "1", generoId: "1" }, // LOTR - Fantasia
        { filmeId: "2", generoId: "2" }, // Matrix - Ficção Científica
        { filmeId: "3", generoId: "3" }, // Pulp Fiction - Crime
        { filmeId: "4", generoId: "2" }, // A Origem - Ficção Científica
        { filmeId: "4", generoId: "4" }, // A Origem - Drama
        { filmeId: "5", generoId: "4" }, // Clube da Luta - Drama
        { filmeId: "5", generoId: "3" }, // Clube da Luta - Crime
        { filmeId: "6", generoId: "4" }, // Forrest Gump - Drama
        { filmeId: "6", generoId: "6" }, // Forrest Gump - Comédia
        { filmeId: "7", generoId: "5" }, // Ultimato - Ação
        { filmeId: "7", generoId: "2" }, // Ultimato - Ficção Científica
    ];

    get generosData() { return this.generos; }
    get filmesData() { return this.filmes; }
    get atoresData() { return this.atores; }
    get filmesAtoresData() { return this.filmesAtores; }
    get filmeGenerosData() { return this.filmeGeneros; }
}
