
"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Building2, Calculator, FileText, PieChart } from "lucide-react"
import { motion } from "framer-motion"

export default function Features() {
    const features = [
        {
            title: "Tax Preparation",
            description: "Accurate and timely tax filing for individuals and businesses, maximizing your returns.",
            icon: Calculator,
        },
        {
            title: "Bookkeeping",
            description: "Comprehensive bookkeeping services to keep your financial records organized and up-to-date.",
            icon: FileText,
        },
        {
            title: "Financial Audits",
            description: "Thorough financial audits to ensure compliance and transparency in your business operations.",
            icon: Building2,
        },
        {
            title: "Business Advisory",
            description: "Strategic advice to help you make informed decisions and achieve your business goals.",
            icon: PieChart,
        },
    ]

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.5,
            },
        },
    };

    return (
        <section className="w-full py-12 md:py-24 lg:py-32 bg-white dark:bg-slate-950">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="container px-4 md:px-6"
            >
                <div className="flex flex-col items-center justify-center space-y-4 text-center">
                    <div className="space-y-2">
                        <h2 className="text-3xl font-bold tracking-tighter md:text-4xl text-primary">Our Core Services</h2>
                        <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                            We provide a full suite of accounting and financial services designed to meet the unique needs of your business.
                        </p>
                    </div>
                </div>
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="mx-auto grid max-w-5xl grid-cols-1 gap-6 py-12 md:grid-cols-2 lg:grid-cols-4"
                >
                    {features.map((feature, index) => (
                        <motion.div key={index} variants={itemVariants}>
                            <Card className="transition-all transform hover:shadow-lg hover:scale-105 border-primary/20 hover:border-primary/50 h-full">
                                <CardHeader>
                                    <feature.icon className="h-12 w-12 text-primary mb-2" />
                                    <CardTitle>{feature.title}</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <CardDescription>{feature.description}</CardDescription>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </motion.div>
            </motion.div>
        </section>
    )
}
