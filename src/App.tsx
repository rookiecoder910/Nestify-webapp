import { useState, useEffect } from "react";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import { ThemeProvider } from "./contexts/ThemeContext";
import { Header } from "./components/Header";
import { SearchSection } from "./components/SearchSection";
import { FilterSidebar } from "./components/FilterSidebar";
import { PropertyCard } from "./components/PropertyCard";
import { PropertyDetails, PropertyDetailsData } from "./components/PropertyDetails";
import { LoginPage } from "./components/Auth/LoginPage";
import { SignupPage } from "./components/Auth/SignupPage";
import { OwnerDashboard } from "./components/OwnerDashboard";
import { SavedProperties } from "./components/SavedProperties";
import { MapView } from "./components/MapView";
import { LoadingPage } from "./components/ui/loading";
import { ErrorBoundary } from "./components/ErrorBoundary";
import { projectId } from "./utils/supabase/info";
import { MapIcon, List } from "lucide-react";
import { Button } from "./components/ui/button";

// Mock data for initial display
const mockPropertiesData: PropertyDetailsData[] = [
  {
    id: 1,
    name: "Elite Boys PG",
    type: "PG",
    image: "https://images.unsplash.com/photo-1623334663819-1bb79f9f03f8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBob3N0ZWwlMjByb29tfGVufDF8fHx8MTc1OTU3MzI5Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    distance: "0.8 km",
    price: 8500,
    rating: 4.5,
    reviews: 142,
    occupancy: "Single/Double",
    amenities: ["WiFi", "Parking", "Meals"],
    address: "Ghaziabad-Meerut Road, Ghaziabad",
    gender: "Boys",
    foodType: "Both",
    description: "Elite Boys PG offers premium accommodation for students with modern facilities and a comfortable living environment.",
    phone: "+91 98765 43210",
    email: "contact@eliteboyspg.com",
    ownerName: "Rajesh Kumar",
    gallery: [
      "https://images.unsplash.com/photo-1616418928117-4e6d19be2df1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3p5JTIwYmVkcm9vbSUyMGludGVyaW9yfGVufDF8fHx8MTc1OTUzMDYwMnww&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1715310306143-787865a1b538?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3N0ZWwlMjBjb21tb24lMjBhcmVhfGVufDF8fHx8MTc1OTQ5MjE0OHww&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1720213620000-83166fc0af2b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50JTIwa2l0Y2hlbiUyMGRpbmluZ3xlbnwxfHx8fDE3NTk1OTAyODl8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1568760649164-794833a3e826?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidWlsZGluZyUyMGV4dGVyaW9yJTIwYXBhcnRtZW50c3xlbnwxfHx8fDE3NTk1OTAyODl8MA&ixlib=rb-4.1.0&q=80&w=1080",
    ],
    rules: [
      "Entry time: 10:00 PM on weekdays, 11:00 PM on weekends",
      "Visitors allowed only in common areas with prior permission",
      "Smoking and alcohol strictly prohibited",
    ],
    timings: "24/7 Access with curfew at 10:00 PM",
    facilities: [
      { name: "High-speed WiFi (100 Mbps)", icon: "WiFi" },
      { name: "Two-wheeler and Four-wheeler Parking", icon: "Parking" },
      { name: "3 Meals a Day (Breakfast, Lunch, Dinner)", icon: "Meals" },
      { name: "24/7 Security with CCTV", icon: "Security" },
    ],
  },
  {
    id: 2,
    name: "Student's Delight Mess",
    type: "Mess",
    image: "https://images.unsplash.com/photo-1671508658503-6d9cb57e662d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaW5pbmclMjBoYWxsJTIwZm9vZHxlbnwxfHx8fDE3NTk1NzMyOTh8MA&ixlib=rb-4.1.0&q=80&w=1080",
    distance: "0.5 km",
    price: 3500,
    rating: 4.3,
    reviews: 215,
    occupancy: "Unlimited",
    amenities: ["Meals", "Hygiene"],
    address: "College Road, KIET Campus Area",
    gender: "Co-ed",
    foodType: "Both",
    description: "Popular mess service providing delicious and hygienic home-cooked meals for students.",
    phone: "+91 98765 43212",
    email: "orders@studentsdelight.com",
    ownerName: "Anil Verma",
    gallery: [],
    rules: [
      "Meal timings must be strictly followed",
      "Advance notice required for meal cancellations",
    ],
    timings: "Breakfast: 7:30-9:30 AM, Lunch: 12:30-2:30 PM, Dinner: 7:30-9:30 PM",
    facilities: [
      { name: "3 Meals Daily", icon: "Meals" },
      { name: "Hygienic Kitchen", icon: "Meals" },
    ],
  },
  {
    id: 3,
    name: "Comfort Stay PG",
    type: "PG",
    image: "https://images.unsplash.com/photo-1554995207-c18c203602cb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    distance: "1.2 km",
    price: 7000,
    rating: 4.1,
    reviews: 98,
    occupancy: "Single/Triple",
    amenities: ["WiFi", "Laundry", "Meals"],
    address: "Sector 5, Ghaziabad",
    gender: "Girls",
    foodType: "Veg",
    description: "Clean and secure PG with friendly staff and quick access to college shuttle routes.",
    phone: "+91 91234 56789",
    email: "hello@comfortstay.com",
    ownerName: "Suman Gupta",
    gallery: [],
    rules: ["No loud music after 10 PM", "Maintain cleanliness"],
    timings: "24/7 access",
    facilities: [
      { name: "WiFi (50 Mbps)", icon: "WiFi" },
      { name: "On-site Laundry", icon: "Laundry" },
    ],
  },
  {
    id: 4,
    name: "Sunrise Boys PG",
    type: "PG",
    image: "https://images.unsplash.com/photo-1542317854-8e7f1d8d2a2e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    distance: "0.6 km",
    price: 8000,
    rating: 4.4,
    reviews: 56,
    occupancy: "Single/Double",
    amenities: ["WiFi", "Meals", "Parking"],
    address: "Near Bus Stand, Ghaziabad",
    gender: "Boys",
    foodType: "Both",
    description: "Budget-friendly PG with nutritious meals and reliable security.",
    phone: "+91 99876 54321",
    email: "contact@sunrisepg.com",
    ownerName: "Vikas Sharma",
    gallery: [],
    rules: ["Visitors allowed till 9 PM", "Maintain ID at entry"],
    timings: "24/7 with staff on-site",
    facilities: [
      { name: "Meals Included", icon: "Meals" },
      { name: "Bicycle Parking", icon: "Parking" },
    ],
  },
  {
    id: 5,
    name: "Metro Lodge PG",
    type: "PG",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    distance: "2.0 km",
    price: 6000,
    rating: 3.9,
    reviews: 34,
    occupancy: "Double/Triple",
    amenities: ["WiFi", "TV"],
    address: "Sector 12, Ghaziabad",
    gender: "Co-ed",
    foodType: "Veg",
    description: "Simple PG for students looking for economical stays near transit routes.",
    phone: "+91 90000 11111",
    email: "info@metrolodge.com",
    ownerName: "Ramesh Patel",
    gallery: [],
    rules: ["Guest entry allowed with permission", "No pets"],
    timings: "Access between 6 AM - 11 PM",
    facilities: [
      { name: "Shared TV", icon: "TV" },
      { name: "Basic WiFi", icon: "WiFi" },
    ],
  },
  {
    id: 6,
    name: "Green Valley PG",
    type: "PG",
    image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    distance: "1.6 km",
    price: 9200,
    rating: 4.7,
    reviews: 189,
    occupancy: "Single",
    amenities: ["WiFi", "AC", "Meals"],
    address: "Green Park, Ghaziabad",
    gender: "Girls",
    foodType: "Both",
    description: "Premium girls PG with AC rooms, housekeeping and modern amenities.",
    phone: "+91 91111 22222",
    email: "stay@greenvalley.com",
    ownerName: "Priya Singh",
    gallery: [],
    rules: ["Curfew at 11 PM", "Prior permission for guests"],
    timings: "24/7 with gated security",
    facilities: [
      { name: "AC Rooms", icon: "AC" },
      { name: "Housekeeping", icon: "Cleaning" },
    ],
  },
  {
    id: 7,
    name: "Budget Inn PG",
    type: "PG",
    image: "https://images.unsplash.com/photo-1600585154208-2f7b9d0b1d58?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    distance: "0.4 km",
    price: 5000,
    rating: 3.8,
    reviews: 22,
    occupancy: "Triple",
    amenities: ["Meals"],
    address: "Near College Gate, Ghaziabad",
    gender: "Co-ed",
    foodType: "Veg",
    description: "No-frills PG ideal for short stays and tight budgets.",
    phone: "+91 90012 34567",
    email: "booking@budgetinn.com",
    ownerName: "Mukesh Rao",
    gallery: [],
    rules: ["Advance payment preferred", "No loud parties"],
    timings: "Check-in 8 AM - 10 PM",
    facilities: [
      { name: "Meals", icon: "Meals" },
    ],
  },
];

function AppContent() {
  const { user, loading: authLoading } = useAuth();
  const [currentPage, setCurrentPage] = useState<'home' | 'dashboard' | 'saved' | 'map' | 'login' | 'signup'>('home');
  const [properties, setProperties] = useState<PropertyDetailsData[]>(mockPropertiesData);
  const [selectedProperty, setSelectedProperty] = useState<PropertyDetailsData | null>(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [savedPropertyIds, setSavedPropertyIds] = useState<number[]>([]);
  const [showMapView, setShowMapView] = useState(false);

  useEffect(() => {
    // Fetch properties from server
    fetchProperties();
    if (user) {
      fetchSavedProperties();
    }
  }, [user]);

  const fetchProperties = async () => {
    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-546693f5/properties`,
        {
          headers: {
            'Content-Type': 'application/json',
          },
        }
      );
      if (response.ok) {
        const data = await response.json();
        if (data.length > 0) {
          setProperties(data);
        }
      } else {
        console.error('Failed to fetch properties:', response.status);
      }
    } catch (error) {
      console.error('Error fetching properties:', error);
    }
  };

  const fetchSavedProperties = async () => {
    if (!user) return;
    
    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-546693f5/saved-properties`,
        {
          headers: {
            'Authorization': `Bearer ${user.id}`,
            'Content-Type': 'application/json',
          },
        }
      );
      if (response.ok) {
        const saved = await response.json();
        setSavedPropertyIds(saved);
      }
    } catch (error) {
      console.error('Error fetching saved properties:', error);
    }
  };

  const handlePropertyClick = (property: PropertyDetailsData) => {
    setSelectedProperty(property);
    setIsDetailsOpen(true);
  };

  const handleCloseDetails = () => {
    setIsDetailsOpen(false);
    setTimeout(() => setSelectedProperty(null), 300);
  };

  const handleSaveProperty = async (propertyId: number) => {
    if (!user) {
      setCurrentPage('login');
      return;
    }

    const isSaved = savedPropertyIds.includes(propertyId);
    
    try {
      const url = `https://${projectId}.supabase.co/functions/v1/make-server-546693f5/saved-properties/${propertyId}`;
      const method = isSaved ? 'DELETE' : 'POST';
      
      const response = await fetch(url, {
        method,
        headers: {
          'Authorization': `Bearer ${user.id}`,
          'Content-Type': 'application/json',
        },
      });

      if (response.ok) {
        if (isSaved) {
          setSavedPropertyIds((prev: number[]) => prev.filter((id: number) => id !== propertyId));
        } else {
          setSavedPropertyIds((prev: number[]) => [...prev, propertyId]);
        }
      }
    } catch (error) {
      console.error('Error saving/unsaving property:', error);
    }
  };

  const handleNavigate = (page: 'home' | 'dashboard' | 'saved' | 'map') => {
    setCurrentPage(page);
    setShowMapView(page === 'map');
  };

  if (authLoading) {
    return <LoadingPage message="Initializing..." />;
  }

  // Auth pages
  if (currentPage === 'login') {
    return (
      <LoginPage 
        onSuccess={() => setCurrentPage('home')}
        onSwitchToSignup={() => setCurrentPage('signup')}
      />
    );
  }

  if (currentPage === 'signup') {
    return (
      <SignupPage 
        onSuccess={() => setCurrentPage('home')}
        onSwitchToLogin={() => setCurrentPage('login')}
      />
    );
  }

  // Owner dashboard
  if (currentPage === 'dashboard' && user?.role === 'owner') {
    return (
      <div className="min-h-screen bg-background">
        <Header 
          onNavigate={handleNavigate}
          onShowAuth={() => setCurrentPage('login')}
        />
        <OwnerDashboard />
      </div>
    );
  }

  // Saved properties page
  if (currentPage === 'saved' && user?.role === 'user') {
    return (
      <div className="min-h-screen bg-background">
        <Header 
          onNavigate={handleNavigate}
          onShowAuth={() => setCurrentPage('login')}
        />
        <SavedProperties onPropertyClick={handlePropertyClick} />
        <PropertyDetails 
          property={selectedProperty}
          open={isDetailsOpen}
          onClose={handleCloseDetails}
          onSave={handleSaveProperty}
          isSaved={selectedProperty ? savedPropertyIds.includes(selectedProperty.id) : false}
        />
      </div>
    );
  }

  // Home page with listings
  return (
    <div className="min-h-screen bg-background">
      <Header 
        onNavigate={handleNavigate}
        onShowAuth={() => setCurrentPage('login')}
      />
      <SearchSection />
      
      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-[280px_1fr] gap-8">
          <aside className="hidden lg:block">
            <FilterSidebar />
          </aside>
          
          <main>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2>Available Properties</h2>
                <p className="text-muted-foreground">
                  {properties.length} properties found near KIET College
                </p>
              </div>
              <div className="flex items-center gap-3">
                <select className="border border-border rounded-md px-4 py-2 bg-background text-foreground cursor-pointer-custom hover:border-primary transition-all duration-200 hover-glow-custom">
                  <option>Sort by: Recommended</option>
                  <option>Price: Low to High</option>
                  <option>Price: High to Low</option>
                  <option>Rating: High to Low</option>
                  <option>Distance: Near to Far</option>
                </select>
                <Button
                  variant={showMapView ? "default" : "outline"}
                  size="icon"
                  onClick={() => setShowMapView(!showMapView)}
                  className="btn-hover-custom cursor-click-custom"
                >
                  {showMapView ? <List className="w-4 h-4" /> : <MapIcon className="w-4 h-4" />}
                </Button>
              </div>
            </div>

            {showMapView ? (
              <MapView 
                properties={properties}
                onPropertyClick={handlePropertyClick}
                selectedPropertyId={selectedProperty?.id}
              />
            ) : (
              <div className="space-y-6">
                {properties.map((property) => (
                  <PropertyCard 
                    key={property.id} 
                    {...property} 
                    onClick={() => handlePropertyClick(property)}
                  />
                ))}
              </div>
            )}
          </main>
        </div>
      </div>

      <PropertyDetails 
        property={selectedProperty}
        open={isDetailsOpen}
        onClose={handleCloseDetails}
        onSave={user?.role === 'user' ? handleSaveProperty : undefined}
        isSaved={selectedProperty ? savedPropertyIds.includes(selectedProperty.id) : false}
      />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <AuthProvider>
          <AppContent />
        </AuthProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
