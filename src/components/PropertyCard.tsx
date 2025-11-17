import { MapPin, Users, Utensils, Wifi, Car, Star } from "lucide-react";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface PropertyCardProps {
  id: number;
  name: string;
  type: "PG" | "Mess";
  image: string;
  distance: string;
  price: number;
  rating: number;
  reviews: number;
  occupancy: string;
  amenities: string[];
  address: string;
  gender?: "Boys" | "Girls" | "Co-ed";
  onClick?: () => void;
}

export function PropertyCard({ 
  name, 
  type, 
  image, 
  distance, 
  price, 
  rating, 
  reviews, 
  occupancy, 
  amenities, 
  address,
  gender,
  onClick 
}: PropertyCardProps) {
  const amenityIcons: Record<string, any> = {
    "WiFi": Wifi,
    "Parking": Car,
    "Meals": Utensils,
  };

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-all duration-300 cursor-grab-custom hover-scale-custom hover-glow-custom" onClick={onClick}>
      <div className="grid md:grid-cols-[280px_1fr] gap-4">
        <div className="relative h-64 md:h-full hover-slide-custom">
          <ImageWithFallback 
            src={image} 
            alt={name}
            className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
          />
          <Badge className="absolute top-3 left-3 bg-background border border-border text-foreground">
            {type}
          </Badge>
          {gender && (
            <Badge className="absolute top-3 right-3 bg-primary">
              {gender}
            </Badge>
          )}
        </div>

        <div className="p-5 flex flex-col">
          <div className="flex items-start justify-between gap-4 mb-3">
            <div>
              <h3 className="mb-1">{name}</h3>
              <div className="flex items-center gap-1 text-muted-foreground">
                <MapPin className="w-4 h-4" />
                <span>{address}</span>
              </div>
            </div>
            <div className="text-right">
              <div className="flex items-center gap-1 mb-1">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <span>{rating}</span>
              </div>
              <span className="text-muted-foreground">({reviews} reviews)</span>
            </div>
          </div>

          <div className="flex items-center gap-4 mb-4 text-muted-foreground">
            <div className="flex items-center gap-1">
              <MapPin className="w-4 h-4" />
              <span>{distance} from KIET</span>
            </div>
            <div className="flex items-center gap-1">
              <Users className="w-4 h-4" />
              <span>{occupancy}</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mb-4">
            {amenities.map((amenity) => {
              const Icon = amenityIcons[amenity];
              return (
                <Badge key={amenity} variant="secondary" className="gap-1">
                  {Icon && <Icon className="w-3 h-3" />}
                  {amenity}
                </Badge>
              );
            })}
          </div>

          <div className="flex items-center justify-between mt-auto pt-4 border-t">
            <div>
              <span className="text-muted-foreground">Starting from</span>
              <div>
                <span>₹{price.toLocaleString()}</span>
                <span className="text-muted-foreground">/month</span>
              </div>
            </div>
            <Button onClick={(e: React.MouseEvent) => {
              e.stopPropagation();
              onClick?.();
            }} className="btn-hover-custom cursor-click-custom">View Details</Button>
          </div>
        </div>
      </div>
    </Card>
  );
}
