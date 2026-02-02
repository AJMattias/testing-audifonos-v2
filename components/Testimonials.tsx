import { Star } from "lucide-react";

const reviews = [
  {
    name: "María García",
    date: "Paciente desde 2020",
    text: "Recuperé la alegría de escuchar a mis nietos. El equipo de Audífonos en Mendoza me trató con mucha paciencia y profesionalismo.",
  },
  {
    name: "Roberto Fernández",
    date: "Paciente desde 2019",
    text: "Excelente atención y los mejores precios de la zona. Mi audífono funciona perfecto y el seguimiento ha sido impecable.",
  },
  {
    name: "Carmen Martínez",
    date: "Paciente desde 2021",
    text: "Después de años sin escuchar bien, finalmente encontré la solución perfecta. ¡Gracias por devolverme la calidad de vida!",
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 bg-[#0C3D4B]">
      <div className="container mx-auto px-6 max-w-7xl">
        
        {/* Encabezado */}
        <div className="text-center mb-16">
          <span className="inline-block py-2 px-4 rounded-full bg-[#17525F] text-[#43A7AD] font-bold text-sm mb-4">
            Testimonios
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 font-(family-name:--font-montserrat) tracking-tight">
            Lo que dicen nuestros pacientes
          </h2>
          <p className="text-gray-300 text-lg font-semibold">
            La satisfacción de nuestros pacientes es nuestra mayor recompensa.
          </p>
        </div>

        {/* Trarjetas */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <div key={index} className="bg-white p-8 rounded-2xl shadow-lg">
              
              {/* Estrellas */}
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    className="w-5 h-5 text-[#84CC16] fill-[#84CC16]" 
                  />
                ))}
              </div>

              {/* Reseña */}
              <p className="text-[#477785] italic mb-6 leading-relaxed font-light">
                "{review.text}"
              </p>

              {/* Autor */}
              <div>
                <h4 className="font-bold text-[#0C3D4B] font-(family-name:--font-montserrat) tracking-tight">
                  {review.name}
                </h4>
                <span className="text-sm text-[#477785] font-light">
                  {review.date}
                </span>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}