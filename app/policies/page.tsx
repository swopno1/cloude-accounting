import PageHeader from "@/components/PageHeader";

export default function PoliciesPage() {
    return (
        <div className="flex flex-col min-h-screen">
            <PageHeader
                title="Privacy Policy & Terms"
                description="Our commitment to your privacy and security."
            />
            <section className="container py-12 px-4 md:px-6">
                <div className="prose max-w-3xl mx-auto space-y-8">
                    <div>
                        <h2 className="text-2xl font-bold mb-4">Privacy Policy</h2>
                        <p className="text-muted-foreground">
                            At AccountSyncSolutions, we take your privacy seriously. This Privacy Policy explains how we collect, use,
                            and protect your personal information.
                        </p>
                        <h3 className="text-xl font-semibold mt-4 mb-2">Information We Collect</h3>
                        <p className="text-muted-foreground">
                            We collect information you provide directly to us, such as when you fill out a contact form, request a quote,
                            or sign up for our services. This may include your name, email address, phone number, and business details.
                        </p>
                        <h3 className="text-xl font-semibold mt-4 mb-2">How We Use Your Information</h3>
                        <p className="text-muted-foreground">
                            We use your information to provide our accounting services, communicate with you, and improve our website.
                            We do not sell your personal information to third parties.
                        </p>
                    </div>
                    <hr />
                    <div>
                        <h2 className="text-2xl font-bold mb-4">Terms of Service</h2>
                        <p className="text-muted-foreground">
                            By accessing or using our website, you agree to be bound by these Terms of Service.
                        </p>
                        <h3 className="text-xl font-semibold mt-4 mb-2">Services</h3>
                        <p className="text-muted-foreground">
                            AccountSyncSolutions provides professional accounting and financial services. Specific terms of engagement
                            will be outlined in a separate agreement for clients.
                        </p>
                        <h3 className="text-xl font-semibold mt-4 mb-2">Intellectual Property</h3>
                        <p className="text-muted-foreground">
                            The content on this website, including text, graphics, and logos, is the property of AccountSyncSolutions
                            and is protected by copyright laws.
                        </p>
                    </div>
                </div>
            </section>
        </div>
    );
}
