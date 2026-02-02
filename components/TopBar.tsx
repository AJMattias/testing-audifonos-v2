import { Phone, MapPin, Clock } from "lucide-react";

export default function TopBar() {
  return (
    <div className="bg-[#0C3D4B] text-white py-2 text-sm md:block">
      <div className="container mx-auto px-6 max-w-7xl flex justify-center items-center md:justify-between">

        {/* Telefono y ubicacion */}
        <div className="flex gap-6">

          <div className="flex items-center gap-2">
            <span><Phone size={14}/></span> 
            <span>(261) 456-7890</span>
          </div>

          <div className="sm:flex items-center gap-2 hidden">
            <span><MapPin size={14}/></span> 
            <span>Mendoza, Argentina</span>
          </div>

        </div>

        {/* Horario de atención */}
        <div className="md:flex items-center gap-2 hidden">
            <span><Clock size={14}/></span> 
            <span>Lun - Vie: 9:00 - 18:00</span>
        </div>

      </div>
    </div>
  );
}