import PageHeader from "@/components/PageHeader";

export default function AboutPage() {
    return (
        <div className="flex flex-col min-h-screen">
            <PageHeader
                title="About Us"
                description="We are a dedicated team of financial experts committed to your success."
            />
            <section className="container py-12 px-4 md:px-6">
                <div className="prose max-w-3xl mx-auto">
                    <p className="text-lg text-muted-foreground">
                        AccountSyncSolutions was founded with a mission to simplify financial management for businesses of all sizes.
                        We believe that accurate accounting is the backbone of any successful enterprise.
                    </p>
                    <p className="mt-4 text-muted-foreground">
                        Our team consists of certified chartered accountants, tax strategists, and business advisors who bring
                        decades of combined experience to the table. We leverage the latest cloud technology to provide real-time
                        insights and streamlined services.
                    </p>
                </div>
            </section>
        </div>
    );
}
