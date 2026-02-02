import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#0C3D4B] text-white pt-16 pb-8">
      <div className="container mx-auto px-6 max-w-7xl">
        
        {/* Columnas */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Columna 1: Logo y Descripción*/}
          <div className="lg:col-span-2">
            {/* Logo */}
            <div className="mb-6">
                <Image 
                    src="/logo-am.png"
                    alt="Logo Blanco" 
                    width={180} 
                    height={60} 
                    className="w-auto h-auto"
                />
            </div>
            <p className="text-gray-400 leading-relaxed max-w-md">
              Más de 15 años cuidando la salud auditiva de los mendocinos. 
              Ofrecemos soluciones de calidad con atención personalizada y 
              los mejores precios.
            </p>
          </div>

          {/* Columna 2: Enlaces Rápidos */}
          <div>
            <h3 className="text-lg font-bold mb-6 font-(family-name:--font-montserrat) tracking-tight">Enlaces Rápidos</h3>
            <ul className="space-y-3">
              <li><Link href="#inicio" className="text-gray-400 hover:text-[#84CC16] transition-colors">Inicio</Link></li>
              <li><Link href="#servicios" className="text-gray-400 hover:text-[#84CC16] transition-colors">Servicios</Link></li>
              <li><Link href="#nosotros" className="text-gray-400 hover:text-[#84CC16] transition-colors">Nosotros</Link></li>
              <li><Link href="#contacto" className="text-gray-400 hover:text-[#84CC16] transition-colors">Contacto</Link></li>
            </ul>
          </div>

          {/* Columna 3: Servicios */}
          <div>
            <h3 className="text-lg font-bold mb-6 font-(family-name:--font-montserrat) tracking-tight">Servicios</h3>
            <ul className="space-y-3">
              <li className="text-gray-400">Diagnóstico Auditivo</li>
              <li className="text-gray-400">Audífonos Digitales</li>
              <li className="text-gray-400">Reparaciones</li>
              <li className="text-gray-400">Asesoría</li>
            </ul>
          </div>
        </div>

        {/* Divisor */}
        <div className="border-t border-[#3D646F] pt-8 mb-8">
            <div className="flex flex-col md:flex-row justify-center items-center gap-8 md:gap-12 text-gray-400 text-sm">
                
                <div className="flex items-center gap-2">
                    <Phone size={18} className="text-[#84CC16]" />
                    <span>(261) 456-7890</span>
                </div>

                <div className="flex items-center gap-2">
                    <Mail size={18} className="text-[#84CC16]" />
                    <span>info@audifonosenmendoza.com</span>
                </div>

                <div className="flex items-center gap-2">
                    <MapPin size={18} className="text-[#84CC16]" />
                    <span>Mendoza, Argentina</span>
                </div>

            </div>
        </div>

        {/* Copyright */}
        <div className="text-center text-gray-500 text-sm">
          © 2026 Audífonos en Mendoza. Todos los derechos reservados.
        </div>

      </div>
    </footer>
  );
}