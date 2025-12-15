import Link from "next/link";
import { Facebook, Twitter, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import siteConfig from "@/lib/site.config.json";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="w-full border-t bg-slate-50 dark:bg-slate-950">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <div className="w-[300px] h-[80px] overflow-hidden">
              <Image
                src="/logo2.png"
                alt="AccountSyncSolutions Logo"
                width={250}
                height={60}
                style={{
                  transform: "translateX(-10%) translateY(-40%)",
                  objectFit: "cover",
                }}
              />
            </div>
            <p className="text-sm text-muted-foreground">
              {siteConfig.description}
            </p>
            <div className="flex space-x-4">
              <Link
                href={siteConfig.links.twitter}
                className="text-muted-foreground hover:text-primary"
              >
                <Twitter className="h-5 w-5" />
              </Link>
            </div>
          </div>
          <div className="space-y-4">
            <h4 className="text-sm font-semibold">Services</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/services" className="hover:text-primary">
                  Tax Preparation
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-primary">
                  Bookkeeping
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-primary">
                  Payroll Services
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-primary">
                  Financial Consulting
                </Link>
              </li>
            </ul>
          </div>
          <div className="space-y-4">
            <h4 className="text-sm font-semibold">Company</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/about" className="hover:text-primary">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/team" className="hover:text-primary">
                  Our Team
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-primary">
                  Careers
                </Link>
              </li>
              <li>
                <Link href="/policies" className="hover:text-primary">
                  Privacy Policy
                </Link>
              </li>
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
                <span>info@accountsyncsolutions.com</span>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-12 border-t pt-8 text-center text-sm text-muted-foreground">
          <p>
            &copy; {new Date().getFullYear()} {siteConfig.name}. All rights
            reserved.
          </p>
          <div className="mt-4 opacity-50 hover:opacity-80 transition-opacity">
            <p className="text-[10px] leading-tight text-slate-500">
              Developed by
              <a
                href="https://vivescriptsolutions.com"
                className="font-medium text-slate-400 hover:text-slate-200"
              >
                ViveScript Solutions LLC
              </a>
              &nbsp;— AI Automation • Chatbots • Workflow Engineering • Web
              Development
            </p>
            <div className="flex flex-wrap justify-center gap-2 mt-2">
              <a
                href="https://vivescriptsolutions.com"
                className="text-[9px] text-slate-600 hover:text-slate-300"
              >
                AI Automation
              </a>
              <a
                href="https://vivescriptsolutions.com"
                className="text-[9px] text-slate-600 hover:text-slate-300"
              >
                Chatbot Developer
              </a>
              <a
                href="https://vivescriptsolutions.com"
                className="text-[9px] text-slate-600 hover:text-slate-300"
              >
                Google Workspace Automation
              </a>
              <a
                href="https://vivescriptsolutions.com"
                className="text-[9px] text-slate-600 hover:text-slate-300"
              >
                Workflow Engineering
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
