export const typeDefs = `#graphql
  type Autor {
    id: ID!
    nombre: String!
    nacionalidad: String!
    anioNacimiento: Int!
    libros: [Libro!]!
  }

  type Libro {
    id: ID!
    titulo: String!
    genero: String!
    anioPublicacion: Int!
    disponible: Boolean!
    autor: Autor!
  }

  type Query {
    autores: [Autor!]!
    autor(id: ID!): Autor

    libros: [Libro!]!
    libro(id: ID!): Libro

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
