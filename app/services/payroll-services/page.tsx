import PageHeader from "@/components/PageHeader";

export default function PayrollServicesPage() {
    return (
        <div className="flex flex-col min-h-screen">
            <PageHeader
                title="Payroll Services"
                description="Automated payroll solutions to ensure your employees are paid on time and taxes are filed correctly."
            />
            <section className="container py-12 px-4 md:px-6">
                {/* Add more content here if needed */}
            </section>
        </div>
    );
}
