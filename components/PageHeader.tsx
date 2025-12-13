
export default function PageHeader({ title, description }: { title: string; description: string }) {
    return (
        <section className="bg-slate-50 border-b py-12 md:py-24">
            <div className="container px-4 md:px-6">
                <div className="max-w-2xl space-y-4">
                    <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-primary">{title}</h1>
                    <p className="text-muted-foreground md:text-xl">{description}</p>
                </div>
            </div>
        </section>
    )
}
