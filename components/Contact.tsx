import { Phone, Mail, MapPin, Clock, Send } from "lucide-react";

export default function Contact() {
  
  const contactInfo = [
    {
      icon: <Phone size={24} />,
      title: "Teléfono",
      value: "(261) 456-7890",
      link: "tel:+5492614567890"
    },
    {
      icon: <Mail size={24} />,
      title: "Email",
      value: "info@audifonosenmendoza.com",
      link: "mailto:info@audifonosenmendoza.com"
    },
    {
      icon: <MapPin size={24} />,
      title: "Dirección",
      value: "Av. San Martín 1234, Mendoza",
      link: "#" // Poodria ser un link a Google Maps
    },
    {
      icon: <Clock size={24} />,
      title: "Horario",
      value: "Lun - Vie: 9:00 - 18:00",
      link: null
    }
  ];

  return (
    <section id="contacto" className="py-20 bg-[#F9FBFB]">
      <div className="container mx-auto px-6 max-w-7xl">
        
        {/* Encabezado */}
        <div className="text-center mb-16">
          <span className="inline-block py-2 px-4 rounded-full bg-[#4BABA2]/10 text-[#4BABA2] font-semibold text-sm mb-4">
            Contacto
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#0C3D4B] mb-4 font-(family-name:--font-montserrat) tracking-tight">
            ¿Listo para <span className="bg-linear-to-r from-[#4BABA2] to-[#84CC16] bg-clip-text text-transparent">escuchar mejor?</span>
          </h2>
          <p className="text-[#477785] text-lg font-semibold">
            Contáctanos hoy y agenda tu evaluación auditiva gratuita.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Columna Izquierda */}
          <div className="flex flex-col gap-6">
            <h3 className="text-2xl font-bold text-[#0C3D4B] mb-2 font-(family-name:--font-montserrat) tracking-tight">
              Información de contacto
            </h3>
            
            {contactInfo.map((item, index) => (
              <a 
                key={index}
                href={item.link || undefined}
                className={`
                  group flex items-center gap-6 py-4 px-6 bg-white rounded-2xl border border-gray-100
                  transition-all duration-300
                  hover:shadow-lg hover:border-[#84CC16]/30 hover:-translate-y-1
                  ${!item.link ? 'cursor-default' : 'cursor-pointer'}
                `}
              >
                {/* Caja de ícono */}
                <div className="w-14 h-14 rounded-xl bg-linear-to-br from-[#4BABA2] to-[#84CC16] flex items-center justify-center text-white shadow-md transform transition-transform duration-300 group-hover:scale-110">
                  {item.icon}
                </div>
                
                {/* Textos */}
                <div>
                  <p className="text-sm text-[#477785] mb-1 font-light">{item.title}</p>
                  <p className="text-lg font-bold text-[#0C3D4B]">{item.value}</p>
                </div>
              </a>
            ))}
          </div>

          {/* Formulario de contacto */}
          <div className="bg-white p-8 md:p-10 rounded-3xl shadow-xl border border-gray-100">
            <h3 className="text-2xl font-bold text-[#0C3D4B] mb-6 font-(family-name:--font-montserrat) tracking-tight">
              Envíanos un mensaje
            </h3>

            <form className="space-y-6">
              
              {/* Nombre */}
              <div>
                <label className="block text-sm font-normal text-[#0C3D4B] mb-2">Nombre completo</label>
                <input 
                  type="text" 
                  placeholder="Tu nombre"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#84CC16] focus:ring-2 focus:ring-[#84CC16]/20 outline-none transition-all bg-gray-50 focus:bg-white font-light text-[#5d6168]"
                />
              </div>

              {/* Grid para Email y Teléfono */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-normal text-[#0C3D4B] mb-2">Email</label>
                  <input 
                    type="email" 
                    placeholder="tu@email.com"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#84CC16] focus:ring-2 focus:ring-[#84CC16]/20 outline-none transition-all bg-gray-50 focus:bg-white font-light text-[#5d6168]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-normal text-[#0C3D4B] mb-2">Teléfono</label>
                  <input 
                    type="tel" 
                    placeholder="(261) 123-4567"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#84CC16] focus:ring-2 focus:ring-[#84CC16]/20 outline-none transition-all bg-gray-50 focus:bg-white font-light text-[#5d6168]"
                  />
                </div>
              </div>

              {/* Mensaje */}
              <div>
                <label className="block text-sm font-normal text-[#0C3D4B] mb-2">Mensaje</label>
                <textarea 
                  rows={4}
                  placeholder="¿En qué podemos ayudarte?"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#84CC16] focus:ring-2 focus:ring-[#84CC16]/20 outline-none transition-all bg-gray-50 focus:bg-white resize-none font-light text-[#5d6168]"
                ></textarea>
              </div>

              {/* Botón de Enviar */}
              <button 
                type="button" // para no recargar página
                className="w-full group inline-flex items-center justify-center gap-2 font-bold text-white bg-linear-to-r from-[#4BABA2] to-[#89C445] h-14 rounded-xl shadow-lg hover:shadow-xl hover:scale-[1.02] transform transition-all duration-300 cursor-pointer">
                Enviar mensaje
                <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

            </form>
          </div>

        </div>
      </div>
    </section>
  );
}