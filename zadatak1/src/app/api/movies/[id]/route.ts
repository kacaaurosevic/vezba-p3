import {eq} from "drizzle-orm";
import {NextResponse} from"next/server";
import {db} from "@/db";
import {movies} from "@/db/schema";

export async function DELETE(
    _req: Request,
    { params}: {params: Promise<{id: string}>}
){
    try{
        const {id} = await params;
        const deleted= await db.delete(movies).where(eq(movies.id, id)).returning();

        if (deleted.length===0){
            return NextResponse.json({error: "Film nije pronadjen"},
                {status: 404});
        }
        return NextResponse.json({message: "Film je obrisan"},
            {status: 200});

    }catch{
        return NextResponse.json({error: "Greska pri brisanju filma"},
            {status: 500});
    }
}