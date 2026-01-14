const languages = [
    { name: "Azerbaijani", level: 100, label: "Native" },
    { name: "Turkish", level: 90, label: "Professional" },
    { name: "English", level: 60, label: "Intermediate" },
];

const education = [
    {
        school: "Azerbaijan University of Cooperation",
        degree: "Master's in Business Organization and Management",
        year: "In Progress"
    },
    {
        school: "Sumgayit State University",
        degree: "Bachelor of Engineering (Oil and Gas)",
        year: "2018 – 2022"
    }
];

const certificates = [
    { name: "Frontend Developer (React)", iso: "VABISS", date: "July 2024 – Aug 2024" },
    { name: "Frontend Developer (React)", iso: "VABISS", date: "Jan 2024 – Feb 2024" },
    { name: "Responsive Web Design", iso: "FreeCodeCamp", date: "April 2023" },
];

export default function Education() {
    return (
        <section className="py-20">
            {/* Languages Section */}
            <div className="mb-24 max-w-2xl">
                <h2 className="text-4xl font-bold mb-12 text-accent uppercase tracking-wider">Languages</h2>
                <div className="space-y-8">
                    {languages.map((lang, index) => (
                        <div key={index} className="flex flex-col sm:flex-row sm:items-center gap-4">
                            <span className="w-32 text-xl font-bold text-white uppercase">{lang.name}</span>
                            <div className="flex-1 h-3 bg-white/10 rounded-full overflow-hidden relative group">
                                <div
                                    className="h-full bg-accent rounded-full transition-all duration-1000"
                                    style={{ width: `${lang.level}%` }}
                                />
                            </div>
                            <span className="text-white/60 font-medium text-sm w-24 text-right">{lang.label}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Education Section */}
            <div className="max-w-4xl mb-24">
                <h2 className="text-4xl font-bold mb-12 text-accent uppercase tracking-wider">Education</h2>
                <div className="space-y-12">
                    {education.map((edu, index) => (
                        <div key={index} className="flex items-start gap-6 group">
                            {/* Dot */}
                            <div className="mt-2.5 w-3 h-3 rounded-full bg-accent shrink-0 shadow-[0_0_10px_rgba(255,185,0,0.5)]" />

                            <div className="space-y-2">
                                <h3 className="text-3xl font-bold text-white">{edu.school}</h3>
                                <p className="text-xl text-accent font-medium">
                                    {edu.degree} <span className="text-white/40 mx-2">—</span> <span className="text-white/80">{edu.year}</span>
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Certificates Section */}
            <div className="max-w-4xl">
                <h2 className="text-4xl font-bold mb-12 text-accent uppercase tracking-wider">Certificates</h2>
                <div className="space-y-8">
                    {certificates.map((cert, index) => (
                        <div key={index} className="relative pl-8 border-l-2 border-white/10 hover:border-accent transition-colors">
                            <h3 className="text-2xl font-bold text-white">{cert.name}</h3>
                            <p className="text-lg text-white/60 mt-1">
                                {cert.iso} <span className="mx-2">•</span> {cert.date}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
