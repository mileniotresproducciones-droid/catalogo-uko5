import { ServiceCard } from "@/components/ServiceCard";
import { ContactFormModal } from "@/components/ContactFormModal";
import { Button } from "@/components/ui/button";
import { allPackages, allServices } from "@/data/services";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { useState } from "react";

export default function Services() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedSource, setSelectedSource] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<"packages" | "services">("packages");
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [preselectedService, setPreselectedService] = useState<string | undefined>();

  const categories = [
    { id: "design", label: "Diseño", count: allPackages.filter((p) => p.category === "design").length },
    { id: "marketing", label: "Marketing", count: allPackages.filter((p) => p.category === "marketing").length },
    { id: "audiovisual", label: "Audiovisual", count: allPackages.filter((p) => p.category === "audiovisual").length },
    { id: "web", label: "Web", count: allPackages.filter((p) => p.category === "web").length },
  ];

  const sources = [
    { id: "uko5-lab", label: "UKO5-Lab (Diseño)", color: "from-blue-500 to-blue-600" },
    { id: "procomercial", label: "ProComercial (Marketing)", color: "from-purple-500 to-purple-600" },
  ];

  const filteredPackages = allPackages.filter((pkg) => {
    const categoryMatch = !selectedCategory || pkg.category === selectedCategory;
    const sourceMatch = !selectedSource || pkg.source === selectedSource;
    return categoryMatch && sourceMatch;
  });

  const filteredServices = allServices.filter((service) => {
    const categoryMatch = !selectedCategory || service.category === selectedCategory;
    const sourceMatch = !selectedSource || service.source === selectedSource;
    return categoryMatch && sourceMatch;
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-40">
        <div className="container py-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-slate-900">Catálogo de Servicios</h1>
              <p className="text-slate-600 mt-1">Milenio Tres Producciones - Paquetes y Servicios Disponibles</p>
            </div>
            <div className="flex flex-col gap-2">
              <a
                href={`https://wa.me/50242945694`}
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
              Soluciones Integrales para tu Marca
            </h2>
            <p className="text-lg md:text-xl text-blue-100 mb-6">
              Descubre nuestro catálogo completo de servicios y paquetes diseñados para impulsar tu negocio. Desde diseño gráfico hasta producción audiovisual y marketing digital.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button
                onClick={() => setIsContactModalOpen(true)}
                className="bg-white text-blue-600 hover:bg-blue-50 font-semibold"
              >
                Solicitar Información
              </Button>
              <a href="https://wa.me/50242945694" target="_blank" rel="noopener noreferrer">
                <Button className="bg-green-600 hover:bg-green-700 text-white font-semibold">
                  <MessageCircle className="w-4 h-4 mr-2" />
                  WhatsApp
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
                <a href="tel:+50242945694" className="font-semibold hover:text-blue-400">
                  +502 42945694
                </a>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <MessageCircle className="w-6 h-6 text-green-400" />
              <div>
                <p className="text-sm text-slate-400">WhatsApp</p>
                <a
                  href="https://wa.me/50242945694"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold hover:text-green-400"
                >
                  +502 42945694
                </a>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="w-6 h-6 text-orange-400" />
              <div>
                <p className="text-sm text-slate-400">Email</p>
                <a href="mailto:mileniotres.producciones@gmail.com" className="font-semibold hover:text-orange-400">
                  mileniotres.producciones@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* View Mode Toggle */}
      <section className="bg-white py-6 border-b">
        <div className="container">
          <div className="flex items-center gap-3">
            <span className="font-semibold text-slate-900">Ver:</span>
            <div className="flex gap-2">
              <Button
                onClick={() => setViewMode("packages")}
                variant={viewMode === "packages" ? "default" : "outline"}
                className={viewMode === "packages" ? "bg-blue-600 text-white" : ""}
              >
                Paquetes Prediseñados
              </Button>
              <Button
                onClick={() => setViewMode("services")}
                variant={viewMode === "services" ? "default" : "outline"}
                className={viewMode === "services" ? "bg-blue-600 text-white" : ""}
              >
                Servicios Individuales
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="bg-white py-8 border-b">
        <div className="container">
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold text-slate-900 mb-3">Filtrar por categoría:</h3>
              <div className="flex flex-wrap gap-2">
                <Button
                  onClick={() => setSelectedCategory(null)}
                  variant={selectedCategory === null ? "default" : "outline"}
                  className={selectedCategory === null ? "bg-slate-900 text-white" : ""}
                >
                  Todas las categorías
                </Button>
                {categories.map((cat) => (
                  <Button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    variant={selectedCategory === cat.id ? "default" : "outline"}
                    className={selectedCategory === cat.id ? "bg-blue-600 text-white border-0" : ""}
                  >
                    {cat.label} ({cat.count})
                  </Button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-slate-900 mb-3">Filtrar por fuente:</h3>
              <div className="flex flex-wrap gap-2">
                <Button
                  onClick={() => setSelectedSource(null)}
                  variant={selectedSource === null ? "default" : "outline"}
                  className={selectedSource === null ? "bg-slate-900 text-white" : ""}
                >
                  Todas las fuentes
                </Button>
                {sources.map((src) => (
                  <Button
                    key={src.id}
                    onClick={() => setSelectedSource(src.id)}
                    variant={selectedSource === src.id ? "default" : "outline"}
                    className={
                      selectedSource === src.id
                        ? `bg-gradient-to-r ${src.color} text-white border-0`
                        : ""
                    }
                  >
                    {src.label}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-12 md:py-16">
        <div className="container">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-slate-900">
              {viewMode === "packages" ? "Paquetes Prediseñados" : "Servicios Individuales"}
            </h2>
            <Button
              onClick={() => setIsContactModalOpen(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold"
            >
              Contactar Ahora
            </Button>
          </div>

          {viewMode === "packages" && filteredPackages.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPackages.map((pkg) => (
                <ServiceCard key={pkg.id} item={pkg} isPackage={true} />
              ))}
            </div>
          )}

          {viewMode === "services" && filteredServices.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredServices.map((service) => (
                <ServiceCard key={service.id} item={service} isPackage={false} />
              ))}
            </div>
          )}

          {viewMode === "packages" && filteredPackages.length === 0 && (
            <div className="text-center py-12">
              <p className="text-slate-600 text-lg">No hay paquetes que coincidan con los filtros seleccionados.</p>
            </div>
          )}

          {viewMode === "services" && filteredServices.length === 0 && (
            <div className="text-center py-12">
              <p className="text-slate-600 text-lg">No hay servicios que coincidan con los filtros seleccionados.</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-12 md:py-16">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">¿Listo para transformar tu marca?</h2>
          <p className="text-lg text-blue-100 mb-8 max-w-2xl mx-auto">
            Contacta con Milenio Tres Producciones hoy y descubre cómo podemos llevar tu negocio al siguiente nivel.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={() => setIsContactModalOpen(true)}
              className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
            >
              Contactar Ahora
            </Button>
            <a
              href={`https://wa.me/50242945694`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
              Enviar WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Contact Form Modal */}
      <ContactFormModal
        isOpen={isContactModalOpen}
        onClose={() => setIsContactModalOpen(false)}
        preselectedService={preselectedService}
      />

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-8">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h4 className="font-semibold text-white mb-3">Milenio Tres Producciones</h4>
              <p className="text-sm">Laboratorio Creativo - Diseño, Marketing y Producción Audiovisual</p>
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
                  <a href="tel:+50242945694" className="hover:text-white transition-colors">
                    +502 42945694
                  </a>
                </li>
                <li>
                  <a href="mailto:mileniotres.producciones@gmail.com" className="hover:text-white transition-colors">
                    mileniotres.producciones@gmail.com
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
