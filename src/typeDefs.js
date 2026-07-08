// src/typeDefs.js
// Definición del esquema GraphQL

export const typeDefs = `#graphql
  """Representa a un autor de libros"""
  type Autor {
    id: ID!
    nombre: String!
    nacionalidad: String!
    anioNacimiento: Int!
    libros: [Libro!]!   # Relación 1 -> N (un autor tiene muchos libros)
  }

  """Representa un libro dentro de la biblioteca"""
  type Libro {
    id: ID!
    titulo: String!
    genero: String!
    anioPublicacion: Int!
    disponible: Boolean!
    autor: Autor!       # Relación N -> 1 (un libro pertenece a un autor)
  }

  type Query {
    # ----- Autores -----
    autores: [Autor!]!
    autor(id: ID!): Autor

    # ----- Libros -----
    libros: [Libro!]!
    libro(id: ID!): Libro

    # ----- Consultas con filtros (para la sustentación) -----
    librosPorGenero(genero: String!): [Libro!]!
    librosPorAutor(autorId: ID!): [Libro!]!
    librosDisponibles(disponible: Boolean!): [Libro!]!
    librosPorAnio(anio: Int!): [Libro!]!
  }

  input LibroInput {
    titulo: String!
    genero: String!
    anioPublicacion: Int!
    disponible: Boolean!
    autorId: ID!
  }

  input LibroUpdateInput {
    titulo: String
    genero: String
    anioPublicacion: Int
    disponible: Boolean
    autorId: ID
  }

  input AutorInput {
    nombre: String!
    nacionalidad: String!
    anioNacimiento: Int!
  }

  type Mutation {
    crearAutor(data: AutorInput!): Autor!
    crearLibro(data: LibroInput!): Libro!
    actualizarLibro(id: ID!, data: LibroUpdateInput!): Libro!
    eliminarLibro(id: ID!): Boolean!
  }
`;
