import { Clock, Users, Award, Heart, Target } from "lucide-react";
// import Image from "next/image"; Por si se necesita una imagen

export default function About() {
    return (
        <section id="nosotros" className="py-15 bg-[#F9FBFB]">
            <div className="container mx-auto px-6 max-w-7xl">

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                    {/* Texto y stats */}
                    <div>
                        {/* Badge */}
                        <span className="inline-block py-2 px-3 rounded-full bg-[#84CC16]/10 text-[#84CC16] font-bold text-sm mb-6">
                            Sobre Nosotros
                        </span>

                        {/* Título con Degradado */}
                        <h2 className="text-3xl md:text-4xl font-bold text-[#0C3D4B] mb-6 leading-tight font-(family-name:--font-montserrat) tracking-tight">
                            Tu confianza es nuestra{" "}
                            <span className="bg-linear-to-r from-[#4BABA2] to-[#84CC16] bg-clip-text text-transparent">
                                mayor motivación
                            </span>
                        </h2>

                        <p className="text-[#477785] mb-6 leading-relaxed font-semibold text-lg">
                            En Audífonos en Mendoza nos dedicamos a mejorar la calidad de vida de
                            las personas con pérdida auditiva. Contamos con un equipo de
                            profesionales altamente capacitados y la tecnología más avanzada del
                            mercado.
                        </p>

                        <p className="text-[#477785] mb-8 leading-relaxed font-semibold text-lg">
                            Creemos que escuchar bien es fundamental para conectar con quienes
                            amamos. Por eso, ofrecemos un servicio personalizado, con la calidez y
                            profesionalismo que nos caracteriza.
                        </p>

                        {/* Grilla 2x2 */}
                        <div className="grid grid-cols-2 gap-4">
                            {/* Stat 1 */}
                            <div className="bg-[#F0F4F4]/75 p-4 rounded-xl text-center hover:bg-gray-100 transition-colors">
                                <Clock className="w-8 h-8 text-[#4BABA2] mx-auto mb-2" />
                                <div className="font-bold text-2xl text-[#0C3D4B]">15+</div>
                                <div className="text-base text-[#477785] font-light">Años de experiencia</div>
                            </div>
                            {/* Stat 2 */}
                            <div className="bg-[#F0F4F4]/75 p-4 rounded-xl text-center hover:bg-gray-100 transition-colors">
                                <Users className="w-8 h-8 text-[#4BABA2] mx-auto mb-2" />
                                <div className="font-bold text-2xl text-[#0C3D4B]">5000+</div>
                                <div className="text-base text-[#477785] font-light">Pacientes atendidos</div>
                            </div>
                            {/* Stat 3 */}
                            <div className="bg-[#F0F4F4]/75 p-4 rounded-xl text-center hover:bg-gray-100 transition-colors">
                                <Award className="w-8 h-8 text-[#4BABA2] mx-auto mb-2" />
                                <div className="font-bold text-2xl text-[#0C3D4B]">100%</div>
                                <div className="text-base text-[#477785] font-light">Compromiso</div>
                            </div>
                            {/* Stat 4 */}
                            <div className="bg-[#F0F4F4]/75 p-4 rounded-xl text-center hover:bg-gray-100 transition-colors">
                                <Heart className="w-8 h-8 text-[#4BABA2] mx-auto mb-2" />
                                <div className="font-bold text-2xl text-[#0C3D4B]">98%</div>
                                <div className="text-base text-[#477785] font-light">Satisfacción</div>
                            </div>
                        </div>
                    </div>

                    {/* Tarjeta de mision */}
                    <div className="relative">

                        {/* Imagen si se necesita */}
                        {/* <div className="relative h-[500px] w-full rounded-3xl overflow-hidden shadow-xl">
                            <Image src="/equipo.jpg" alt="Nuestro Equipo" fill className="object-cover" />
                        </div> 
                    */}

                        {/* Tarjeta */}
                        {/* Borde degradado */}
                        <div className="absolute -inset-1 bg-linear-to-br from-[#4BABA2] to-[#84CC16] rounded-3xl "></div>

                        {/* Fondo principal tarjeta */}
                        <div className="relative bg-white border border-gray-100 rounded-3xl p-8 md:p-12 shadow-xl h-full flex flex-col items-center text-center justify-center min-h-150">

                            {/* Icono circular grande */}
                            <div className="w-25 h-25 rounded-full bg-linear-to-br from-[#4BABA2] to-[#84CC16] flex items-center justify-center text-white mb-6 shadow-lg">
                                <Heart size={50} />
                            </div>

                            <h3 className="text-2xl font-bold text-[#0C3D4B] mb-4 font-(family-name:--font-montserrat) tracking-tight">
                                Nuestra Misión
                            </h3>

                            <p className="text-[#477785] leading-relaxed font-light">
                                Brindar soluciones auditivas de excelencia que permitan a nuestros
                                pacientes recuperar la alegría de escuchar y mejorar su conexión con el
                                mundo.
                            </p>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}