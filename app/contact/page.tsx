import PageHeader from "@/components/PageHeader";
import ContactForm from "@/components/ContactForm";
import { Mail, MapPin, Phone } from "lucide-react";

export default function ContactPage() {
    return (
        <div className="flex flex-col min-h-screen content-center">
            <PageHeader
                title="Contact Us"
                description="Get in touch with us for a consultation or quote."
            />
            <section className="container py-12 px-4 md:px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    <div className="space-y-8">
                        <div>
                            <h2 className="text-2xl font-bold mb-4">Contact Information</h2>
                            <p className="text-muted-foreground">
                                Ready to take your business to the next level? Reach out to us via phone, email, or visit our office.
                            </p>
                        </div>
                        <div className="space-y-4">
                            <div className="flex items-center gap-4">
                                <MapPin className="h-6 w-6 text-primary" />
                                <div>
                                    <p className="font-semibold">Office Address</p>
                                    <p className="text-muted-foreground">123 Business Rd, Finance City, FC 12345</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <Phone className="h-6 w-6 text-primary" />
                                <div>
                                    <p className="font-semibold">Phone</p>
                                    <p className="text-muted-foreground">+1 (555) 123-4567</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <Mail className="h-6 w-6 text-primary" />
                                <div>
                                    <p className="font-semibold">Email</p>
                                    <p className="text-muted-foreground">info@cloudeaccounting.com</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div>
                        <ContactForm />
                    </div>
                </div>
            </section>
        </div>
    );
}
