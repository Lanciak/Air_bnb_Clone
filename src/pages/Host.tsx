import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Plus, Eye, Edit, Trash2, Calendar, Users, MapPin } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { toast } from '@/hooks/use-toast';
import CreateListing from '@/components/host/CreateListing';
import EditListing from '@/components/host/EditListing';

const Host = () => {
  const location = useLocation();
  const { user } = useAuth();
  const [properties, setProperties] = useState([]);
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedProperty, setSelectedProperty] = useState(null);

  useEffect(() => {
    if (user) {
      fetchHostData();
    }
  }, [user]);

  const fetchHostData = async () => {
    try {
      // Fetch host properties
      const { data: propertiesData } = await supabase
        .from('properties')
        .select('*')
        .eq('host_id', user.id);

      // Fetch reservations for host properties
      const { data: reservationsData } = await supabase
        .from('reservations')
        .select(`
          *,
          properties (title, location),
          profiles (full_name)
        `)
        .in('property_id', propertiesData?.map(p => p.id) || []);

      setProperties(propertiesData || []);
      setReservations(reservationsData || []);
    } catch (error) {
      console.error('Error fetching host data:', error);
      toast({
        title: "Error",
        description: "Failed to load dashboard data",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteProperty = async (propertyId) => {
    try {
      const { error } = await supabase
        .from('properties')
        .delete()
        .eq('id', propertyId);

      if (error) throw error;

      setProperties(prev => prev.filter(p => p.id !== propertyId));
      toast({
        title: "Success",
        description: "Property deleted successfully",
      });
    } catch (error) {
      console.error('Error deleting property:', error);
      toast({
        title: "Error",
        description: "Failed to delete property",
        variant: "destructive",
      });
    }
  };

  const handleDeleteReservation = async (reservationId) => {
    try {
      const { error } = await supabase
        .from('reservations')
        .delete()
        .eq('id', reservationId);

      if (error) throw error;

      setReservations(prev => prev.filter(r => r.id !== reservationId));
      toast({
        title: "Success",
        description: "Reservation cancelled successfully",
      });
    } catch (error) {
      console.error('Error deleting reservation:', error);
      toast({
        title: "Error",
        description: "Failed to cancel reservation",
        variant: "destructive",
      });
    }
  };

  if (!user || user.user_type !== 'host') {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <h1 className="text-2xl font-semibold mb-4">Access Denied</h1>
            <p className="text-muted-foreground">You need to be logged in as a host to access this page.</p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse">
            <div className="h-8 bg-muted rounded w-1/4 mb-6"></div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="h-64 bg-muted rounded"></div>
              ))}
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <Routes>
        <Route path="/create" element={<CreateListing onSuccess={fetchHostData} />} />
        <Route path="/edit/:id" element={<EditListing onSuccess={fetchHostData} />} />
        <Route path="/*" element={
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="mb-8">
              <h1 className="text-3xl font-bold mb-2">Welcome back, {user.full_name}!</h1>
              <p className="text-muted-foreground">Manage your listings and reservations</p>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Total Listings</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{properties.length}</div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Active Reservations</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{reservations.length}</div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Total Revenue</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">
                    ${reservations.reduce((sum, r) => sum + Number(r.total_cost), 0).toLocaleString()}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Floating Action Tabs */}
            <div className="fixed bottom-6 right-6 z-50">
              <div className="bg-white rounded-full shadow-lg border p-2 flex flex-col space-y-2">
                <Link to="/host/create">
                  <Button size="sm" className="rounded-full">
                    <Plus className="h-4 w-4 mr-2" />
                    Create Listing
                  </Button>
                </Link>
              </div>
            </div>

            <Tabs defaultValue="listings" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="listings">My Listings</TabsTrigger>
                <TabsTrigger value="reservations">Reservations</TabsTrigger>
              </TabsList>
              
              <TabsContent value="listings" className="space-y-6">
                {properties.length === 0 ? (
                  <Card>
                    <CardContent className="py-12 text-center">
                      <MapPin className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                      <h3 className="text-lg font-semibold mb-2">No listings yet</h3>
                      <p className="text-muted-foreground mb-4">
                        Create your first listing to start hosting guests
                      </p>
                      <Link to="/host/create">
                        <Button>
                          <Plus className="h-4 w-4 mr-2" />
                          Create Your First Listing
                        </Button>
                      </Link>
                    </CardContent>
                  </Card>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {properties.map((property) => (
                      <Card key={property.id} className="group hover:shadow-lg transition-shadow">
                        <CardContent className="p-0">
                          <div className="aspect-square overflow-hidden rounded-t-lg">
                            <img
                              src={`https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop&sig=${property.id}`}
                              alt={property.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                          </div>
                          <div className="p-4">
                            <div className="flex items-start justify-between mb-2">
                              <h3 className="font-semibold text-lg truncate pr-2">{property.title}</h3>
                              <Badge variant={property.is_active ? "default" : "secondary"}>
                                {property.is_active ? "Active" : "Inactive"}
                              </Badge>
                            </div>
                            <p className="text-muted-foreground text-sm mb-2">{property.location}</p>
                            <p className="text-muted-foreground text-sm mb-3">
                              {property.guests} guests · {property.bedrooms} bedrooms · {property.bathrooms} bathrooms
                            </p>
                            <p className="font-semibold mb-4">
                              ${property.price_per_night} <span className="font-normal text-muted-foreground">per night</span>
                            </p>
                            <div className="flex space-x-2">
                              <Link to={`/property/${property.id}`} className="flex-1">
                                <Button variant="outline" size="sm" className="w-full">
                                  <Eye className="h-4 w-4 mr-2" />
                                  View
                                </Button>
                              </Link>
                              <Link to={`/host/edit/${property.id}`} className="flex-1">
                                <Button variant="outline" size="sm" className="w-full">
                                  <Edit className="h-4 w-4 mr-2" />
                                  Edit
                                </Button>
                              </Link>
                              <Button 
                                variant="outline" 
                                size="sm" 
                                onClick={() => handleDeleteProperty(property.id)}
                                className="text-destructive hover:text-destructive"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </TabsContent>
              
              <TabsContent value="reservations" className="space-y-6">
                {reservations.length === 0 ? (
                  <Card>
                    <CardContent className="py-12 text-center">
                      <Calendar className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                      <h3 className="text-lg font-semibold mb-2">No reservations yet</h3>
                      <p className="text-muted-foreground">
                        Reservations for your listings will appear here
                      </p>
                    </CardContent>
                  </Card>
                ) : (
                  <Card>
                    <CardHeader>
                      <CardTitle>Recent Reservations</CardTitle>
                      <CardDescription>Manage your property bookings</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="overflow-x-auto">
                        <table className="w-full">
                          <thead>
                            <tr className="border-b">
                              <th className="text-left py-3 px-4">Guest</th>
                              <th className="text-left py-3 px-4">Property</th>
                              <th className="text-left py-3 px-4">Check-in</th>
                              <th className="text-left py-3 px-4">Check-out</th>
                              <th className="text-left py-3 px-4">Guests</th>
                              <th className="text-left py-3 px-4">Total</th>
                              <th className="text-left py-3 px-4">Status</th>
                              <th className="text-left py-3 px-4">Actions</th>
                            </tr>
                          </thead>
                          <tbody>
                            {reservations.map((reservation) => (
                              <tr key={reservation.id} className="border-b">
                                <td className="py-3 px-4">
                                  <div>
                                    <p className="font-medium">{reservation.profiles?.full_name || 'Unknown Guest'}</p>
                                  </div>
                                </td>
                                <td className="py-3 px-4">
                                  <div>
                                    <p className="font-medium">{reservation.properties?.title}</p>
                                    <p className="text-sm text-muted-foreground">{reservation.properties?.location}</p>
                                  </div>
                                </td>
                                <td className="py-3 px-4">{new Date(reservation.check_in_date).toLocaleDateString()}</td>
                                <td className="py-3 px-4">{new Date(reservation.check_out_date).toLocaleDateString()}</td>
                                <td className="py-3 px-4">{reservation.guest_count}</td>
                                <td className="py-3 px-4 font-semibold">${reservation.total_cost}</td>
                                <td className="py-3 px-4">
                                  <Badge variant={reservation.status === 'confirmed' ? 'default' : 'secondary'}>
                                    {reservation.status}
                                  </Badge>
                                </td>
                                <td className="py-3 px-4">
                                  <Button 
                                    variant="outline" 
                                    size="sm" 
                                    onClick={() => handleDeleteReservation(reservation.id)}
                                    className="text-destructive hover:text-destructive"
                                  >
                                    <Trash2 className="h-4 w-4" />
                                  </Button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </TabsContent>
            </Tabs>
          </div>
        } />
      </Routes>
      
      <Footer />
    </div>
  );
};

export default Host;