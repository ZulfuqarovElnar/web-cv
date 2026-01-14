const experiences = [
    {
        role: "Frontend Developer",
        company: "SAFAROFF",
        period: "May 2025 – Present",
        description: "Transform UI/UX designs from Figma into pixel-perfect, production-ready web interfaces. Develop modern, responsive web applications using HTML5, SCSS, and JavaScript (ES6+). Collaborate closely with designers and backend developers to ensure seamless integration.",
    },
    {
        role: "Frontend Team Lead",
        company: "Just IS",
        period: "Nov 2025 – Present",
        description: "Lead and mentor a team of frontend developers in building scalable, user-centric web applications. Architect frontend infrastructure and establish coding standards to ensure maintainability and quality. Conduct comprehensive code reviews focusing on performance optimization and best practices.",
    },
    
    {
        role: "React.js Developer",
        company: "TuringSec",
        period: "Apr 2024 – Jan 2025",
        description: "Developed interactive security platform using React, TypeScript, and Redux. Improved page load performance by 30% through state management optimization. Reduced deployment time by 50% by implementing Docker containerization.",
    },
    {
        role: "Next.js Developer",
        company: "Rateingale",
        period: "Apr 2024 – Oct 2024",
        description: "Engineered responsive company review platform using Next.js. Enhanced data clarity by 40% through Chart.js implementation. Improved data exchange speed by 35% by integrating GraphQL API for streamlined backend communication.",
    },
    {
        role: "Frontend Developer Intern",
        company: "VABISS",
        period: "July 2024 – Aug 2024",
        description: "Built interactive risk analysis platform for business process management using React and TypeScript. Created intuitive data visualization dashboards with Chart.js to enhance analytical insights.",
    },
    {
        role: "React.js Developer",
        company: "Lemme Startup",
        period: "Mar 2024 – Apr 2024",
        description: "Developed cosmetic product recommendation platform matching skincare products to user skin types. Implemented efficient state management using Zustand, improving application performance.",
    },
    {
        role: "Frontend Developer Intern",
        company: "VABISS",
        period: "Jan 2024 – Feb 2024",
        description: "Contributed to FarmERP agricultural management system development. Implemented interactive maps using React-Leaflet for land tracking and management. Utilized Redux Toolkit for efficient state management.",
    },
    {
        role: "Frontend Developer",
        company: "Various Projects",
        period: "Dec 2022 – Jan 2024",
        description: "Developed multiple web applications using React.js, HTML5, CSS3, and Bootstrap. Created responsive, mobile-friendly designs ensuring optimal viewing across all devices. Built interactive food delivery platforms.",
    },
];

export default function Experience() {
    return (
        <section className="py-20">
            <h2 className="text-5xl md:text-7xl font-bold mb-16 text-accent tracking-tight">Work Experience</h2>

            <div className="space-y-16 border-l border-white/20 ml-3 md:ml-4 pl-8 md:pl-12 py-2">
                {experiences.map((exp, index) => (
                    <div key={index} className="relative group">
                        {/* Dot */}
                        <div className="absolute -left-[41px] md:-left-[57px] top-2 w-4 h-4 rounded-full bg-accent ring-4 ring-black" />

                        <div className="flex flex-col space-y-2">
                            <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-2">
                                <h3 className="text-3xl md:text-4xl font-bold text-white uppercase tracking-wide">
                                    {exp.role}
                                </h3>
                                <span className="text-lg md:text-xl font-medium text-white/80">
                                    {exp.period}
                                </span>
                            </div>

                            <h4 className="text-xl md:text-2xl text-accent font-medium">
                                {exp.company}
                            </h4>

                            <p className="text-lg md:text-xl text-neutral-300 font-light leading-relaxed pt-4 max-w-3xl">
                                {exp.description}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
