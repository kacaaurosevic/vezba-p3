import { integer, pgTable, timestamp, uuid, varchar  } from "drizzle-orm/pg-core";

export const subjects = pgTable("subjects", {
    id: uuid("id").primaryKey().defaultRandom(),
    name: varchar("name", { length: 150 }).notNull(),
    createdAt: timestamp("created_at").defaultNow(),
});

export const books = pgTable("books", {
    id: uuid("id").primaryKey().defaultRandom(),
    title: varchar("title", { length: 200}).notNull(),
    year: integer("year"),
    author: varchar("author", { length: 150}).notNull(),
     publisher: varchar("publisher", {length: 100}).notNull(),
    pages: integer("pages"),
});

export const reviews= pgTable("reviews", {
    id: uuid("id").primaryKey().defaultRandom(),
    text: varchar("text", {length:500}).notNull(),
    bookId: uuid("book_id").references(()=>books.id).notNull(),
});

export const movies= pgTable("movies" , {
    id: uuid("id").primaryKey().defaultRandom(),
    name: varchar("name", {length: 200}).notNull(),
    director: varchar("director", {length: 150}).notNull(),
})