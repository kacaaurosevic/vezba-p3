import {NextResponse} from "next/server";
import {db} from "@/db";
import {reviews} from "@/db/schema";

export async function GET(){
    try{
        const data= await db.select().from(reviews);
        return NextResponse.json(data, {status:200});
        }catch{
            return NextResponse.json({error:"Doslo je do greske"},
                {status:500})
            }
        
}