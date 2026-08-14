import { NextResponse } from 'next/server'; import { prisma } from '@/lib/prisma';
export const dynamic='force-dynamic';
export async function GET(_:Request,{params}:{params:{id:string}}){const link=await prisma.trackingLink.findUnique({where:{id:params.id},include:{campaign:true,_count:{select:{clicks:true}},clicks:{select:{anonymousVisitorId:true,clickedAt:true,deviceType:true},orderBy:{clickedAt:'desc'},take:100}}});return link?NextResponse.json(link):NextResponse.json({error:'Not found'},{status:404})}
export async function PATCH(request:Request,{params}:{params:{id:string}}){const data=await request.json();return NextResponse.json(await prisma.trackingLink.update({where:{id:params.id},data:{status:data.status}}))}
export async function DELETE(_:Request,{params}:{params:{id:string}}){await prisma.trackingLink.delete({where:{id:params.id}});return new NextResponse(null,{status:204})}
