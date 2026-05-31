import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { X } from "lucide-react";
import { useState } from "react";

interface ContactFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedService?: string;
}

export function ContactFormModal({ isOpen, onClose, preselectedService }: ContactFormModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: preselectedService || "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const services = [
    "Presencia Digital",
    "Marketing Activo",
    "Producción Completa",
    "Diseño Gráfico",
    "Fotografía Profesional",
    "Producción Audiovisual",
    "Desarrollo Web",
    "E-commerce",
    "Consultoría Estratégica",
    "Otro",
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleServiceChange = (value: string) => {
    setFormData((prev) => ({
      ...prev,
      service: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Construir mensaje para WhatsApp
      const message = `
*NUEVO LEAD - MILENIO TRES PRODUCCIONES*

👤 *Nombre:* ${formData.name}
📧 *Email:* ${formData.email}
📱 *Teléfono:* ${formData.phone}
🏢 *Empresa:* ${formData.company || "No especificada"}
🎯 *Servicio Interesado:* ${formData.service || "No especificado"}

💬 *Mensaje:*
${formData.message}

---
Formulario enviado desde el Catálogo de Servicios
      `.trim();

      // Codificar el mensaje para URL
      const encodedMessage = encodeURIComponent(message);

      // Redirigir a WhatsApp
      window.open(
        `https://wa.me/50242945694?text=${encodedMessage}`,
        "_blank"
      );

      // Mostrar confirmación
      setSubmitSuccess(true);
      setTimeout(() => {
        setFormData({
          name: "",
          email: "",
          phone: "",
          company: "",
          service: preselectedService || "",
          message: "",
        });
        setSubmitSuccess(false);
        onClose();
      }, 2000);
    } catch (error) {
      console.error("Error al enviar:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay semi-transparente */}
      <div
        className="fixed inset-0 bg-black/40 z-40 transition-opacity duration-300"
        onClick={onClose}
        style={{ backdropFilter: "blur(2px)" }}
      />

      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto">
          {/* Header */}
          <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6 flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold">¡Hablemos!</h2>
              <p className="text-sm text-blue-100 mt-1">Cuéntanos sobre tu proyecto</p>
            </div>
            <button
              onClick={onClose}
              className="p-1 hover:bg-white/20 rounded-lg transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Form Content */}
          <div className="p-6">
            {submitSuccess ? (
              <div className="text-center py-8">
                <div className="text-5xl mb-4">✅</div>
                <h3 className="text-xl font-bold text-green-600 mb-2">¡Gracias!</h3>
                <p className="text-slate-600">
                  Tu mensaje ha sido enviado a WhatsApp. Nos pondremos en contacto pronto.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Nombre */}
                <div>
                  <Label htmlFor="name" className="text-sm font-semibold text-slate-900">
                    Nombre Completo *
                  </Label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Juan Pérez"
                    required
                    className="mt-1"
                  />
                </div>

                {/* Email */}
                <div>
                  <Label htmlFor="email" className="text-sm font-semibold text-slate-900">
                    Email *
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="juan@ejemplo.com"
                    required
                    className="mt-1"
                  />
                </div>

                {/* Teléfono */}
                <div>
                  <Label htmlFor="phone" className="text-sm font-semibold text-slate-900">
                    Teléfono *
                  </Label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+502 XXXX XXXX"
                    required
                    className="mt-1"
                  />
                </div>

                {/* Empresa */}
                <div>
                  <Label htmlFor="company" className="text-sm font-semibold text-slate-900">
                    Empresa / Marca
                  </Label>
                  <Input
                    id="company"
                    name="company"
                    type="text"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="Mi Empresa S.A."
                    className="mt-1"
                  />
                </div>

                {/* Servicio */}
                <div>
                  <Label htmlFor="service" className="text-sm font-semibold text-slate-900">
                    Servicio de Interés *
                  </Label>
                  <Select value={formData.service} onValueChange={handleServiceChange}>
                    <SelectTrigger id="service" className="mt-1">
                      <SelectValue placeholder="Selecciona un servicio" />
                    </SelectTrigger>
                    <SelectContent>
                      {services.map((service) => (
                        <SelectItem key={service} value={service}>
                          {service}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Mensaje */}
                <div>
                  <Label htmlFor="message" className="text-sm font-semibold text-slate-900">
                    Cuéntanos sobre tu proyecto *
                  </Label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Describe brevemente qué necesitas..."
                    required
                    className="mt-1 resize-none h-24"
                  />
                </div>

                {/* Botones */}
                <div className="flex gap-3 pt-4">
                  <Button
                    type="button"
                    onClick={onClose}
                    variant="outline"
                    className="flex-1"
                  >
                    Cancelar
                  </Button>
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex-1 bg-green-600 hover:bg-green-700 text-white font-semibold"
                  >
                    {isSubmitting ? "Enviando..." : "Enviar a WhatsApp"}
                  </Button>
                </div>

                {/* Nota */}
                <p className="text-xs text-slate-500 text-center mt-4">
                  Al enviar, serás redirigido a WhatsApp. Los campos marcados con * son obligatorios.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
