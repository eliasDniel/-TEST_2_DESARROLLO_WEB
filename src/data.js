// src/data.js
// Fuente de datos: arreglos en memoria (simulan una base de datos)
// Caso de estudio: BIBLIOTECA
// Entidades relacionadas: Autor (1) ---- (N) Libro

export const autores = [
  {
    id: "1",
    nombre: "Gabriel García Márquez",
    nacionalidad: "Colombia",
    anioNacimiento: 1927,
  },
  {
    id: "2",
    nombre: "Isabel Allende",
    nacionalidad: "Chile",
    anioNacimiento: 1942,
  },
  {
    id: "3",
    nombre: "Jorge Luis Borges",
    nacionalidad: "Argentina",
    anioNacimiento: 1899,
  },
  {
    id: "4",
    nombre: "Mario Vargas Llosa",
    nacionalidad: "Perú",
    anioNacimiento: 1936,
  },
];

export const libros = [
  {
    id: "101",
    titulo: "Cien años de soledad",
    genero: "Realismo mágico",
    anioPublicacion: 1967,
    disponible: true,
    autorId: "1",
  },
  {
    id: "102",
    titulo: "El amor en los tiempos del cólera",
    genero: "Novela romántica",
    anioPublicacion: 1985,
    disponible: false,
    autorId: "1",
  },
  {
    id: "103",
    titulo: "La casa de los espíritus",
    genero: "Realismo mágico",
    anioPublicacion: 1982,
    disponible: true,
    autorId: "2",
  },
  {
    id: "104",
    titulo: "Eva Luna",
    genero: "Novela",
    anioPublicacion: 1987,
    disponible: true,
    autorId: "2",
  },
  {
    id: "105",
    titulo: "Ficciones",
    genero: "Cuento",
    anioPublicacion: 1944,
    disponible: true,
    autorId: "3",
  },
  {
    id: "106",
    titulo: "El Aleph",
    genero: "Cuento",
    anioPublicacion: 1949,
    disponible: false,
    autorId: "3",
  },
  {
    id: "107",
    titulo: "La ciudad y los perros",
    genero: "Novela",
    anioPublicacion: 1963,
    disponible: true,
    autorId: "4",
  },
];
