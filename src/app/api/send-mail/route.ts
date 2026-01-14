import nodemailer from "nodemailer";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    console.log("API ÇALIŞTI");

    console.log("ENV KONTROL:", {
      user: process.env.GMAIL_USER,
      passVarMi: !!process.env.GMAIL_PASS,
    });

    const { name, email, message } = await req.json();

    console.log("FORM DATA:", { name, email, message });

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_PASS,
      },
    });

    console.log("TRANSPORTER OLUŞTU");

    await transporter.sendMail({
      from: `"Web Sitesi" <${process.env.GMAIL_USER}>`,
      to: process.env.GMAIL_USER,
      subject: "Yeni İletişim Mesajı",
      text: `
        İsim: ${name}
        Email: ${email}
        Mesaj: ${message}
      `,
    });

    console.log("MAIL GÖNDERİLDİ");

    return NextResponse.json({ success: true });

  } catch (error) {
    console.error("MAIL HATASI:", error);
    return NextResponse.json({ success: false }, { status: 500 });
  }
}
