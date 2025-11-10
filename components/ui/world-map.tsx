// components/ui/world-map.tsx
interface WorldMapProps {
  className?: string;
  onLoad?: () => void;
}

export default function WorldMap({ className = "", onLoad }: WorldMapProps) {
  return (
    <svg 
      viewBox="0 0 1000 500" 
      className={className}
      onLoad={onLoad}
    >
      <path
        d="M781.68,324.4l-2.31,8.68l-12.53,4.23l-3.75-4.4l-1.82,0.5l3.4,13.12l5.09,0.57l6.79,2.57v2.57l3.11-0.57l4.53-6.27v-5.13l2.55-5.13l2.83,0.57l-3.4-7.13l-0.52-4.59L781.68,324.4L781.68,324.4z"
        fill="currentColor"
      />
      {/* Aquí van más paths del mapa mundial - Puedes encontrar el SVG completo en recursos como SimpleMaps o similar */}
    </svg>
  );
}