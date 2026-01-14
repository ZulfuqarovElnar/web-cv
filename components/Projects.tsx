import { ExternalLink, Github } from "lucide-react";

const projects = [
    {
        title: "E-Commerce Platform",
        category: "Web Development",
        description: "A full-featured online store built with Next.js, Stripe, and Sanity CMS.",
        color: "from-blue-500/20 to-purple-500/20",
    },
    {
        title: "Portfolio v1",
        category: "Design",
        description: "My previous portfolio website showcasing early works and experiments.",
        color: "from-orange-500/20 to-red-500/20",
    },
    {
        title: "Task Management App",
        category: "Productivity",
        description: "A drag-and-drop task manager inspired by Trello, using React DnD.",
        color: "from-green-500/20 to-emerald-500/20",
    },
    {
        title: "AI Image Generator",
        category: "Machine Learning",
        description: "Interface for stable diffusion models allowing users to generate art.",
        color: "from-purple-500/20 to-pink-500/20",
    },
];

export default function Projects() {
    return (
        <section className="py-20 bg-muted/5">
            <div className="container mx-auto px-4 max-w-6xl">
                <h2 className="text-3xl font-bold mb-12 text-accent">Selected Projects</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {projects.map((project, index) => (
                        <div key={index} className="group relative overflow-hidden rounded-2xl bg-muted/30 border border-white/5 hover:border-accent/50 transition-all duration-300">
                            <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                            <div className="relative p-8 h-full flex flex-col items-start">
                                <div className="mb-4 px-3 py-1 text-xs font-semibold uppercase tracking-wider bg-white/5 rounded-full text-muted-foreground border border-white/5">
                                    {project.category}
                                </div>

                                <h3 className="text-2xl font-bold mb-3 group-hover:text-accent transition-colors">
                                    {project.title}
                                </h3>

                                <p className="text-muted-foreground mb-8 line-clamp-3">
                                    {project.description}
                                </p>

                                <div className="mt-auto flex gap-4">
                                    <button className="flex items-center gap-2 text-sm font-medium hover:text-accent transition-colors">
                                        <ExternalLink className="w-4 h-4" /> Live Demo
                                    </button>
                                    <button className="flex items-center gap-2 text-sm font-medium hover:text-accent transition-colors">
                                        <Github className="w-4 h-4" /> Code
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
