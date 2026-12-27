type Props ={
    id: string;
    name: string;
    director: string;
    onDelete: (id: string) => void;
};

export default function MovieCard({ id, name, director, onDelete}: Props){
    return (
         <div>
            <h3> {name}</h3>
            <p>{director}</p>
            <button onClick={() => onDelete(id)}> Obrisi</button>
            </div>
    )
}