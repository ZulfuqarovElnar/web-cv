import { Figma, PenTool, Layout, Code, Terminal, Database, Smartphone } from "lucide-react";

const textSkills = [
    "Frontend Architecture", "React / Next.js Ecosystem",
    "State Management (Redux/Zustand)", "TypeScript / ES6+",
    "UI Component Libraries", "Performance Optimization",
    "API Integration (GraphQL/REST)", "Data Visualization"
];

const tools = [
    { name: "React", icon: Code, color: "text-[#61DAFB]" },
    { name: "Next.js", icon: Terminal, color: "text-white" },
    { name: "Figma", icon: Figma, color: "text-[#F24E1E]" },
    { name: "Tailwind", icon: Layout, color: "text-[#38BDF8]" },
];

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

// Custom Icon Components for Brand Logos not in Lucide
const CustomIcon = ({ label, color, bg = "bg-[#1e1e1e]" }: { label: string, color: string, bg?: string }) => (
    <div className={`w-14 h-14 rounded-xl flex items-center justify-center text-lg font-bold border border-white/10 ${color} ${bg}`}>
        {label}
    </div>
);

export default function Skills() {
    return (
        <section className="py-20">
            <h2 className="text-5xl md:text-7xl font-bold mb-16 text-accent tracking-tight">Technical Skills</h2>

            {/* Skills List - Two Columns */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-12 mb-20 max-w-4xl">
                {textSkills.map((skill, index) => (
                    <div key={index} className="flex items-center gap-4 group">
                        <div className="w-3 h-3 rounded-full bg-accent group-hover:scale-125 transition-transform" />
                        <span className="text-xl md:text-2xl font-medium text-white group-hover:text-accent transition-colors cursor-default">
                            {skill}
                        </span>
                    </div>
                ))}
            </div>

            {/* Tools Grid */}
            <div className="grid grid-cols-3 md:grid-cols-4 gap-12 max-w-3xl mb-24">
                {/* Standard Icons */}
                {tools.map((tool, index) => (
                    <div key={index} className="flex flex-col items-center gap-4 group cursor-pointer">
                        <div className="w-16 h-16 rounded-2xl bg-[#0a0a0a] border border-white/5 flex items-center justify-center shadow-lg group-hover:border-accent/50 transition-all group-hover:-translate-y-2">
                            <tool.icon className={`w-8 h-8 ${tool.color}`} />
                        </div>
                        <span className="text-base font-medium text-muted-foreground group-hover:text-white transition-colors">{tool.name}</span>
                    </div>
                ))}

                {/* Custom Brand Boxes using CSS */}
                <div className="flex flex-col items-center gap-4 group cursor-pointer hover:-translate-y-2 transition-transform">
                    <CustomIcon label="TS" color="text-[#3178C6]" />
                    <span className="text-base font-medium text-muted-foreground group-hover:text-white transition-colors">TypeScript</span>
                </div>
                <div className="flex flex-col items-center gap-4 group cursor-pointer hover:-translate-y-2 transition-transform">
                    <CustomIcon label="Rx" color="text-[#764ABC]" />
                    <span className="text-base font-medium text-muted-foreground group-hover:text-white transition-colors">Redux</span>
                </div>
                <div className="flex flex-col items-center gap-4 group cursor-pointer hover:-translate-y-2 transition-transform">
                    <CustomIcon label="Vu" color="text-[#4FC08D]" />
                    <span className="text-base font-medium text-muted-foreground group-hover:text-white transition-colors">Vue.js</span>
                </div>
                <div className="flex flex-col items-center gap-4 group cursor-pointer hover:-translate-y-2 transition-transform">
                    <CustomIcon label="Dk" color="text-[#2496ED]" />
                    <span className="text-base font-medium text-muted-foreground group-hover:text-white transition-colors">Docker</span>
                </div>
            </div>

            {/* Languages Section */}
            <div className="mb-20 max-w-2xl">
                <h3 className="text-3xl font-bold mb-8 text-accent uppercase tracking-wider">Languages</h3>
                <div className="space-y-6">
                    {languages.map((lang, index) => (
                        <div key={index} className="flex flex-col sm:flex-row sm:items-center gap-4">
                            <span className="w-32 text-lg font-bold text-white uppercase">{lang.name}</span>
                            <div className="flex-1 h-2.5 bg-white/10 rounded-full overflow-hidden">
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
            <div className="max-w-4xl mb-20">
                <h3 className="text-3xl font-bold mb-8 text-accent uppercase tracking-wider">Education</h3>
                <div className="space-y-8">
                    {education.map((edu, index) => (
                        <div key={index} className="flex items-start gap-4 group">
                            <div className="mt-2 w-2.5 h-2.5 rounded-full bg-accent shrink-0" />
                            <div>
                                <h4 className="text-xl font-bold text-white">{edu.school}</h4>
                                <p className="text-lg text-white/70">
                                    {edu.degree} <span className="text-white/40 mx-1">—</span> <span className="text-accent">{edu.year}</span>
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Certificates Section */}
            <div className="max-w-4xl">
                <h3 className="text-3xl font-bold mb-8 text-accent uppercase tracking-wider">Certificates</h3>
                <div className="space-y-6">
                    {certificates.map((cert, index) => (
                        <div key={index} className="relative pl-6 border-l-2 border-white/10 hover:border-accent transition-colors">
                            <h4 className="text-xl font-bold text-white">{cert.name}</h4>
                            <p className="text-base text-white/60">
                                {cert.iso} <span className="mx-2">•</span> {cert.date}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
