import { CopyCard } from "@/components/CopyCard";
import { Button } from "@/components/ui/button";
import { copies, contactInfo } from "@/data/copies";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { useState } from "react";

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const categories = [
    { id: "presencia-digital", label: "Presencia Digital", color: "from-blue-500 to-blue-600" },
    { id: "marketing-activo", label: "Marketing Activo", color: "from-purple-500 to-purple-600" },
    { id: "produccion-completa", label: "Producción Completa", color: "from-amber-500 to-amber-600" },
    { id: "general", label: "General", color: "from-slate-500 to-slate-600" },
  ];

  const filteredCopies = selectedCategory
    ? copies.filter((copy) => copy.category === selectedCategory)
    : copies;

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="container py-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-slate-900">
                Catálogo de Servicios
              </h1>
              <p className="text-slate-600 mt-1">Milenio Tres Producciones</p>
            </div>
            <div className="flex flex-col gap-2">
              <a
                href={`https://${contactInfo.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-12 md:py-16">
        <div className="container">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Impulsa tu marca con soluciones integrales
            </h2>
            <p className="text-lg md:text-xl text-blue-100 mb-6">
              Descubre nuestros 21 copys estratégicos diseñados para promocionar tus servicios de
              diseño digital, marketing y producción audiovisual.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="/servicios">
                <Button className="bg-white text-blue-600 hover:bg-blue-50 font-semibold">
                  Ver Catálogo Completo
                </Button>
              </a>
              <a href="https://uko5-lab.netlify.app/#paquetes" target="_blank" rel="noopener noreferrer">
                <Button className="bg-blue-700 hover:bg-blue-800 text-white font-semibold">
                  Ir a UKO5-Lab
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Info Banner */}
      <section className="bg-slate-900 text-white py-8">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-center gap-3">
              <Phone className="w-6 h-6 text-blue-400" />
              <div>
                <p className="text-sm text-slate-400">Teléfono</p>
                <a href={`tel:${contactInfo.phone}`} className="font-semibold hover:text-blue-400">
                  {contactInfo.phone}
                </a>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <MessageCircle className="w-6 h-6 text-green-400" />
              <div>
                <p className="text-sm text-slate-400">WhatsApp</p>
                <a
                  href={`https://${contactInfo.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold hover:text-green-400"
                >
                  {contactInfo.phone}
                </a>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="w-6 h-6 text-orange-400" />
              <div>
                <p className="text-sm text-slate-400">Email</p>
                <a href={`mailto:${contactInfo.email}`} className="font-semibold hover:text-orange-400">
                  {contactInfo.email}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="bg-white py-8 border-b">
        <div className="container">
          <h3 className="text-lg font-semibold text-slate-900 mb-4">Filtrar por categoría:</h3>
          <div className="flex flex-wrap gap-3">
            <Button
              onClick={() => setSelectedCategory(null)}
              variant={selectedCategory === null ? "default" : "outline"}
              className={selectedCategory === null ? "bg-slate-900 text-white" : ""}
            >
              Todos ({copies.length})
            </Button>
            {categories.map((cat) => (
              <Button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                variant={selectedCategory === cat.id ? "default" : "outline"}
                className={
                  selectedCategory === cat.id
                    ? `bg-gradient-to-r ${cat.color} text-white border-0`
                    : ""
                }
              >
                {cat.label} ({copies.filter((c) => c.category === cat.id).length})
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Copies Grid */}
      <section className="py-12 md:py-16">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCopies.map((copy) => (
              <CopyCard key={copy.id} copy={copy} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-12 md:py-16">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">¿Listo para transformar tu marca?</h2>
          <p className="text-lg text-blue-100 mb-8 max-w-2xl mx-auto">
            Contacta con Milenio Tres Producciones hoy y descubre cómo podemos llevar tu negocio al
            siguiente nivel.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={`https://${contactInfo.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
              Contactar por WhatsApp
            </a>
            <a
              href={`mailto:${contactInfo.email}`}
              className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-blue-700 hover:bg-blue-800 text-white rounded-lg font-semibold transition-colors"
            >
              <Mail className="w-5 h-5" />
              Enviar Email
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-8">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h4 className="font-semibold text-white mb-3">Milenio Tres Producciones</h4>
              <p className="text-sm">{contactInfo.business}</p>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-3">Enlaces Rápidos</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a
                    href="https://uko5-lab.netlify.app/#paquetes"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    Paquetes de Diseño
                  </a>
                </li>
                <li>
                  <a
                    href="https://procomercial-uko5.netlify.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    Paquetes de Marketing
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-3">Contacto</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href={`tel:${contactInfo.phone}`} className="hover:text-white transition-colors">
                    {contactInfo.phone}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${contactInfo.email}`} className="hover:text-white transition-colors">
                    {contactInfo.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-700 pt-8 text-center text-sm">
            <p>© 2026 Milenio Tres Producciones. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
