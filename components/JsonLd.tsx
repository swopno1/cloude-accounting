
export default function JsonLd() {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "AccountingService",
        "name": "AccountSyncSolutions",
        "image": "https://cloudeaccounting.com/hero.png",
        "@id": "https://cloudeaccounting.com",
        "url": "https://cloudeaccounting.com",
        "telephone": "+1-555-123-4567",
        "email": "info@cloudeaccounting.com",
        "address": {
            "@type": "PostalAddress",
            "streetAddress": "123 Business Rd",
            "addressLocality": "Finance City",
            "addressRegion": "FC",
            "postalCode": "12345",
            "addressCountry": "US"
        },
        "openingHoursSpecification": {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": [
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday",
                "Friday"
            ],
            "opens": "09:00",
            "closes": "17:00"
        },
        "priceRange": "$$$"
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
    );
}
