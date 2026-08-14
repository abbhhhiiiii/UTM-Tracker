import { NextResponse } from 'next/server'; import { prisma } from '@/lib/prisma';
export const dynamic='force-dynamic';
export async function GET(_:Request,{params}:{params:{id:string}}){const campaign=await prisma.campaign.findUnique({where:{id:params.id},include:{links:{include:{_count:{select:{clicks:true}},clicks:{select:{anonymousVisitorId:true}}}}}});return campaign?NextResponse.json(campaign):NextResponse.json({error:'Not found'},{status:404})}
export async function PATCH(req:Request,{params}:{params:{id:string}}){return NextResponse.json(await prisma.campaign.update({where:{id:params.id},data:await req.json()}))}
export async function DELETE(_:Request,{params}:{params:{id:string}}){await prisma.campaign.delete({where:{id:params.id}});return new NextResponse(null,{status:204})}
