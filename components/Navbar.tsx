'use client'

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const NavLink = ({ href, text, onClick }: { href: string; text: string; onClick?: () => void }) => {
    return (
        <Link
            href={href}
            className="group relative text-gray-600 hover:text-[#43A7AD] font-light transition-colors block py-2"
            onClick={onClick}
        >
            {text}
            <span className="absolute left-0 -bottom-1 w-full h-0.5 bg-[#43A7AD] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
        </Link>
    );
};

export default function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <nav className="bg-[#FFFFFF] shadow-sm mx-auto py-2">
            <div className="container mx-auto px-6 max-w-7xl justify-between items-center">

                <div className="flex justify-between items-center">

                    {/* Logo Izquierda */}
                    <div className="flex items-center gap-2">
                        <Image src="/logo-am.png" alt="Logo" width={150} height={50} className="w-auto h-auto"/>
                    </div>

                    {/* Links del centro (Hidden en mobil) */}
                    <div className="hidden lg:flex items-center gap-8 text-md font-normal text-[#0C3D4B] ">
                        <NavLink href="#inicio" text="Inicio" />
                        <NavLink href="#servicios" text="Servicios" />
                        <NavLink href="#nosotros" text="Nosotros" />
                        <NavLink href="#contacto" text="Contacto" />
                    </div>

                    {/* Botón derecha (Hidden en mobil) */}
                    <button
                        className="hidden lg:inline-flex text-lg items-center justify-center gap-2 whitespace-nowrap font-semibold transition-all duration-300 bg-linear-to-r from-[#4BABA2] to-[#89C445] text-white shadow-lg hover:shadow-xl hover:scale-105 transform h-14 rounded-xl px-8 cursor-pointer">
                        Agendar Cita
                    </button>

                    {/* Botón hamburguesa (Visible en mobil) */}
                    <button
                        className="lg:hidden text-[#0C3D4B] p-2"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>

                {/* Menú mobil desplegable */}
                <div
                    className={`lg:hidden grid transition-[grid-template-rows] duration-300 ease-in-out ${isMenuOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                        }`}
                >
                    <div className="overflow-hidden">
                        <div className="mt-4 pb-4 border-t border-gray-100 pt-4 flex flex-col gap-4 px-4">
                            <NavLink href="#inicio" text="Inicio" onClick={() => setIsMenuOpen(false)} />
                            <NavLink href="#servicios" text="Servicios" onClick={() => setIsMenuOpen(false)} />
                            <NavLink href="#nosotros" text="Nosotros" onClick={() => setIsMenuOpen(false)} />
                            <NavLink href="#contacto" text="Contacto" onClick={() => setIsMenuOpen(false)} />

                            {/* Botón versión mobil */}
                            <button className="w-full inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-lg font-semibold transition-all duration-300 bg-linear-to-r from-[#4BABA2] to-[#89C445] text-white shadow-lg h-12 mt-2 hover:shadow-xl hover:scale-105 transform px-8 cursor-pointer">
                                Agendar Cita
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
}