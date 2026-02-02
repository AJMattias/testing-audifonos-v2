import { ArrowRight, CheckCircle } from "lucide-react";
import Image from "next/image";

export default function Hero() {
    return (
        <section id="inicio" className="relative min-h-[85vh] pb-20 flex items-center overflow-hidden">

            {/* Fondo principal */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-[#0f535e] mix-blend-multiply" />

                {/* Imagen de fondo */}
                <Image src="/hero-image.jpg" alt="Paciente feliz con audífono" fill className="object-cover opacity-40" priority /> 

                <div className="absolute inset-0 bg-linear-to-r from-[#0C3D4B] via-[#0C3D4B]/90 to-transparent" />
            </div>

            {/* Contenido */}
            <div className="container mx-auto px-6 max-w-7xl relative z-10">
                <div className="max-w-2xl">

                    {/* Badge de arriba */}
                    <span className="inline-block px-4 py-2 rounded-full bg-[#84CC16]/25 text-[#89C445] font-bold text-sm mb-6 border border-[#84CC16]/20">
                        ✨ Más de 15 años cuidando tu audición
                    </span>

                    {/* Título Principal */}
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6 font-(family-name:--font-montserrat) tracking-tight">
                        Vuelve a escuchar <span className="text-[#84CC16]">la vida</span>
                    </h1>

                    {/* Párrafo */}
                    <p className="text-lg md:text-xl text-gray-200 mb-8 leading-relaxed font-semibold ">
                        Somos especialistas en soluciones auditivas en Mendoza. Te ayudamos a
                        recuperar la calidad de vida que mereces con la mejor tecnología y
                        atención profesional.
                    </p>

                    {/* Lista de Beneficios */}
                    <ul className="space-y-4 mb-10">
                        <li className="flex items-center gap-3 text-white">
                            <CheckCircle className="w-6 h-6 text-[#84CC16] shrink-0" />
                            <span className="font-light">Diagnóstico auditivo gratuito</span>
                        </li>
                        <li className="flex items-center gap-3 text-white">
                            <CheckCircle className="w-6 h-6 text-[#84CC16] shrink-0" />
                            <span className="font-light">Audífonos de última tecnología</span>
                        </li>
                        <li className="flex items-center gap-3 text-white">
                            <CheckCircle className="w-6 h-6 text-[#84CC16] shrink-0" />
                            <span className="font-light">Atención personalizada</span>
                        </li>
                    </ul>

                    {/* Botones */}
                    <div className="flex flex-col sm:flex-row gap-4">
                        {/* Botón Principal */}
                        <button className="group inline-flex items-center justify-center gap-2 font-semibold bg-linear-to-r from-[#4BABA2] to-[#89C445] text-white shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 h-14 rounded-xl px-8 text-base">
                            Agenda tu cita gratis
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </button>

                        {/* Botón Secundario */}
                        <button className="inline-flex items-center justify-center gap-2 font-semibold border-2 border-white/20 bg-white/5 text-white hover:bg-white/10 backdrop-blur-sm transition-all duration-300 h-14 rounded-xl px-8 text-base">
                            Conoce más
                        </button>
                    </div>

                </div>
            </div>

            <div className="absolute bottom-0 w-full z-20">
                <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto block " preserveAspectRatio="none">
                    <path d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="#F1F5F6" />
                </svg>
            </div>
        </section>
    );
}