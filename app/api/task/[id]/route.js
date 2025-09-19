import { PrismaClient } from "@prisma/client";
import { NextResponse } from "next/server";


const prisma = new PrismaClient()

export async function GET({params}) {
    let {id} = await params;
    let res = await prisma.task.findUnique({where:{id:Number(id)}});
    return NextResponse.json(res,{status:200});
}

export async function DELETE(req,{params}) {
    let {id} = await params;
    let res = await prisma.task.delete({where:{id:Number(id)}});
    return NextResponse.json(res,{status:200});
}

export async function PATCH(req,{params}) {
    let {id} = await params;
    let {name,task,done} = await req.json()
    let res = await prisma.task.update({where:{id:Number(id)},data:{name,task,done}});
    return NextResponse.json(res,{status:200});
}