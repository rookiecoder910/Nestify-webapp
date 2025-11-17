import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { PropertyDetailsData } from './PropertyDetails';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Plus, Edit, Trash2, Building } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { PropertyForm } from './PropertyForm';
import { projectId } from '../utils/supabase/info';
import { Alert, AlertDescription } from './ui/alert';

export function OwnerDashboard() {
  const { user, accessToken } = useAuth();
  const [properties, setProperties] = useState<PropertyDetailsData[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAddingProperty, setIsAddingProperty] = useState(false);
  const [editingProperty, setEditingProperty] = useState<PropertyDetailsData | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (user?.role === 'owner') {
      fetchMyProperties();
    }
  }, [user]);

  const fetchMyProperties = async () => {
    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-546693f5/properties/my-properties`,
        {
          headers: {
            'Authorization': `Bearer ${accessToken}`,
          },
        }
      );

      if (response.ok) {
        const data = await response.json();
        setProperties(data);
      }
    } catch (err) {
      console.error('Error fetching properties:', err);
      setError('Failed to load your properties');
    } finally {
      setLoading(false);
    }
  };

  const handleAddProperty = async (propertyData: Partial<PropertyDetailsData>) => {
    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-546693f5/properties`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${accessToken}`,
          },
          body: JSON.stringify(propertyData),
        }
      );

      if (!response.ok) {
        throw new Error('Failed to add property');
      }

      setIsAddingProperty(false);
      fetchMyProperties();
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleEditProperty = async (propertyData: Partial<PropertyDetailsData>) => {
    if (!editingProperty) return;

    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-546693f5/properties/${editingProperty.id}`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${accessToken}`,
          },
          body: JSON.stringify(propertyData),
        }
      );

      if (!response.ok) {
        throw new Error('Failed to update property');
      }

      setEditingProperty(null);
      fetchMyProperties();
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleDeleteProperty = async (id: number) => {
    if (!confirm('Are you sure you want to delete this property?')) return;

    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-546693f5/properties/${id}`,
        {
          method: 'DELETE',
          headers: {
            'Authorization': `Bearer ${accessToken}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error('Failed to delete property');
      }

      fetchMyProperties();
    } catch (err: any) {
      setError(err.message);
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">Loading your properties...</div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="mb-2">My Properties</h1>
          <p className="text-muted-foreground">
            Manage your PG and Mess listings
          </p>
        </div>
        <Button onClick={() => setIsAddingProperty(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Add Property
        </Button>
      </div>

      {error && (
        <Alert variant="destructive" className="mb-6">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {properties.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <Building className="w-12 h-12 text-muted-foreground mb-4" />
            <h3 className="mb-2">No properties yet</h3>
            <p className="text-muted-foreground mb-4">
              Add your first property to start listing
            </p>
            <Button onClick={() => setIsAddingProperty(true)}>
              <Plus className="w-4 h-4 mr-2" />
              Add Property
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {properties.map((property) => (
            <Card key={property.id}>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>{property.name}</span>
                  <span className="text-sm bg-primary text-primary-foreground px-2 py-1 rounded">
                    {property.type}
                  </span>
                </CardTitle>
                <CardDescription>{property.address}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Price</span>
                    <span>₹{property.price.toLocaleString()}/mo</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Rating</span>
                    <span>{property.rating} ★ ({property.reviews} reviews)</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Occupancy</span>
                    <span>{property.occupancy}</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1"
                    onClick={() => setEditingProperty(property)}
                  >
                    <Edit className="w-4 h-4 mr-1" />
                    Edit
                  </Button>
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => handleDeleteProperty(property.id)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <Dialog open={isAddingProperty} onOpenChange={setIsAddingProperty}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Add New Property</DialogTitle>
            <DialogDescription>
              Fill in the details of your PG or Mess
            </DialogDescription>
          </DialogHeader>
          <PropertyForm
            onSubmit={handleAddProperty}
            onCancel={() => setIsAddingProperty(false)}
          />
        </DialogContent>
      </Dialog>

      <Dialog open={!!editingProperty} onOpenChange={() => setEditingProperty(null)}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Property</DialogTitle>
            <DialogDescription>
              Update your property details
            </DialogDescription>
          </DialogHeader>
          {editingProperty && (
            <PropertyForm
              initialData={editingProperty}
              onSubmit={handleEditProperty}
              onCancel={() => setEditingProperty(null)}
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
