import { useState } from 'react';
import { PropertyDetailsData } from './PropertyDetails';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

interface PropertyFormProps {
  initialData?: Partial<PropertyDetailsData>;
  onSubmit: (data: Partial<PropertyDetailsData>) => Promise<void>;
  onCancel: () => void;
}

export function PropertyForm({ initialData, onSubmit, onCancel }: PropertyFormProps) {
  const [formData, setFormData] = useState({
    name: initialData?.name || '',
    type: initialData?.type || 'PG',
    address: initialData?.address || '',
    distance: initialData?.distance || '',
    price: initialData?.price || 0,
    occupancy: initialData?.occupancy || '',
    gender: initialData?.gender || 'Co-ed',
    description: initialData?.description || '',
    phone: initialData?.phone || '',
    email: initialData?.email || '',
    ownerName: initialData?.ownerName || '',
    timings: initialData?.timings || '',
    foodType: (initialData as any)?.foodType || 'Veg',
    amenities: initialData?.amenities?.join(', ') || '',
    rules: initialData?.rules?.join('\n') || '',
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const data: Partial<PropertyDetailsData> = {
        ...formData,
        price: Number(formData.price),
        amenities: formData.amenities.split(',').map(a => a.trim()).filter(Boolean),
        rules: formData.rules.split('\n').filter(Boolean),
        type: formData.type as 'PG' | 'Mess',
        gender: formData.gender as 'Boys' | 'Girls' | 'Co-ed',
        foodType: (formData as any).foodType,
      };

      await onSubmit(data);
    } catch (error) {
      console.error('Error submitting form:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="name">Property Name *</Label>
          <Input
            id="name"
            value={formData.name}
            onChange={(e) => handleChange('name', e.target.value)}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="type">Type *</Label>
          <Select value={formData.type} onValueChange={(value) => handleChange('type', value)}>
            <SelectTrigger id="type">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="PG">PG</SelectItem>
              <SelectItem value="Mess">Mess</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="price">Monthly Rent (₹) *</Label>
          <Input
            id="price"
            type="number"
            value={formData.price}
            onChange={(e) => handleChange('price', e.target.value)}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="distance">Distance from KIET *</Label>
          <Input
            id="distance"
            placeholder="e.g., 0.8 km"
            value={formData.distance}
            onChange={(e) => handleChange('distance', e.target.value)}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="occupancy">Occupancy *</Label>
          <Input
            id="occupancy"
            placeholder="e.g., Single/Double"
            value={formData.occupancy}
            onChange={(e) => handleChange('occupancy', e.target.value)}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="gender">Gender *</Label>
          <Select value={formData.gender} onValueChange={(value) => handleChange('gender', value)}>
            <SelectTrigger id="gender">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Boys">Boys</SelectItem>
              <SelectItem value="Girls">Girls</SelectItem>
              <SelectItem value="Co-ed">Co-ed</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="foodType">Food Type *</Label>
          <Select value={(formData as any).foodType} onValueChange={(value) => handleChange('foodType', value)}>
            <SelectTrigger id="foodType">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Veg">Vegetarian</SelectItem>
              <SelectItem value="Non-Veg">Non-Vegetarian</SelectItem>
              <SelectItem value="Both">Both</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="ownerName">Owner Name *</Label>
          <Input
            id="ownerName"
            value={formData.ownerName}
            onChange={(e) => handleChange('ownerName', e.target.value)}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="phone">Phone Number *</Label>
          <Input
            id="phone"
            type="tel"
            value={formData.phone}
            onChange={(e) => handleChange('phone', e.target.value)}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            value={formData.email}
            onChange={(e) => handleChange('email', e.target.value)}
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="address">Full Address *</Label>
        <Input
          id="address"
          value={formData.address}
          onChange={(e) => handleChange('address', e.target.value)}
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          rows={3}
          value={formData.description}
          onChange={(e) => handleChange('description', e.target.value)}
          placeholder="Describe your property..."
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="amenities">Amenities (comma-separated)</Label>
        <Input
          id="amenities"
          placeholder="e.g., WiFi, Parking, Meals, AC"
          value={formData.amenities}
          onChange={(e) => handleChange('amenities', e.target.value)}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="timings">Timings</Label>
        <Input
          id="timings"
          placeholder="e.g., 24/7 Access with curfew at 10:00 PM"
          value={formData.timings}
          onChange={(e) => handleChange('timings', e.target.value)}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="rules">Rules (one per line)</Label>
        <Textarea
          id="rules"
          rows={4}
          value={formData.rules}
          onChange={(e) => handleChange('rules', e.target.value)}
          placeholder="Entry time: 10:00 PM&#10;No smoking&#10;etc."
        />
      </div>

      <div className="flex gap-3 pt-4">
        <Button type="submit" disabled={loading} className="flex-1">
          {loading ? 'Saving...' : initialData ? 'Update Property' : 'Add Property'}
        </Button>
        <Button type="button" variant="outline" onClick={onCancel} disabled={loading}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
