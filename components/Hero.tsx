import Link from "next/link";
import { Mail, Phone, MapPin, Linkedin, Download } from "lucide-react";
import { useState, useEffect } from "react";

export default function Hero() {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => setIsVisible(true), 400);
        return () => clearTimeout(timer);
    }, []); 

    return (
        <section id="hero" className="relative h-screen w-full overflow-hidden bg-transparent flex flex-col justify-center">
            {/* Top Bar */}
            <div className="absolute top-8 left-0 right-0 px-6 container mx-auto flex justify-between items-center z-50 h-11">
                <div className="flex items-center gap-3">
                    <div className="relative flex items-center justify-center">
                        {/* Pulsing ring */}
                        <div className="absolute w-4.5 h-4.5 rounded-full bg-green-500/30 animate-ping" style={{ animationDuration: '3s' }} />
                        {/* Inner dot */}
                        <div className="w-2.5 h-2.5 rounded-full bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.5)]" />
                    </div>
                    <span className="text-white font-medium text-sm tracking-wide">Open to work</span>
                </div>

            </div>
            {/* Main Content (Z-Index above background) */}
            <div className="container mx-auto px-6 relative z-10 flex flex-col justify-center h-full pt-20">
                {/* Left Side Content */}
                <div className={`max-w-2xl flex flex-col items-start space-y-8 transition-opacity duration-700 ease-out ${isVisible ? "opacity-100" : "opacity-0"}`}>
                    <div className="space-y-4">
                        <h2 className="text-accent font-bold tracking-wider text-xl lg:text-2xl uppercase">
                            Frontend Developer
                        </h2>
                        <h1 className="text-5xl lg:text-7xl  font-bold text-white tracking-tighter leading-[0.9]">
                            Elnar Zulfugarov
                        </h1>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4 pt-4">
                        <a href="mailto:elnarzulfugarov@gmail.com" className="flex items-center gap-2 group">
                            <div className="p-3 rounded-full bg-white/5 group-hover:bg-accent group-hover:text-black transition-colors">
                                <Mail className="w-5 h-5" />
                            </div>
                            <span className="text-lg text-white/80 group-hover:text-white transition-colors">elnarzulfugarov@gmail.com</span>
                        </a>

                        <a href="tel:+994518007476" className="flex items-center gap-2 group">
                            <div className="p-3 rounded-full bg-white/5 group-hover:bg-accent group-hover:text-black transition-colors">
                                <Phone className="w-5 h-5" />
                            </div>
                            <span className="text-lg text-white/80 group-hover:text-white transition-colors">+994 51 800 74 76</span>
                        </a>

                        <a href="https://www.linkedin.com/in/elnar-zulfuqarov/" target="_blank" className="flex items-center gap-2 group">
                            <div className="p-3 rounded-full bg-white/5 group-hover:bg-accent group-hover:text-black transition-colors">
                                <Linkedin className="w-5 h-5" />
                            </div>
                            <span className="text-lg text-white/80 group-hover:text-white transition-colors">linkedin.com/in/elnarzulfuqarov</span>
                        </a>

                        <div className="flex items-center gap-2 group">
                            <div className="p-3 rounded-full bg-white/5 group-hover:bg-accent group-hover:text-black transition-colors">
                                <MapPin className="w-5 h-5" />
                            </div>
                            <span className="text-lg text-white/80 group-hover:text-white transition-colors">Baku, Azerbaijan</span>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
}

