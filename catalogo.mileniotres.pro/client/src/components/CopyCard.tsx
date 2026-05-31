import { Button } from "@/components/ui/button";
import { Copy } from "@/data/copies";
import { ExternalLink } from "lucide-react";

interface CopyCardProps {
  copy: Copy;
}

export function CopyCard({ copy }: CopyCardProps) {
  const categoryColors: Record<Copy["category"], string> = {
    "presencia-digital": "from-blue-50 to-blue-100 border-blue-200",
    "marketing-activo": "from-purple-50 to-purple-100 border-purple-200",
    "produccion-completa": "from-amber-50 to-amber-100 border-amber-200",
    general: "from-slate-50 to-slate-100 border-slate-200",
  };

  const categoryBadgeColors: Record<Copy["category"], string> = {
    "presencia-digital": "bg-blue-100 text-blue-800",
    "marketing-activo": "bg-purple-100 text-purple-800",
    "produccion-completa": "bg-amber-100 text-amber-800",
    general: "bg-slate-100 text-slate-800",
  };

  const categoryLabels: Record<Copy["category"], string> = {
    "presencia-digital": "Presencia Digital",
    "marketing-activo": "Marketing Activo",
    "produccion-completa": "Producción Completa",
    general: "General",
  };

  return (
    <div
      className={`bg-gradient-to-br ${categoryColors[copy.category]} border rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300`}
    >
      {/* Header Image */}
      {copy.imageUrlCompressed && (
        <div className="relative h-48 overflow-hidden bg-slate-200">
          <img
            src={copy.imageUrlCompressed}
            alt={copy.title}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-black/20"></div>
        </div>
      )}

      {/* Content */}
      <div className="p-6">
        {/* Category Badge */}
        <div className="flex items-center gap-2 mb-3">
          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${categoryBadgeColors[copy.category]}`}>
            {categoryLabels[copy.category]}
          </span>
          <span className="text-2xl">{copy.emoji}</span>
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold text-slate-900 mb-3">{copy.title}</h3>

        {/* Body Text */}
        <p className="text-slate-700 text-sm leading-relaxed mb-4 line-clamp-4">{copy.body}</p>

        {/* CTA Button */}
        <div className="mb-4">
          <a href={copy.ctaLink} target="_blank" rel="noopener noreferrer">
            <Button
              className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold transition-all duration-300"
              size="sm"
            >
              {copy.cta}
              <ExternalLink className="w-4 h-4 ml-2" />
            </Button>
          </a>
        </div>

        {/* Hashtags */}
        <div className="flex flex-wrap gap-2">
          {copy.hashtags.map((tag) => (
            <span key={tag} className="text-xs text-slate-600 font-medium">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
