import React, { useEffect, useRef } from 'react';
import { HeritageItem } from '../types';

interface MapExplorerProps {
  items: HeritageItem[];
  onSelectItem: (id: string) => void;
  selectedCategory: string;
}

const CATEGORY_EMOJIS: Record<string, string> = {
  Architecture: '🏛️',
  Art: '🎨',
  Crafts: '🏺',
  Cuisine: '🍛',
  Music: '🎵',
  Dance: '💃',
  Clothing: '👘',
  Festivals: '🎆',
  Languages: '🗣️',
  Folklore: '📖'
};

const CATEGORY_COLORS: Record<string, string> = {
  Architecture: '#B95C38', // Terracotta
  Art: '#D4AF37',        // Gold
  Crafts: '#75331B',      // Dark Terracotta
  Cuisine: '#E09F87',     // Peach
  Music: '#1B2A4A',       // Indigo
  Dance: '#1E3A2F',       // Deep Green
  Clothing: '#D46E4B',    // Light Terracotta
  Festivals: '#C5A028',   // Gold-Dark
  Languages: '#4A3228',   // Brown
  Folklore: '#2B3D5E'     // Indigo-Light
};

export const MapExplorer: React.FC<MapExplorerProps> = ({ items, onSelectItem, selectedCategory }) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);
  const markersRef = useRef<any[]>([]);

  // Setup global callback for map popup button click
  useEffect(() => {
    (window as any).onMapExploreClick = (id: string) => {
      onSelectItem(id);
    };
    return () => {
      delete (window as any).onMapExploreClick;
    };
  }, [onSelectItem]);

  // Initial map setup
  useEffect(() => {
    const L = (window as any).L;
    if (!L || !mapContainerRef.current || mapInstanceRef.current) return;

    // Center of India coordinates
    const map = L.map(mapContainerRef.current, {
      center: [21.7679, 78.8718],
      zoom: 5,
      zoomControl: true,
      scrollWheelZoom: true
    });

    // Premium light map tiles
    L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
      subdomains: 'abcd',
      maxZoom: 20
    }).addTo(map);

    mapInstanceRef.current = map;

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  // Update markers when items change
  useEffect(() => {
    const L = (window as any).L;
    const map = mapInstanceRef.current;
    if (!L || !map) return;

    // Clear existing markers
    markersRef.current.forEach(marker => marker.remove());
    markersRef.current = [];

    // Add new markers
    items.forEach(item => {
      if (!item.latitude || !item.longitude) return;

      const emoji = CATEGORY_EMOJIS[item.category] || '📍';
      const color = CATEGORY_COLORS[item.category] || '#B95C38';

      // Custom HTML Pin Marker
      const customIcon = L.divIcon({
        html: `
          <div class="relative flex items-center justify-center w-9 h-9 rounded-full shadow-lg border-2 border-cream transition-transform duration-200 hover:scale-110" style="background-color: ${color}">
            <span class="text-base">${emoji}</span>
            <div class="absolute -bottom-1 w-2 h-2 rotate-45" style="background-color: ${color}"></div>
          </div>
        `,
        className: 'custom-map-pin',
        iconSize: [36, 36],
        iconAnchor: [18, 36],
        popupAnchor: [0, -36]
      });

      // HTML for the Leaflet popup
      const popupContent = `
        <div class="w-64 font-sans overflow-hidden">
          <img src="${item.image_url}" class="w-full h-32 object-cover" alt="${item.name}" />
          <div class="p-3 bg-cream">
            <span class="inline-block text-[9px] font-bold uppercase tracking-wider text-cream px-2 py-0.5 rounded-full mb-1" style="background-color: ${color}">
              ${item.category}
            </span>
            <h3 class="font-serif text-sm font-bold text-indigo leading-tight mt-0.5">${item.name}</h3>
            <p class="text-[10px] text-indigo/60 font-semibold mb-1">${item.location}</p>
            <p class="text-xs text-indigo/80 line-clamp-2 mt-1 leading-snug mb-3">${item.description}</p>
            <button onclick="window.onMapExploreClick('${item.id}')" class="w-full bg-terracotta text-cream text-[11px] font-bold py-1.5 rounded-lg hover:bg-terracotta-dark shadow-sm transition-colors text-center uppercase tracking-wider">
              Explore Details
            </button>
          </div>
        </div>
      `;

      const marker = L.marker([item.latitude, item.longitude], { icon: customIcon })
        .addTo(map)
        .bindPopup(popupContent);

      markersRef.current.push(marker);
    });

    // Auto pan/zoom map to fit pins
    if (items.length > 0 && map) {
      const group = new L.featureGroup(markersRef.current);
      map.fitBounds(group.getBounds().pad(0.15));
    }
  }, [items]);

  return (
    <div className="relative w-full h-[550px] rounded-2xl overflow-hidden border border-indigo/10 shadow-md">
      {/* Floating Legend */}
      <div className="absolute top-3 right-3 z-[1000] bg-cream/90 backdrop-blur-md p-3 rounded-xl border border-indigo/10 shadow-lg text-[10px] max-h-48 overflow-y-auto space-y-1.5 hidden md:block">
        <h4 className="font-bold text-indigo uppercase tracking-wider mb-2 border-b border-indigo/5 pb-1">Legend</h4>
        {Object.keys(CATEGORY_EMOJIS).map(cat => (
          <div key={cat} className="flex items-center gap-2">
            <span className="text-xs">{CATEGORY_EMOJIS[cat]}</span>
            <span className="font-semibold text-indigo/80">{cat}</span>
          </div>
        ))}
      </div>

      <div ref={mapContainerRef} className="w-full h-full z-10" />
    </div>
  );
};
