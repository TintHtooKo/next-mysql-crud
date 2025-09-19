import { PrismaClient } from "@prisma/client";
import { NextResponse } from "next/server";


const prisma = new PrismaClient();

export async function GET(){
    let res = await prisma.task.findMany();
    return NextResponse.json(res,{status:200});
}

export async function POST(req) {
    let {name,task,done} = await req.json()
    let res = await prisma.task.create({data:{name,task,done}});
    return NextResponse.json(res,{status:200});
}