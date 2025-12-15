import PageHeader from "@/components/PageHeader";

export default function CloudBookkeepingPage() {
    return (
        <div className="flex flex-col min-h-screen">
            <PageHeader
                title="Cloud Bookkeeping"
                description="Real-time financial tracking using the latest cloud accounting software (Xero, QuickBooks, FreshBooks)."
            />
            <section className="container py-12 px-4 md:px-6">
                {/* Add more content here if needed */}
            </section>
        </div>
    );
}
