import { useEffect, useRef, useCallback, useState } from 'react';
import { PropertyDetailsData } from './PropertyDetails';
import { MapPin, Maximize2, Minimize2, Navigation } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';

interface MapViewProps {
  properties: PropertyDetailsData[];
  onPropertyClick: (property: PropertyDetailsData) => void;
  selectedPropertyId?: number;
}

export function MapView({ properties, onPropertyClick, selectedPropertyId }: MapViewProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);
  const markersRef = useRef<any[]>([]);
  const kietMarkerRef = useRef<any>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isMapLoaded, setIsMapLoaded] = useState(false);
  const [hoveredPropertyId, setHoveredPropertyId] = useState<number | null>(null);

  // KIET College coordinates
  const KIET_LOCATION: [number, number] = [28.7533, 77.4993];

  // Generate better distributed positions around KIET
  const getPropertyLocation = useCallback((property: PropertyDetailsData, index: number): [number, number] => {
    const distanceKm = parseFloat(property.distance);
    
    // Use golden angle for better distribution
    const goldenAngle = 137.508;
    const angle = (index * goldenAngle) % 360;
    
    // Add some randomness to make it look more natural
    const randomOffset = (Math.random() - 0.5) * 0.3;
    
    const lat = KIET_LOCATION[0] + ((distanceKm + randomOffset) / 111) * Math.cos(angle * Math.PI / 180);
    const lng = KIET_LOCATION[1] + ((distanceKm + randomOffset) / (111 * Math.cos(KIET_LOCATION[0] * Math.PI / 180))) * Math.sin(angle * Math.PI / 180);
    
    return [lat, lng];
  }, []);

  // Initialize map
  useEffect(() => {
    const loadMap = async () => {
      if (typeof window === 'undefined' || mapInstanceRef.current) return;

      try {
        // Load Leaflet CSS
        if (!document.querySelector('link[href*="leaflet.css"]')) {
          const link = document.createElement('link');
          link.rel = 'stylesheet';
          link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
          link.integrity = 'sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=';
          link.crossOrigin = '';
          document.head.appendChild(link);
        }

        // Load Leaflet JS
        const leafletModule = await import('leaflet');
        const L = leafletModule.default || leafletModule;

        // Fix default icon issue
        delete (L.Icon.Default.prototype as any)._getIconUrl;
        L.Icon.Default.mergeOptions({
          iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
          iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
          shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
        });

        if (!mapRef.current) return;

        // Initialize map with better options
        const map = L.map(mapRef.current, {
          center: KIET_LOCATION,
          zoom: 14,
          zoomControl: false,
          scrollWheelZoom: true,
          doubleClickZoom: true,
          touchZoom: true,
        });

        // Add zoom control to top-right
        L.control.zoom({ position: 'topright' }).addTo(map);

        // Add better tile layer with dark mode support
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
          attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
          maxZoom: 19,
          minZoom: 11,
        }).addTo(map);

        // Add KIET College marker with custom icon
        const kietIcon = L.divIcon({
          className: 'custom-kiet-icon',
          html: `
            <div style="
              background: linear-gradient(135deg, #030213 0%, #1e1b4b 100%);
              color: white;
              padding: 8px 12px;
              border-radius: 8px;
              font-size: 13px;
              font-weight: 600;
              white-space: nowrap;
              box-shadow: 0 4px 12px rgba(0,0,0,0.3);
              border: 2px solid white;
              position: relative;
            ">
              🎓 KIET College
              <div style="
                position: absolute;
                bottom: -8px;
                left: 50%;
                transform: translateX(-50%);
                width: 0;
                height: 0;
                border-left: 8px solid transparent;
                border-right: 8px solid transparent;
                border-top: 8px solid white;
              "></div>
            </div>
          `,
          iconSize: [120, 40],
          iconAnchor: [60, 44],
        });

        kietMarkerRef.current = L.marker(KIET_LOCATION, { 
          icon: kietIcon,
          zIndexOffset: 1000 
        }).addTo(map);

        // Add circle around KIET to show coverage area
        L.circle(KIET_LOCATION, {
          color: '#030213',
          fillColor: '#030213',
          fillOpacity: 0.05,
          radius: 2000, // 2km radius
          weight: 1,
          opacity: 0.3,
        }).addTo(map);

        mapInstanceRef.current = map;
        setIsMapLoaded(true);

        // Initial markers update
        updateMarkers(L, map);
      } catch (error) {
        console.error('Error loading map:', error);
      }
    };

    loadMap();

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  // Update markers when properties or selection changes
  useEffect(() => {
    if (mapInstanceRef.current && isMapLoaded) {
      const loadLeaflet = async () => {
        const leafletModule = await import('leaflet');
        const L = leafletModule.default || leafletModule;
        updateMarkers(L, mapInstanceRef.current);
      };
      loadLeaflet();
    }
  }, [properties, selectedPropertyId, hoveredPropertyId, isMapLoaded]);

  const updateMarkers = useCallback(async (L: any, map: any) => {
    // Clear existing property markers
    markersRef.current.forEach(marker => marker.remove());
    markersRef.current = [];

    properties.forEach((property, index) => {
      const [lat, lng] = getPropertyLocation(property, index);
      const isSelected = property.id === selectedPropertyId;
      const isHovered = property.id === hoveredPropertyId;

      const markerIcon = L.divIcon({
        className: 'custom-property-icon',
        html: `
          <div style="
            background-color: ${isSelected || isHovered ? '#030213' : 'white'};
            color: ${isSelected || isHovered ? 'white' : '#030213'};
            border: 2px solid ${isSelected ? '#030213' : isHovered ? '#4f46e5' : '#e5e7eb'};
            padding: 6px 12px;
            border-radius: 20px;
            font-size: 12px;
            white-space: nowrap;
            cursor: pointer;
            box-shadow: ${isSelected || isHovered ? '0 4px 12px rgba(0,0,0,0.25)' : '0 2px 8px rgba(0,0,0,0.15)'};
            font-weight: ${isSelected || isHovered ? '600' : '500'};
            transition: all 0.2s ease;
            transform: scale(${isSelected || isHovered ? '1.1' : '1'});
            z-index: ${isSelected || isHovered ? '1000' : '500'};
          ">
            ₹${property.price.toLocaleString()}
          </div>
        `,
        iconSize: [30, 30],
        iconAnchor: [15, 15],
      });

      const marker = L.marker([lat, lng], { 
        icon: markerIcon,
        riseOnHover: true,
      })
        .addTo(map)
        .on('click', () => {
          onPropertyClick(property);
          // Smooth pan to marker
          map.setView([lat, lng], Math.max(map.getZoom(), 15), {
            animate: true,
            duration: 0.5,
          });
        })
        .on('mouseover', () => {
          setHoveredPropertyId(property.id);
          marker.openPopup();
        })
        .on('mouseout', () => {
          setHoveredPropertyId(null);
          if (!isSelected) {
            marker.closePopup();
          }
        });

      // Enhanced popup
      const popupContent = `
        <div style="min-width: 220px; font-family: system-ui, -apple-system, sans-serif;">
          <div style="
            background: linear-gradient(135deg, #030213 0%, #1e1b4b 100%);
            color: white;
            padding: 12px;
            margin: -12px -12px 12px -12px;
            border-radius: 8px 8px 0 0;
          ">
            <strong style="font-size: 14px;">${property.name}</strong>
          </div>
          <div style="padding: 4px 0;">
            <div style="color: #666; font-size: 12px; margin-bottom: 8px;">
              ${property.type} • ${property.distance} from KIET
            </div>
            <div style="
              font-weight: 700;
              font-size: 16px;
              color: #030213;
              margin-bottom: 8px;
            ">
              ₹${property.price.toLocaleString()}/month
            </div>
            ${property.amenities ? `
              <div style="
                display: flex;
                gap: 4px;
                flex-wrap: wrap;
                margin-top: 8px;
              ">
                ${property.amenities.slice(0, 3).map(amenity => `
                  <span style="
                    background: #f3f4f6;
                    padding: 2px 8px;
                    border-radius: 12px;
                    font-size: 10px;
                    color: #4b5563;
                  ">${amenity}</span>
                `).join('')}
              </div>
            ` : ''}
          </div>
        </div>
      `;

      marker.bindPopup(popupContent, {
        closeButton: true,
        maxWidth: 250,
        className: 'custom-popup',
      });

      if (isSelected) {
        marker.openPopup();
      }

      markersRef.current.push(marker);
    });
  }, [properties, selectedPropertyId, hoveredPropertyId, onPropertyClick, getPropertyLocation]);

  // Center on KIET
  const handleCenterOnKiet = () => {
    if (mapInstanceRef.current) {
      mapInstanceRef.current.setView(KIET_LOCATION, 14, {
        animate: true,
        duration: 0.5,
      });
    }
  };

  // Toggle fullscreen
  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  return (
    <>
      <Card className={`
        overflow-hidden relative transition-all duration-300
        ${isFullscreen ? 'fixed inset-4 z-50 h-auto' : 'h-[500px]'}
      `}>
        <div ref={mapRef} className="w-full h-full" />
        
        {/* Info overlay */}
        <div className="absolute top-4 left-4 bg-background/95 backdrop-blur-sm border border-border p-3 rounded-lg shadow-lg z-[1000] max-w-xs">
          <div className="flex items-center gap-2 text-sm font-semibold mb-2">
            <MapPin className="w-4 h-4 text-primary" />
            <span>Properties near KIET College</span>
          </div>
          <p className="text-xs text-muted-foreground mb-2">
            {properties.length} properties available
          </p>
          <p className="text-xs text-muted-foreground">
            Click markers to view details • Hover for preview
          </p>
        </div>

        {/* Controls */}
        <div className="absolute top-4 right-4 flex flex-col gap-2 z-[1000]">
          <Button
            variant="secondary"
            size="icon"
            onClick={handleCenterOnKiet}
            className="bg-background/95 backdrop-blur-sm shadow-lg hover:bg-background"
            title="Center on KIET College"
          >
            <Navigation className="w-4 h-4" />
          </Button>
          
          <Button
            variant="secondary"
            size="icon"
            onClick={toggleFullscreen}
            className="bg-background/95 backdrop-blur-sm shadow-lg hover:bg-background"
            title={isFullscreen ? 'Exit fullscreen' : 'Fullscreen'}
          >
            {isFullscreen ? (
              <Minimize2 className="w-4 h-4" />
            ) : (
              <Maximize2 className="w-4 h-4" />
            )}
          </Button>
        </div>

        {/* Legend */}
        <div className="absolute bottom-4 left-4 bg-background/95 backdrop-blur-sm border border-border p-3 rounded-lg shadow-lg z-[1000]">
          <div className="text-xs font-semibold mb-2">Legend</div>
          <div className="flex flex-col gap-2 text-xs">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-gradient-to-br from-[#030213] to-[#1e1b4b] border border-white"></div>
              <span>KIET College</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-white border-2 border-gray-300"></div>
              <span>Available Property</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[#030213] border-2 border-[#030213]"></div>
              <span>Selected Property</span>
            </div>
          </div>
        </div>

        {/* Loading state */}
        {!isMapLoaded && (
          <div className="absolute inset-0 flex items-center justify-center bg-background/80 backdrop-blur-sm z-[2000]">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
              <p className="text-sm text-muted-foreground">Loading map...</p>
            </div>
          </div>
        )}
      </Card>

        {/* Custom styles */}
      <style>{`
        .custom-popup .leaflet-popup-content-wrapper {
          border-radius: 12px;
          padding: 12px;
        }
        .custom-popup .leaflet-popup-tip {
          background: white;
        }
        .leaflet-container {
          font-family: system-ui, -apple-system, sans-serif;
        }
      `}</style>
    </>
  );
}