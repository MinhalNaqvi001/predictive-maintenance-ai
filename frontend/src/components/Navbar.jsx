import { useState } from "react";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { name: "Overview", href: "#hero" },
    { name: "Diagnostics", href: "#diagnostics" },
    { name: "Explainability", href: "#explainability" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#05070E]/80 backdrop-blur-xl border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#hero" className="text-xl font-semibold tracking-tight text-[#EAF0FF]">
          Predictive<span className="text-[#3D6BFF]">Maint</span>
        </a>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm text-[#8B97C4] hover:text-[#EAF0FF] transition-colors"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Mobile button */}
        <button
          className="md:hidden text-[#EAF0FF]"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-[#0A1330] border-t border-white/5 px-6 py-4 flex flex-col gap-4">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-[#8B97C4] hover:text-[#EAF0FF]"
            >
              {link.name}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;