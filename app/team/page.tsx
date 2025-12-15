import PageHeader from "@/components/PageHeader";

// Placeholder for team data. ideally would have images.
const team = [
  {
    name: "Shibley Rezwan",
    role: "Consultant @ AccountSync Solutions",
    bio: "Shibley brings strategic expertise in accounting solutions and financial consulting.",
    image: null,
  },
  {
    name: "Md. Koranaj Akanda",
    role: "Consultant @ AccountSync Solutions",
    bio: "Md. Koranaj specializes in comprehensive accounting systems and financial management.",
    image: "/Md Koranaj Akanda.jpeg",
  },
  {
    name: "Bipu Hossain",
    role: "Consultant @ AccountSync Solutions",
    bio: "Bipu has extensive experience in accounting operations and client success.",
    image: "/Bipu Hossain.jpeg",
  },
];

export default function TeamPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <PageHeader
        title="Our Team"
        description="Meet the experts behind Cloude Accounting."
      />
      <section className="container py-12 px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {team.map((member, index) => (
            <div
              key={index}
              className="flex flex-col items-center text-center p-6 border rounded-lg bg-card text-card-foreground shadow-sm"
            >
              <div className="w-24 h-24 rounded-full bg-slate-200 mb-4 flex items-center justify-center text-2xl font-bold text-slate-500">
                {member.image ? (
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-24 h-24 rounded-full object-cover"
                  />
                ) : (
                  member.name.charAt(0)
                )}
              </div>
              <h3 className="text-xl font-bold">{member.name}</h3>
              <p className="text-primary font-medium mb-2">{member.role}</p>
              <p className="text-muted-foreground">{member.bio}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
