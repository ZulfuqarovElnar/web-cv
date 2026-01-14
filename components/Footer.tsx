import { Github, Twitter, Linkedin, Instagram, Mail, Phone, Dribbble } from "lucide-react";

export default function Footer() {
    return (
        <footer className="py-20 pb-32">
            <h2 className="text-5xl md:text-7xl font-bold mb-16 text-accent tracking-tighter">Links</h2>

            {/* Social Links */}
            <div className="flex flex-wrap gap-6 mb-20">
                <a href="https://www.linkedin.com/in/elnarzulfuqarov" target="_blank" className="w-16 h-16 rounded-2xl bg-[#0077B5] flex items-center justify-center text-white hover:scale-110 transition-transform">
                    <Linkedin className="w-8 h-8" />
                </a>
                <a href="https://github.com/ZulfuqarovElnar" target="_blank" className="w-16 h-16 rounded-2xl bg-[#1a1a1a] flex items-center justify-center text-white hover:scale-110 transition-transform">
                    <Github className="w-8 h-8" />
                </a>
                <a href="#" className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-[#FFB900] via-[#FF2E56] to-[#C92BB7] flex items-center justify-center text-white hover:scale-110 transition-transform opacity-50 cursor-not-allowed">
                    <Instagram className="w-8 h-8" />
                </a>
                <a href="mailto:elnarzulfugarov@gmail.com" className="w-16 h-16 rounded-2xl bg-black border border-white/10 flex items-center justify-center text-white hover:scale-110 transition-transform">
                    <span className="font-bold text-xl">Me</span>
                </a>
            </div>

            {/* Contact Info */}
            <div className="flex flex-col md:flex-row gap-y-6 gap-x-16 mb-24">
                <div className="flex items-center gap-4">
                    <Mail className="w-6 h-6 text-accent" />
                    <span className="text-2xl font-bold text-white">elnarzulfugarov@gmail.com</span>
                </div>
                <div className="flex items-center gap-4">
                    <Phone className="w-6 h-6 text-accent" />
                    <span className="text-2xl font-bold text-white">+994 51 800 74 76</span>
                </div>
            </div>

            <div className="text-lg text-white/30 font-medium">
                © {new Date().getFullYear()} Elnar Zulfugarov. All rights reserved.
            </div>
        </footer>
    );
}
