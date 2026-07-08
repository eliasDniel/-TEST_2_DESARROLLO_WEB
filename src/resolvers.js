// src/resolvers.js
import { autores, libros } from "./data.js";

// Generador simple de IDs incrementales para las mutaciones
let nextLibroId = 108;
let nextAutorId = 5;

export const resolvers = {
  Query: {
    // ----- Autores -----
    autores: () => autores,
    autor: (_padre, { id }) => autores.find((a) => a.id === id),

    // ----- Libros -----
    libros: () => libros,
    libro: (_padre, { id }) => libros.find((l) => l.id === id),

    // ----- Filtros (para las modificaciones en vivo del docente) -----
    librosPorGenero: (_padre, { genero }) =>
      libros.filter(
        (l) => l.genero.toLowerCase() === genero.toLowerCase()
      ),

    librosPorAutor: (_padre, { autorId }) =>
      libros.filter((l) => l.autorId === autorId),

    librosDisponibles: (_padre, { disponible }) =>
      libros.filter((l) => l.disponible === disponible),

    librosPorAnio: (_padre, { anio }) =>
      libros.filter((l) => l.anioPublicacion === anio),
  },

  Mutation: {
    crearAutor: (_padre, { data }) => {
      const nuevoAutor = { id: String(nextAutorId++), ...data };
      autores.push(nuevoAutor);
      return nuevoAutor;
    },

    crearLibro: (_padre, { data }) => {
      const autorExiste = autores.some((a) => a.id === data.autorId);
      if (!autorExiste) {
        throw new Error(`No existe un autor con id ${data.autorId}`);
      }
      const nuevoLibro = { id: String(nextLibroId++), ...data };
      libros.push(nuevoLibro);
      return nuevoLibro;
    },

    actualizarLibro: (_padre, { id, data }) => {
      const libro = libros.find((l) => l.id === id);
      if (!libro) throw new Error(`No existe un libro con id ${id}`);
      Object.assign(libro, data);
      return libro;
    },

    eliminarLibro: (_padre, { id }) => {
      const indice = libros.findIndex((l) => l.id === id);
      if (indice === -1) return false;
      libros.splice(indice, 1);
      return true;
    },
  },

  // ----- Resolvers de relación (campos "virtuales" entre entidades) -----
  Autor: {
    libros: (autorPadre) =>
      libros.filter((l) => l.autorId === autorPadre.id),
  },

  Libro: {
    autor: (libroPadre) =>
      autores.find((a) => a.id === libroPadre.autorId),
  },
};
