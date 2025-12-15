import PageHeader from "@/components/PageHeader";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import Link from "next/link";

const services = [
    {
        title: "Tax Preparation & Planning",
        description: "Maximize your deductions and ensure compliance with our expert tax services for individuals and corporations.",
        href: "/services/tax-preparation-planning"
    },
    {
        title: "Cloud Bookkeeping",
        description: "Real-time financial tracking using the latest cloud accounting software (Xero, QuickBooks, FreshBooks).",
        href: "/services/cloud-bookkeeping"
    },
    {
        title: "Payroll Services",
        description: "Automated payroll solutions to ensure your employees are paid on time and taxes are filed correctly.",
        href: "/services/payroll-services"
    },
    {
        title: "Financial Audits",
        description: "Comprehensive audits to verify the accuracy of your financial statements and internal controls.",
        href: "/services/financial-audits"
    },
    {
        title: "Business Incorporation",
        description: "Assistance with business registration, structure selection, and initial setup.",
        href: "/services/business-incorporation"
    },
    {
        title: "CFO Advisory",
        description: "Strategic financial guidance to help you scale your business and improve profitability.",
        href: "/services/cfo-advisory"
    }
];

export default function ServicesPage() {
    return (
        <div className="flex flex-col min-h-screen">
            <PageHeader
                title="Our Services"
                description="Comprehensive accounting solutions tailored to your business needs."
            />
            <section className="container py-12 px-4 md:px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {services.map((service, index) => (
                        <Link href={service.href} key={index} className="flex">
                            <Card className="hover:shadow-md transition-shadow w-full">
                                <CardHeader>
                                    <CardTitle className="text-primary">{service.title}</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <CardDescription className="text-base">{service.description}</CardDescription>
                                </CardContent>
                            </Card>
                        </Link>
                    ))}
                </div>
            </section>
        </div>
    );
}
