import { Search, SlidersHorizontal, MapPin } from "lucide-react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Tabs, TabsList, TabsTrigger } from "./ui/tabs";

export function SearchSection() {
  return (
    <div className="bg-gradient-to-br from-primary/5 to-primary/10 py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-2 text-muted-foreground mb-3">
            <MapPin className="w-4 h-4" />
            <span>Near KIET College, Ghaziabad</span>
          </div>
          
          <h1 className="mb-6">Find Your Perfect Stay</h1>
          
          <Tabs defaultValue="all" className="mb-6">
            <TabsList>
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="pg">PG</TabsTrigger>
              <TabsTrigger value="mess">Mess</TabsTrigger>
            </TabsList>
          </Tabs>

          <div className="bg-card border border-border rounded-lg shadow-lg p-4 flex gap-3 hover-glow-custom transition-all duration-300">
            <div className="flex-1 flex items-center gap-3 border-r pr-3">
              <Search className="w-5 h-5 text-muted-foreground" />
              <Input 
                placeholder="Search by name, location, or amenities..." 
                className="border-0 focus-visible:ring-0 bg-transparent px-0 cursor-text transition-all duration-200"
              />
            </div>
            <Button className="btn-hover-custom cursor-click-custom">
              Search
            </Button>
            <Button variant="outline" size="icon" className="btn-hover-custom cursor-click-custom">
              <SlidersHorizontal className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}