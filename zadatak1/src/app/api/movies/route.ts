import {NextResponse} from "next/server";
import {db} from "@/db";
import {movies} from "@/db/schema";

export async function GET(){

    try{
        const data= await db.select().from(movies);
        return NextResponse.json(data, {status: 200});
    }catch{
        return NextResponse.json({error:" Greska pri ucitavanju filmova"},
             {status:500});
    }

}