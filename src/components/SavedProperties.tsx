import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { PropertyDetailsData } from './PropertyDetails';
import { PropertyCard } from './PropertyCard';
import { projectId } from '../utils/supabase/info';
import { Heart } from 'lucide-react';
import { Alert, AlertDescription } from './ui/alert';

interface SavedPropertiesProps {
  onPropertyClick: (property: PropertyDetailsData) => void;
}

export function SavedProperties({ onPropertyClick }: SavedPropertiesProps) {
  const { accessToken, user } = useAuth();
  const [savedProperties, setSavedProperties] = useState<PropertyDetailsData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (accessToken && user) {
      fetchSavedProperties();
    } else {
      setLoading(false);
    }
  }, [accessToken, user]);

  const fetchSavedProperties = async () => {
    if (!accessToken) {
      setLoading(false);
      return;
    }
    
    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-546693f5/saved-properties`,
        {
          headers: {
            'Authorization': `Bearer ${accessToken}`,
            'Content-Type': 'application/json',
          },
        }
      );

      if (response.ok) {
        const savedIds = await response.json();
        
        // Fetch all properties
        const propertiesResponse = await fetch(
          `https://${projectId}.supabase.co/functions/v1/make-server-546693f5/properties`,
          {
            headers: {
              'Authorization': `Bearer ${accessToken}`,
              'Content-Type': 'application/json',
            },
          }
        );

        if (propertiesResponse.ok) {
          const allProperties = await propertiesResponse.json();
          const saved = allProperties.filter((p: PropertyDetailsData) => savedIds.includes(p.id));
          setSavedProperties(saved);
        }
      }
    } catch (error) {
      console.error('Error fetching saved properties:', error);
      setError('Failed to load saved properties');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">Loading saved properties...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Alert className="max-w-md mx-auto">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="mb-2">Saved Properties</h1>
        <p className="text-muted-foreground">
          {savedProperties.length} saved {savedProperties.length === 1 ? 'property' : 'properties'}
        </p>
      </div>

      {savedProperties.length === 0 ? (
        <div className="text-center py-12">
          <Heart className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="mb-2">No saved properties yet</h3>
          <p className="text-muted-foreground">
            Save properties you're interested in to view them later
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {savedProperties.map((property) => (
            <PropertyCard 
              key={property.id} 
              {...property} 
              onClick={() => onPropertyClick(property)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
