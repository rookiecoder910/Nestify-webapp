import { X, MapPin, Star, Users, Phone, Mail, Clock, Shield, Wifi, Car, Utensils, Wind, Shirt, Dumbbell, BookOpen, Camera, MessageCircle, Heart } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./ui/dialog";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Separator } from "./ui/separator";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export interface PropertyDetailsData {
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
  foodType?: "Veg" | "Non-Veg" | "Both";
  description?: string;
  phone?: string;
  email?: string;
  ownerName?: string;
  gallery?: string[];
  rules?: string[];
  timings?: string;
  facilities?: Array<{ name: string; icon: string }>;
}

interface PropertyDetailsProps {
  property: PropertyDetailsData | null;
  open: boolean;
  onClose: () => void;
  onSave?: (propertyId: number) => void;
  isSaved?: boolean;
}

const facilityIcons: Record<string, any> = {
  "WiFi": Wifi,
  "Parking": Car,
  "Meals": Utensils,
  "AC": Wind,
  "Laundry": Shirt,
  "Gym": Dumbbell,
  "Study Room": BookOpen,
  "Security": Shield,
  "CCTV": Camera,
};

export function PropertyDetails({ property, open, onClose, onSave, isSaved }: PropertyDetailsProps) {
  if (!property) return null;

  const handleWhatsApp = () => {
    const phone = property.phone?.replace(/\D/g, '');
    const message = encodeURIComponent(`Hi, I'm interested in ${property.name}. Can you provide more details?`);
    window.open(`https://wa.me/${phone}?text=${message}`, '_blank');
  };

  const handleCall = () => {
    window.location.href = `tel:${property.phone}`;
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span>{property.name}</span>
                <Badge>{property.type}</Badge>
                {property.gender && <Badge variant="secondary">{property.gender}</Badge>}
                {property.foodType && (
                  <Badge variant="outline">
                    <Utensils className="w-3 h-3 mr-1" />
                    {property.foodType}
                  </Badge>
                )}
              </div>
              <div className="flex items-center gap-1 text-muted-foreground">
                <MapPin className="w-4 h-4" />
                <span>{property.address}</span>
              </div>
            </div>
            {onSave && (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => onSave(property.id)}
              >
                <Heart className={`w-5 h-5 ${isSaved ? 'fill-red-500 text-red-500' : ''}`} />
              </Button>
            )}
          </DialogTitle>
          <DialogDescription className="sr-only">
            View detailed information about {property.name} including photos, amenities, rules, and contact details.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Image Gallery */}
          <div className="grid grid-cols-2 gap-3">
            <div className="col-span-2 md:col-span-1">
              <ImageWithFallback 
                src={property.image} 
                alt={property.name}
                className="w-full h-80 object-cover rounded-lg"
              />
            </div>
            <div className="col-span-2 md:col-span-1 grid grid-cols-2 gap-3">
              {property.gallery?.map((img, idx) => (
                <ImageWithFallback 
                  key={idx}
                  src={img} 
                  alt={`${property.name} - ${idx + 1}`}
                  className="w-full h-[154px] object-cover rounded-lg"
                />
              ))}
            </div>
          </div>

          {/* Rating and Price */}
          <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                <span>{property.rating}</span>
                <span className="text-muted-foreground">({property.reviews} reviews)</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-muted-foreground" />
                <span>{property.distance} from KIET</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-muted-foreground" />
                <span>{property.occupancy}</span>
              </div>
            </div>
            <div className="text-right">
              <div>
                <span>₹{property.price.toLocaleString()}</span>
                <span className="text-muted-foreground">/month</span>
              </div>
            </div>
          </div>

          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="w-full justify-start">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="amenities">Amenities</TabsTrigger>
              <TabsTrigger value="rules">Rules</TabsTrigger>
              <TabsTrigger value="contact">Contact</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-4">
              <div>
                <h4 className="mb-2">About</h4>
                <p className="text-muted-foreground">
                  {property.description || `${property.name} is a well-maintained ${property.type.toLowerCase()} located just ${property.distance} from KIET College. Offering comfortable accommodation with modern amenities and a friendly environment for students.`}
                </p>
              </div>

              {property.timings && (
                <div>
                  <h4 className="mb-2">Timings</h4>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Clock className="w-4 h-4" />
                    <span>{property.timings}</span>
                  </div>
                </div>
              )}

              <div>
                <h4 className="mb-3">Key Highlights</h4>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {property.amenities.map((amenity) => {
                    const Icon = facilityIcons[amenity] || Shield;
                    return (
                      <div key={amenity} className="flex items-center gap-2 p-3 bg-muted/50 rounded-lg">
                        <Icon className="w-5 h-5 text-primary" />
                        <span>{amenity}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="amenities" className="space-y-4">
              <div>
                <h4 className="mb-3">Available Facilities</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {property.facilities?.map((facility, idx) => {
                    const Icon = facilityIcons[facility.icon] || Shield;
                    return (
                      <div key={idx} className="flex items-start gap-3 p-4 border rounded-lg">
                        <Icon className="w-5 h-5 text-primary mt-0.5" />
                        <div>
                          <div className="font-medium">{facility.name}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="rules" className="space-y-4">
              <div>
                <h4 className="mb-3">Property Rules & Guidelines</h4>
                <ul className="space-y-2">
                  {property.rules?.map((rule, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span className="text-muted-foreground">{rule}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </TabsContent>

            <TabsContent value="contact" className="space-y-4">
              <div className="space-y-4">
                {property.ownerName && (
                  <div>
                    <h4 className="mb-2">Property Owner</h4>
                    <p className="text-muted-foreground">{property.ownerName}</p>
                  </div>
                )}

                <Separator />

                <div className="space-y-3">
                  {property.phone && (
                    <div className="flex items-center gap-3">
                      <Phone className="w-5 h-5 text-muted-foreground" />
                      <a href={`tel:${property.phone}`} className="hover:text-primary transition-colors">
                        {property.phone}
                      </a>
                    </div>
                  )}
                  {property.email && (
                    <div className="flex items-center gap-3">
                      <Mail className="w-5 h-5 text-muted-foreground" />
                      <a href={`mailto:${property.email}`} className="hover:text-primary transition-colors">
                        {property.email}
                      </a>
                    </div>
                  )}
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-muted-foreground mt-0.5" />
                    <span className="text-muted-foreground">{property.address}</span>
                  </div>
                </div>

                <Separator />

                <div className="flex gap-3">
                  <Button onClick={handleCall} className="flex-1">
                    <Phone className="w-4 h-4 mr-2" />
                    Call Now
                  </Button>
                  <Button onClick={handleWhatsApp} variant="outline" className="flex-1">
                    <MessageCircle className="w-4 h-4 mr-2" />
                    WhatsApp
                  </Button>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </DialogContent>
    </Dialog>
  );
}
