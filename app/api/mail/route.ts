import sendMail from "@/app/components/js/sendMail";
import { NextResponse } from "next/server";

export const POST = async (req: Request) => {
  try {
    const body = await req.json();

    const sent = await sendMail(body);
    if (!sent) throw new Error();

    return new NextResponse(JSON.stringify({ message: "Sent" }), {
      status: 200,
    });
  } catch (error) {
    console.log(error);

    return new NextResponse(
      JSON.stringify({ message: "Mail sending failed" }),
      {
        status: 401,
      }
    );
  }
};
