import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

console.log("🔥 CONTACT ROUTE FILE LOADED");

export async function POST(request: Request) {
    console.log("🔥 CONTACT POST CALLED");

    try {
        console.log("EMAIL_USER:", process.env.EMAIL_USER);
        console.log("EMAIL_PASS exists:", !!process.env.EMAIL_PASS);
        console.log("EMAIL_PASS length:", process.env.EMAIL_PASS?.length);
        const body = await request.json();

        const { name, email, subject, message } = body;

        // Basic validation
        if (!name || !email || !subject || !message) {
            return NextResponse.json(
                {
                    success: false,
                    message: "All fields are required.",
                },
                {
                    status: 400,
                }
            );
        }



        // Create Gmail transporter
        const transporter = nodemailer.createTransport({
            host: "smtp.gmail.com",
            port: 465,
            secure: true,
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS,
            },
        });

        await transporter.verify();

        console.log("✅ Gmail SMTP authentication successful");

        // Send email
        await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to: process.env.EMAIL_USER,

            // When you click Reply, it will reply to the person
            // who submitted the contact form.
            replyTo: email,

            subject: `Portfolio Contact: ${subject}`,

            text: `
New message from your portfolio.

Name: ${name}
Email: ${email}
Subject: ${subject}

Message:
${message}
      `,

            html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6;">
          <h2>New Portfolio Contact Message</h2>

          <p>
            <strong>Name:</strong>
            ${name}
          </p>

          <p>
            <strong>Email:</strong>
            ${email}
          </p>

          <p>
            <strong>Subject:</strong>
            ${subject}
          </p>

          <hr />

          <p>
            <strong>Message:</strong>
          </p>

          <p>
            ${message.replace(/\n/g, "<br />")}
          </p>
        </div>
      `,
        });

        return NextResponse.json(
            {
                success: true,
                message: "Message sent successfully.",
            },
            {
                status: 200,
            }
        );
    } catch (error) {
        console.error("Contact form error:", error);

        return NextResponse.json(
            {
                success: false,
                message: "Failed to send message.",
            },
            {
                status: 500,
            }
        );
    }
}