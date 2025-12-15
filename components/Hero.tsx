
"use client"

import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { motion } from "framer-motion"

export default function Hero() {
    return (
        <section className="relative w-full overflow-hidden bg-slate-50 py-12 md:py-24 lg:py-32 xl:py-48">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="container px-4 md:px-6"
            >
                <div className="grid gap-6 lg:grid-cols-[1fr_550px] lg:gap-12 xl:grid-cols-[1fr_650px]">
                    <div className="flex flex-col justify-center space-y-4">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className="space-y-2"
                        >
                            <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none text-primary">
                                Expert Accounting Solutions for Your Business Growth
                            </h1>
                            <p className="max-w-[600px] text-muted-foreground md:text-xl">
                                We handle the numbers so you can focus on what you do best. Professional bookkeeping, tax preparation, and financial consulting tailored to you.
                            </p>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.4 }}
                            className="flex flex-col gap-2 min-[400px]:flex-row"
                        >
                            <Button size="lg" className="gap-2" asChild>
                                <Link href="/contact">
                                    Get a Free Consultation <ArrowRight className="h-4 w-4" />
                                </Link>
                            </Button>
                            <Button size="lg" variant="outline" asChild>
                                <Link href="/services">
                                    Explore Services
                                </Link>
                            </Button>
                        </motion.div>
                    </div>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.6 }}
                        className="mx-auto aspect-video w-full max-w-[650px] overflow-hidden rounded-xl object-cover object-center sm:w-full lg:order-last lg:aspect-square shadow-2xl"
                    >
                        <Image
                            src="/hero.png"
                            alt="Professional Accounting Team"
                            width={800}
                            height={600}
                            className="w-full h-full object-cover"
                            priority
                        />
                    </motion.div>
                </div>
            </motion.div>
        </section>
    )
}
