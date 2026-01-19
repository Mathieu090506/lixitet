'use client';

import Link from "next/link";
import { Menu } from "lucide-react";
import { useState, useEffect, useRef } from "react";

export default function MobileMenu() {
    const [isOpen, setIsOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    return (
        <div className="absolute top-6 right-4 md:hidden z-[60]" ref={menuRef}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="list-none cursor-pointer p-2 text-gold-DEFAULT hover:bg-white/5 rounded-lg transition-colors"
            >
                <Menu size={28} />
            </button>

            {isOpen && (
                <div className="origin-top-right absolute right-0 mt-2 w-56 rounded-xl shadow-2xl bg-[#2a1b12] border border-gold-DEFAULT/30 backdrop-blur-xl ring-1 ring-black ring-opacity-5 focus:outline-none p-2 animate-in fade-in zoom-in duration-200">
                    <div className="py-1 flex flex-col gap-2">
                        <Link
                            href="/about"
                            onClick={() => setIsOpen(false)}
                            className="block px-4 py-3 text-sm text-gold-pale hover:bg-white/10 rounded-lg transition-colors text-center border-b border-white/5"
                        >
                            Về chúng tôi
                        </Link>
                        <Link
                            href="/shop"
                            onClick={() => setIsOpen(false)}
                            className="block px-4 py-3 text-sm font-bold text-red-400 hover:bg-white/10 rounded-lg transition-colors text-center bg-red-900/20"
                        >
                            🧧 Mua Bao Lì Xì
                        </Link>
                    </div>
                </div>
            )}
        </div>
    );
}
