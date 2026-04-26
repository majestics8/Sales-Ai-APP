import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const { to_name, to_email, subject, message, campaign_name } = await request.json();

    if (!to_email || !subject || !message) {
      return NextResponse.json({ error: 'Missing required fields: to_email, subject, message' }, { status: 400 });
    }

    const serviceId = process.env.EMAILJS_SERVICE_ID;
    const templateId = process.env.EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.EMAILJS_PUBLIC_KEY;
    const privateKey = process.env.EMAILJS_PRIVATE_KEY;

    if (!serviceId || !templateId || !publicKey) {
      return NextResponse.json(
        { error: 'EmailJS credentials are not configured. Please set EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, and EMAILJS_PUBLIC_KEY in .env.local.' },
        { status: 500 }
      );
    }

    // Parse multiple comma-separated emails
    const emails = to_email.split(',').map(email => email.trim()).filter(Boolean);

    // Call the EmailJS REST API concurrently for all emails
    const emailPromises = emails.map(email => 
        fetch('https://api.emailjs.com/api/v1.0/email/send', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            service_id: serviceId,
            template_id: templateId,
            user_id: publicKey,
            accessToken: privateKey,
            template_params: {
              to_name: to_name || 'Valued Customer',
              name: to_name || 'Valued Customer',
              to_email: email,
              email: email,
              subject: subject,
              title: subject,
              message: message,
              campaign_name: campaign_name || 'Campaign',
            },
          }),
        })
    );

    const responses = await Promise.all(emailPromises);

    // Check if any requests failed
    for (const emailjsResponse of responses) {
        if (!emailjsResponse.ok) {
          const errorText = await emailjsResponse.text();
          console.error('EmailJS API Error:', errorText);
          return NextResponse.json({ error: `EmailJS error: ${errorText}` }, { status: emailjsResponse.status });
        }
    }

    return NextResponse.json({ success: true, message: `Successfully sent to ${emails.length} recipient(s)!` });
  } catch (error) {
    console.error('Send Email Error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
