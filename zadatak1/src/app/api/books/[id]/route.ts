import {eq} from "drizzle-orm";
import {NextResponse} from"next/server";
import {db} from "@/db";
import {books} from "@/db/schema";

export async function DELETE(
    _req: Request,
    { params}: {params: Promise<{id: string}>}
){
    try{
        const {id} = await params;
        const deleted= await db.delete(books).where(eq(books.id, id)).returning();

        if (deleted.length===0){
            return NextResponse.json({error: "Knjiga nije pronadjena"},
                {status: 404});
        }
        return NextResponse.json({message: "Knjiga je obrisana"},
            {status: 200});

    }catch{
        return NextResponse.json({error: "Greska pri brisanju"},
            {status: 500});
    }
}