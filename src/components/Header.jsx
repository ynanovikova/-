import { Phone, Mail } from "lucide-react";

export default function Header() {
  return (
    <header className="bg-[#1f2a38] text-white">
      <div className="max-w-6xl mx-auto flex justify-between items-center py-4 px-4">
        <h1 className="text-xl font-bold text-yellow-500">
          STOPRADIATORS
        </h1>
        <div className="flex gap-6 items-center text-sm">
          <div className="flex items-center gap-2">
            <Phone size={16} />
            <span>8 (812) 245-26-45</span>
          </div>
          <div className="flex items-center gap-2">
            <Mail size={16} />
            <span>info@stopradiators.ru</span>
          </div>
        </div>
      </div>
    </header>
  );
}
