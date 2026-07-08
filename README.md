# API GraphQL — Sistema de Biblioteca

API construida con **Node.js** + **Apollo Server 5** + **GraphQL**.

**Caso de estudio:** Biblioteca
**Entidades relacionadas:** `Autor` (1) —— (N) `Libro`
**Fuente de datos:** arreglos en memoria (`src/data.js`)

---

## 1. Estructura del proyecto

```
graphql-biblioteca/
├── package.json
└── src/
    ├── data.js        # Datos (arreglos: autores y libros)
    ├── typeDefs.js     # Schema GraphQL (tipos, Query, Mutation)
    ├── resolvers.js    # Resolvers (lógica de cada campo)
    └── index.js        # Arranque del servidor Apollo
```

---

## 2. Instalación y ejecución (Windows / PowerShell o CMD)

Abre una terminal dentro de la carpeta `graphql-biblioteca` y ejecuta:

```bash
npm install
```

Luego levanta el servidor:

```bash
npm start
```

Verás en consola:

```
🚀 Servidor GraphQL listo en: http://localhost:4000/
```

Abre esa URL en tu navegador. Se abrirá **Apollo Sandbox**, una interfaz visual para probar las consultas GraphQL sin necesidad de Postman ni curl.

> Nota (Windows + 360 Total Security): si el antivirus bloquea la instalación o `node_modules`, agrega la carpeta del proyecto y la carpeta de `npm`/`node` a las exclusiones, igual que hiciste con Flutter.

---

## 3. Modelo de datos (Schema)

```graphql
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
```

Consultas (`Query`) disponibles: `autores`, `autor(id)`, `libros`, `libro(id)`,
`librosPorGenero(genero)`, `librosPorAutor(autorId)`, `librosDisponibles(disponible)`, `librosPorAnio(anio)`.

Mutaciones (`Mutation`) disponibles: `crearAutor`, `crearLibro`, `actualizarLibro`, `eliminarLibro`.

---

## 4. Consultas de ejemplo (para copiar en Apollo Sandbox)

### 4.1 Traer todos los libros con su autor (relación anidada)
```graphql
query {
  libros {
    id
    titulo
    genero
    autor {
      nombre
      nacionalidad
    }
  }
}
```

### 4.2 Traer un autor y todos sus libros (relación inversa)
```graphql
query {
  autor(id: "1") {
    nombre
    libros {
      titulo
      anioPublicacion
    }
  }
}
```

### 4.3 Consultar un registro específico por ID
```graphql
query {
  libro(id: "101") {
    titulo
    anioPublicacion
    disponible
  }
}
```

### 4.4 Filtrar por un valor determinado (género)
```graphql
query {
  librosPorGenero(genero: "Cuento") {
    titulo
    autor {
      nombre
    }
  }
}
```

### 4.5 Filtrar por disponibilidad
```graphql
query {
  librosDisponibles(disponible: true) {
    titulo
    disponible
  }
}
```

### 4.6 Filtrar por año de publicación
```graphql
query {
  librosPorAnio(anio: 1967) {
    titulo
    autor { nombre }
  }
}
```

### 4.7 Crear un libro nuevo (mutation)
```graphql
mutation {
  crearLibro(data: {
    titulo: "Rayuela"
    genero: "Novela"
    anioPublicacion: 1963
    disponible: true
    autorId: "3"
  }) {
    id
    titulo
    autor { nombre }
  }
}
```

### 4.8 Actualizar un libro (por ejemplo, marcarlo como no disponible)
```graphql
mutation {
  actualizarLibro(id: "101", data: { disponible: false }) {
    id
    titulo
    disponible
  }
}
```

### 4.9 Eliminar un libro
```graphql
mutation {
  eliminarLibro(id: "108")
}
```

---

## 5. Guía rápida para las modificaciones en vivo que pida el docente

GraphQL es flexible por diseño: la misma consulta puede cambiar de forma en tiempo real
sin tocar el backend, porque **el cliente decide qué campos pedir**.

| Petición del docente | Qué cambiar |
|---|---|
| "Muestra solo el título" | Deja únicamente `titulo { }` dentro de `libros { ... }` — quita el resto de campos |
| "Agrega el año de publicación" | Añade la línea `anioPublicacion` dentro de las llaves `{ }` |
| "Quita el campo autor" | Borra el bloque `autor { nombre ... }` de la consulta |
| "Consulta un registro específico" | Usa `libro(id: "102") { ... }` o `autor(id: "2") { ... }` en vez de la lista completa |
| "Filtra por un valor" | Usa `librosPorGenero`, `librosDisponibles`, `librosPorAutor` o `librosPorAnio` con el argumento pedido |
| "Trae también los libros del autor" | Dentro de `autor { ... }` agrega `libros { titulo }` (relación anidada) |

Como todo se resuelve dinámicamente con los **resolvers**, no hace falta reiniciar el
servidor para estos cambios: solo se edita la consulta (query) desde Apollo Sandbox.

---

## 6. Notas técnicas

- Se usó `@apollo/server@5` (versión vigente y soportada) junto con `graphql@16`,
  que es la versión peer-compatible requerida por Apollo Server 5.
- Los datos viven en arreglos de JavaScript en memoria (`src/data.js`), tal como
  permite la consigna ("JSON, arreglos o base de datos"). Se pueden reemplazar
  fácilmente por una base de datos real (por ejemplo PostgreSQL con Prisma) sin
  tocar el schema, solo cambiando los resolvers.
- Las relaciones Autor↔Libro se resuelven con **resolvers de campo**
  (`Autor.libros` y `Libro.autor`), que es el patrón estándar en GraphQL para
  entidades relacionadas.
