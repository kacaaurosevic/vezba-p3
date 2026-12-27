type Props = {
    id: string;
    title: string;
    author: string;
    onDelete: (id: string) => void;
};

export default function BookCard({ id, title, author, onDelete}: Props) {
    return (
        <div>
            <h3> {title}</h3>
            <p>{author}</p>
            <button onClick={() => onDelete(id)}> Obrisi</button>
            </div>
    );
}