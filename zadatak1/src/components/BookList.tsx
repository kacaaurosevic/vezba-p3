"use client";

import {useEffect, useState} from "react";
import BookCard from "./BookCard";

type Book = { id: string; title: string; author: string};

export default function BookList() {
    const [books, setBooks] = useState<Book[]>([]);
    const [error, setError] = useState("");

    const handleFetch = async () => {
        try {
            const res = await fetch("/api/books");
            const data = await res.json();

            if(!res.ok){
                setError(data.error);
                return;
            }

            setBooks(data);
        } catch {
            setError("Server nije dostupan");
        }
    }

    const handleDelete = async (id: string) =>{
        try{
            const res= await fetch(`/api/books/${id}`, {method: "DELETE"});
            const data = await res.json();

            if(!res.ok){
                setError(data.error);
                return;
            }
            setBooks((prev) => prev.filter ((book)=> book.id !==id));
        }catch{
            setError("Server nije dostupan");
        }
    }

    useEffect(() => {
        handleFetch();
    }, []);

    return (
        <div>
            {error && <p>{error}</p>}
            {books.map((book) => (
                <BookCard
                    key={book.id}
                    id={book.id}
                    title={book.title}
                    author={book.author}
                    onDelete={handleDelete}
                    />
                ))}
        </div>
    );
}

