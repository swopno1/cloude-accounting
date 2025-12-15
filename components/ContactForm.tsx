'use client'

import { useState } from 'react'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { sendEmail } from "@/app/actions/sendEmail"
import { motion } from "framer-motion"

export default function ContactForm() {
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

    async function handleSubmit(formData: FormData) {
        setStatus('loading');
        const result = await sendEmail(formData);
        if (result.success) {
            setStatus('success');
        } else {
            setStatus('error');
        }
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-card text-card-foreground p-6 rounded-lg border shadow-sm max-w-md mx-auto"
        >
            <h3 className="text-xl font-bold mb-4">Send us a message</h3>
            {status === 'success' ? (
                <div className="text-green-600 bg-green-50 p-4 rounded-md">
                    Thank you for your message! We will get back to you soon.
                </div>
            ) : (
                <form action={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="name">Name</Label>
                        <Input id="name" name="name" placeholder="John Doe" required />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input id="email" name="email" type="email" placeholder="john@example.com" required />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="message">Message</Label>
                        <Textarea id="message" name="message" placeholder="How can we help you?" required />
                    </div>
                    <Button type="submit" className="w-full" disabled={status === 'loading'}>
                        {status === 'loading' ? 'Sending...' : 'Send Message'}
                    </Button>
                    {status === 'error' && (
                        <p className="text-red-500 text-sm">Something went wrong. Please try again.</p>
                    )}
                </form>
            )}
        </motion.div>
    )
}
