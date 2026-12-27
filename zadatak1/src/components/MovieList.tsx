"use client";

import {useEffect, useState} from "react";
import MovieCard from "./MovieCard";

type Movie = { id: string; name: string; director: string};

export default function MovieList() {
    const [movies, setMovies] = useState<Movie[]>([]);
    const [error, setError] = useState("");

    const handleFetch = async () => {
        try {
            const res = await fetch("/api/movies");
            const data = await res.json();

            if(!res.ok){
                setError(data.error);
                return;
            }

            setMovies(data);
        } catch {
            setError("Server nije dostupan");
        }
    }

    const handleDelete = async (id: string) =>{
        try{
            const res= await fetch(`/api/movies/${id}`, {method: "DELETE"});
            const data = await res.json();

            if(!res.ok){
                setError(data.error);
                return;
            }
            setMovies((prev) => prev.filter ((movie)=> movie.id !==id));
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
    {movies.map((movie) => (
      <MovieCard
        key={movie.id}
        id={movie.id}
        name={movie.name}
        director={movie.director}
        onDelete={handleDelete}
      />
    ))}
  </div>
);
}
