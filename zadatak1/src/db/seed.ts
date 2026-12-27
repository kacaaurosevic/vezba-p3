import "dotenv/config";
import {db} from "./index";
import {movies} from "./schema";


await db.insert(movies).values([
    {name: "Maratonci", director: "Slobodan Sijan"},
    {name: "Avatar", director: "James Cameron"},
]).onConflictDoNothing();

process.exit(0);