
"use client"

import { motion } from "framer-motion"

export default function PageHeader({ title, description }: { title: string; description: string }) {
    return (
        <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-slate-50 border-b py-12 md:py-24"
        >
            <div className="container px-4 md:px-6">
                <div className="max-w-2xl space-y-4">
                    <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-primary">{title}</h1>
                    <p className="text-muted-foreground md:text-xl">{description}</p>
                </div>
            </div>
        </motion.section>
    )
}
