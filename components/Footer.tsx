
import Link from "next/link"
import { Facebook, Twitter, Linkedin, Mail, MapPin, Phone } from "lucide-react"

export default function Footer() {
    return (
        <footer className="w-full border-t bg-slate-50 dark:bg-slate-950">
            <div className="container mx-auto px-4 py-12 md:py-16">
                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
                    <div className="space-y-4">
                        <h3 className="text-lg font-bold text-primary">Cloude Accounting</h3>
                        <p className="text-sm text-muted-foreground">
                            Professional accounting services tailored for your business growth. Reliable, accurate, and efficient.
                        </p>
                        <div className="flex space-x-4">
                            <Link href="#" className="text-muted-foreground hover:text-primary">
                                <Facebook className="h-5 w-5" />
                            </Link>
                            <Link href="#" className="text-muted-foreground hover:text-primary">
                                <Linkedin className="h-5 w-5" />
                            </Link>
                            <Link href="#" className="text-muted-foreground hover:text-primary">
                                <Twitter className="h-5 w-5" />
                            </Link>
                        </div>
                    </div>
                    <div className="space-y-4">
                        <h4 className="text-sm font-semibold">Services</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li><Link href="/services" className="hover:text-primary">Tax Preparation</Link></li>
                            <li><Link href="/services" className="hover:text-primary">Bookkeeping</Link></li>
                            <li><Link href="/services" className="hover:text-primary">Payroll Services</Link></li>
                            <li><Link href="/services" className="hover:text-primary">Financial Consulting</Link></li>
                        </ul>
                    </div>
                    <div className="space-y-4">
                        <h4 className="text-sm font-semibold">Company</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li><Link href="/about" className="hover:text-primary">About Us</Link></li>
                            <li><Link href="/team" className="hover:text-primary">Our Team</Link></li>
                            <li><Link href="/contact" className="hover:text-primary">Careers</Link></li>
                            <li><Link href="/policies" className="hover:text-primary">Privacy Policy</Link></li>
                        </ul>
                    </div>
                    <div className="space-y-4">
                        <h4 className="text-sm font-semibold">Contact</h4>
                        <div className="space-y-2 text-sm text-muted-foreground">
                            <div className="flex items-center gap-2">
                                <MapPin className="h-4 w-4" />
                                <span>123 Business Rd, Finance City</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Phone className="h-4 w-4" />
                                <span>+1 (555) 123-4567</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Mail className="h-4 w-4" />
                                <span>info@cloudeaccounting.com</span>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="mt-12 border-t pt-8 text-center text-sm text-muted-foreground">
                    <p>&copy; {new Date().getFullYear()} Cloude Accounting. All rights reserved.</p>
                </div>
            </div>
        </footer>
    )
}
