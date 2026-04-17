import { Resend } from 'resend';
import { NextResponse } from 'next/server';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const { name, email, phone, company, message } = await request.json();

    const { data, error } = await resend.emails.send({
      from: 'Gabriel Digital <onboarding@resend.dev>',
      to: ['blohmremus@gmail.com'],
      subject: `Neue Terminanfrage von ${name}`,
      html: `
        <h2>Neue Terminanfrage über die Website</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>E-Mail:</strong> ${email}</p>
        <p><strong>Telefon:</strong> ${phone || 'Nicht angegeben'}</p>
        <p><strong>Unternehmen:</strong> ${company || 'Nicht angegeben'}</p>
        <h3>Nachricht:</h3>
        <p>${message}</p>
      `,
    });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json({ success: true, data });
  } catch (error) {
    return NextResponse.json(
      { error: 'Fehler beim Senden der Nachricht' },
      { status: 500 }
    );
  }
}
