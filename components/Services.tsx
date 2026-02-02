import {
    Ear,
    Headphones,
    Stethoscope,
    Wrench,
    Users,
    ShieldCheck
} from "lucide-react";

const services = [
    {
        icon: <Ear size={32} />,
        title: "Diagnóstico Auditivo",
        description: "Evaluación completa y gratuita de tu capacidad auditiva con tecnología de última generación."
    },
    {
        icon: <Headphones size={32} />,
        title: "Audífonos Digitales",
        description: "Amplia variedad de audífonos de las mejores marcas mundiales adaptados a tus necesidades."
    },
    {
        icon: <Stethoscope size={32} />,
        title: "Control y Seguimiento",
        description: "Acompañamiento continuo para garantizar el mejor rendimiento de tus audífonos."
    },
    {
        icon: <Wrench size={32} />,
        title: "Reparación y Servicio",
        description: "Mantenimiento preventivo y reparaciones con garantía de calidad y repuestos originales."
    },
    {
        icon: <Users size={32} />,
        title: "Asesoría Familiar",
        description: "Orientamos a familiares para mejorar la comunicación con personas con pérdida auditiva."
    },
    {
        icon: <ShieldCheck size={32} />,
        title: "Garantía Extendida",
        description: "Respaldamos nuestros productos con garantías que te dan total tranquilidad."
    }
];

export default function Services() {
    return (
        <section id="servicios" className="py-20 bg-[#F1F5F6]">
            <div className="container mx-auto px-6 max-w-7xl">

                {/* Encabezado */}
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <span className="inline-block py-1 px-3 rounded-full bg-[#4BABA2]/15 text-[#4BABA2] font-bold text-base mb-4">
                        Nuestros Servicios
                    </span>
                    <h2 className="text-3xl md:text-4xl font-bold text-[#0C3D4B] mb-4 font-(family-name:--font-montserrat) tracking-tight">
                        Soluciones completas para{" "}
                        <span className="bg-linear-to-r from-[#4BABA2] to-[#84CC16] bg-clip-text text-transparent">
                            tu audición
                        </span>
                    </h2>
                    <p className="text-[#477785] text-lg font-medium">
                        Ofrecemos un servicio integral para que puedas volver a disfrutar de todos los sonidos de la vida.
                    </p>
                </div>

                {/* Grilla de tarjetas */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((item, index) => (
                        <div key={index} className="group bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:-translate-y-1">

                            {/* Ícono */}
                            <div className="w-16 h-16 rounded-2xl bg-linear-to-br from-[#4BABA2] to-[#84CC16] flex items-center justify-center text-white mb-6 transform group-hover:scale-110 transition-transform duration-300 shadow-md">
                                {item.icon}
                            </div>

                            {/* Textos */}
                            <h3 className="text-xl font-bold text-[#0C3D4B] mb-3 font-(family-name:--font-montserrat)">
                                {item.title}
                            </h3>
                            <p className="text-[#477785] leading-relaxed text-base font-light">
                                {item.description}
                            </p>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}