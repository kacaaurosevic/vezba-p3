import {NextResponse} from "next/server";
import {db} from "@/db";
import {movies} from "@/db/schema";

export async function GET(){

    try{
        const data= await db.select().from(movies);
        return NextResponse.json(data, {status: 200});
    }catch{
        return NextResponse.json({error:"Greska pri ucitavanju filmova"},
             {status:500});
    }

}

export async function POST (req: Request){
    try{
        const { name, director} = await req.json();

        if (!name || !director) {
            return NextResponse.json({error: "Nedostaju podaci"}, 
                { status: 400});
        }

        const [created]=await db.insert(movies).values({name, director})
        .returning();
        return NextResponse.json(created, {status: 201});
    }catch{
        return NextResponse.json({error: "Greska pri cuvanju"}, 
            {status:500})
    }
}