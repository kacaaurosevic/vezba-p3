import { NextResponse } from "next/server";
import {db} from "@/db";
import {books} from "@/db/schema";

export async function GET() {
    try{
        const data = await db.select().from(books);
        return NextResponse.json(data, { status: 200});
    }catch{
        return NextResponse.json ({ error: "Greska pri ucitavanju"}, 
            {status: 500});
    }
    
}