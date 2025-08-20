import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Card, CardContent } from '@/components/ui/card';
import { Star, Wifi, Car, Waves } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';

const Locations = () => {
  const [searchParams] = useSearchParams();
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const location = searchParams.get('location') || '';

  useEffect(() => {
    fetchProperties();
  }, [location]);

  const fetchProperties = async () => {
    try {
      let query = supabase.from('properties').select('*');
      if (location) {
        query = query.ilike('location', `%${location}%`);
      }
      const { data } = await query.limit(10);
      setProperties(data || []);
    } catch (error) {
      console.error('Error fetching properties:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-2xl font-semibold mb-6">
          {location ? `Stays in ${location}` : 'All Stays'}
        </h1>
        
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="bg-muted h-64 rounded-xl mb-4"></div>
                <div className="bg-muted h-4 rounded mb-2"></div>
                <div className="bg-muted h-4 rounded w-2/3"></div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {properties.map((property: any) => (
              <Link to={`/property/${property.id}`} key={property.id}>
                <Card className="airbnb-card border-0 cursor-pointer">
                  <CardContent className="p-0">
                    <div className="aspect-square overflow-hidden rounded-t-xl">
                      <img
                        src={`https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop&sig=${property.id}`}
                        alt={property.title}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold text-lg truncate">{property.title}</h3>
                        <div className="flex items-center">
                          <Star className="h-4 w-4 fill-current text-yellow-400" />
                          <span className="ml-1 text-sm">4.8</span>
                        </div>
                      </div>
                      <p className="text-muted-foreground text-sm mb-2">{property.property_type}</p>
                      <p className="text-muted-foreground text-sm mb-2">{property.guests} guests · {property.bedrooms} bedrooms · {property.bathrooms} bathrooms</p>
                      <div className="flex items-center space-x-2 mb-3">
                        <Wifi className="h-4 w-4 text-muted-foreground" />
                        <Car className="h-4 w-4 text-muted-foreground" />
                        <Waves className="h-4 w-4 text-muted-foreground" />
                      </div>
                      <p className="font-semibold">${property.price_per_night} <span className="font-normal text-muted-foreground">night</span></p>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
};

export default Locations;