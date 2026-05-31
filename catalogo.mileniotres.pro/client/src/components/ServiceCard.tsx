import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Package, Service } from "@/data/services";
import { CheckCircle2, ExternalLink, Zap } from "lucide-react";

interface ServiceCardProps {
  item: Service | Package;
  isPackage?: boolean;
}

export function ServiceCard({ item, isPackage = false }: ServiceCardProps) {
  const impactColors = {
    high: "bg-red-100 text-red-800",
    medium: "bg-yellow-100 text-yellow-800",
    low: "bg-blue-100 text-blue-800",
  };

  const easeColors = {
    high: "bg-green-100 text-green-800",
    medium: "bg-orange-100 text-orange-800",
    low: "bg-purple-100 text-purple-800",
  };

  const impactLabels = {
    high: "Alto Impacto",
    medium: "Impacto Medio",
    low: "Impacto Bajo",
  };

  const easeLabels = {
    high: "Fácil de Implementar",
    medium: "Implementación Media",
    low: "Implementación Compleja",
  };

  const sourceColors = {
    "uko5-lab": "from-blue-50 to-blue-100 border-blue-200",
    procomercial: "from-purple-50 to-purple-100 border-purple-200",
  };

  const sourceLabels = {
    "uko5-lab": "UKO5-Lab",
    procomercial: "ProComercial",
  };

  return (
    <div
      className={`bg-gradient-to-br ${sourceColors[item.source]} border rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300 flex flex-col h-full`}
    >
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-800 to-slate-900 text-white p-4">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="text-lg font-bold flex-1">{item.name}</h3>
          {item.featured && (
            <Badge className="bg-yellow-500 text-yellow-900 text-xs font-semibold">
              ⭐ Destacado
            </Badge>
          )}
        </div>
        {isPackage && "price" in item && (
          <div className="text-2xl font-bold text-yellow-400">{item.price}</div>
        )}
        {isPackage && "monthlyHours" in item && item.monthlyHours && (
          <div className="text-sm text-slate-300">{item.monthlyHours}</div>
        )}
      </div>

      {/* Content */}
      <div className="p-4 flex-1 flex flex-col">
        {/* Description */}
        <p className="text-sm text-slate-700 mb-4 line-clamp-3">{item.description}</p>

        {/* Tagline for packages */}
        {isPackage && "tagline" in item && item.tagline && (
          <p className="text-xs font-semibold text-blue-600 mb-3 italic">{item.tagline}</p>
        )}

        {/* Impact & Ease Badges */}
        <div className="flex flex-wrap gap-2 mb-4">
          <Badge className={`text-xs font-semibold ${impactColors[item.impact]}`}>
            <Zap className="w-3 h-3 mr-1 inline" />
            {impactLabels[item.impact]}
          </Badge>
          <Badge className={`text-xs font-semibold ${easeColors[item.ease]}`}>
            {easeLabels[item.ease]}
          </Badge>
        </div>

        {/* Features */}
        <div className="mb-4">
          <h4 className="text-xs font-semibold text-slate-900 mb-2">Incluye:</h4>
          <ul className="space-y-1">
            {item.features.slice(0, 4).map((feature, idx) => (
              <li key={idx} className="text-xs text-slate-700 flex items-start gap-2">
                <CheckCircle2 className="w-3 h-3 mt-0.5 text-green-600 flex-shrink-0" />
                <span>{feature}</span>
              </li>
            ))}
            {item.features.length > 4 && (
              <li className="text-xs text-slate-600 font-semibold">
                +{item.features.length - 4} características más
              </li>
            )}
          </ul>
        </div>

        {/* Source Badge */}
        <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-200">
          <Badge className="text-xs bg-slate-200 text-slate-800">{sourceLabels[item.source]}</Badge>
          <a href={item.link || "#"} target="_blank" rel="noopener noreferrer">
            <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white text-xs">
              Ver Más
              <ExternalLink className="w-3 h-3 ml-1" />
            </Button>
          </a>
        </div>
      </div>
    </div>
  );
}
