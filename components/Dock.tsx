import { User, FileText, Briefcase, Zap, Link as LinkIcon } from "lucide-react";
import { useState, useEffect, useRef } from "react";

interface DockProps {
    activeView: string;
    onViewChange: (id: string) => void;
}

export default function Dock({ activeView, onViewChange }: DockProps) {
    const [isVisible, setIsVisible] = useState(false);
    const [pillStyle, setPillStyle] = useState({ left: 0, width: 0 });
    const containerRef = useRef<HTMLDivElement>(null);
    const buttonRefs = useRef<{ [key: string]: HTMLButtonElement | null }>({});

    const navItems = [
        { name: "Home", icon: User, id: "hero" },
        { name: "Summary", icon: FileText, id: "summary" },
        { name: "Experience", icon: Briefcase, id: "experience" },
        { name: "Skills", icon: Zap, id: "skills" },
        { name: "Links", icon: LinkIcon, id: "footer" },
    ];

    useEffect(() => {
        const timer = setTimeout(() => setIsVisible(true), 600);
        return () => clearTimeout(timer);
    }, []);

    useEffect(() => {
        const activeButton = buttonRefs.current[activeView];
        const container = containerRef.current;

        if (activeButton && container) {
            const containerRect = container.getBoundingClientRect();
            const buttonRect = activeButton.getBoundingClientRect();

            setPillStyle({
                left: buttonRect.left - containerRect.left,
                width: buttonRect.width,
            });
        }
    }, [activeView]);

    return (
        <div className={`fixed bottom-8 left-1/2 -translate-x-1/2 z-50 transition-all duration-1000 ease-out ${isVisible ? "translate-y-0 opacity-100" : "translate-y-32 opacity-0"}`}>
            <div
                ref={containerRef}
                className="relative flex items-center p-1 bg-white/10 backdrop-blur-[40px] border border-white/10 rounded-full shadow-2xl shadow-black/50"
            >
                {/* Sliding Pill Background */}
                <div
                    className="absolute h-[calc(100%-8px)] bg-white rounded-full transition-all duration-500 ease-out shadow-lg"
                    style={{
                        left: pillStyle.left,
                        width: pillStyle.width,
                        top: '4px'
                    }}
                />

                {navItems.map((item) => (
                    <button
                        key={item.name}
                        ref={(el) => { buttonRefs.current[item.id] = el; }}
                        onClick={() => onViewChange(item.id)}
                        className={`
                            relative z-10 flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium transition-colors duration-300 cursor-pointer
                            ${activeView === item.id
                                ? "text-black"
                                : "text-white"
                            }
                        `}
                    >
                        <item.icon className="w-4 h-4" />
                        <span>{item.name}</span>
                    </button>
                ))}
            </div>
        </div>
    );
}
