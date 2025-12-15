'use server'

import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendEmail(formData: FormData) {
    const name = formData.get('name') as string;
    const email = formData.get('email') as string;
    const message = formData.get('message') as string;

    if (!name || !email || !message) {
        return { error: 'Please fill in all fields' };
    }

    try {
        const data = await resend.emails.send({
            from: 'AccountSyncSolutions <onboarding@resend.dev>', // Free tier domain
            to: ['delivered@resend.dev'], // Send to myself/verified email in free tier
            subject: `New Contact Form Submission from ${name}`,
            text: `Name: ${name}\nEmail: ${email}\nMessage: ${message}`,
        });

        return { success: true, data };
    } catch (error) {
        return { error: 'Failed to send email' };
    }
}
