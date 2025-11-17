import { Slider } from "./ui/slider";
import { Checkbox } from "./ui/checkbox";
import { Label } from "./ui/label";
import { Button } from "./ui/button";
import { Card } from "./ui/card";

export function FilterSidebar() {
  return (
    <Card className="p-5 sticky top-24 hover-glow-custom transition-all duration-300">
      <h3 className="mb-4">Filters</h3>
      
      <div className="space-y-6">
        <div>
          <label className="mb-3 block">Price Range</label>
          <Slider defaultValue={[5000, 15000]} max={30000} step={500} />
          <div className="flex justify-between mt-2 text-muted-foreground">
            <span>₹5,000</span>
            <span>₹15,000</span>
          </div>
        </div>

        <div>
          <label className="mb-3 block">Property Type</label>
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Checkbox id="pg" defaultChecked />
              <Label htmlFor="pg" className="cursor-pointer-custom hover:text-primary transition-colors duration-200">PG</Label>
            </div>
            <div className="flex items-center gap-2">
              <Checkbox id="mess" defaultChecked />
              <Label htmlFor="mess" className="cursor-pointer-custom hover:text-primary transition-colors duration-200">Mess</Label>
            </div>
          </div>
        </div>

        <div>
          <label className="mb-3 block">Gender</label>
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Checkbox id="boys" />
              <Label htmlFor="boys" className="cursor-pointer-custom hover:text-primary transition-colors duration-200">Boys</Label>
            </div>
            <div className="flex items-center gap-2">
              <Checkbox id="girls" />
              <Label htmlFor="girls" className="cursor-pointer-custom hover:text-primary transition-colors duration-200">Girls</Label>
            </div>
            <div className="flex items-center gap-2">
              <Checkbox id="coed" />
              <Label htmlFor="coed" className="cursor-pointer-custom hover:text-primary transition-colors duration-200">Co-ed</Label>
            </div>
          </div>
        </div>

        <div>
          <label className="mb-3 block">Amenities</label>
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Checkbox id="wifi" />
              <Label htmlFor="wifi" className="cursor-pointer-custom hover:text-primary transition-colors duration-200">WiFi</Label>
            </div>
            <div className="flex items-center gap-2">
              <Checkbox id="parking" />
              <Label htmlFor="parking" className="cursor-pointer-custom hover:text-primary transition-colors duration-200">Parking</Label>
            </div>
            <div className="flex items-center gap-2">
              <Checkbox id="meals" />
              <Label htmlFor="meals" className="cursor-pointer-custom hover:text-primary transition-colors duration-200">Meals Included</Label>
            </div>
            <div className="flex items-center gap-2">
              <Checkbox id="ac" />
              <Label htmlFor="ac" className="cursor-pointer-custom hover:text-primary transition-colors duration-200">AC Rooms</Label>
            </div>
            <div className="flex items-center gap-2">
              <Checkbox id="laundry" />
              <Label htmlFor="laundry" className="cursor-pointer-custom hover:text-primary transition-colors duration-200">Laundry</Label>
            </div>
          </div>
        </div>

        <div>
          <label className="mb-3 block">Occupancy</label>
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Checkbox id="single" />
              <Label htmlFor="single" className="cursor-pointer-custom hover:text-primary transition-colors duration-200">Single</Label>
            </div>
            <div className="flex items-center gap-2">
              <Checkbox id="double" />
              <Label htmlFor="double" className="cursor-pointer-custom hover:text-primary transition-colors duration-200">Double</Label>
            </div>
            <div className="flex items-center gap-2">
              <Checkbox id="triple" />
              <Label htmlFor="triple" className="cursor-pointer-custom hover:text-primary transition-colors duration-200">Triple+</Label>
            </div>
          </div>
        </div>

        <Button variant="outline" className="w-full btn-hover-custom cursor-click-custom">Clear All Filters</Button>
      </div>
    </Card>
  );
}
