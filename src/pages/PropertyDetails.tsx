import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { 
  Star, Wifi, Car, Waves, Users, Bed, Bath, MapPin, 
  Shield, CheckCircle, Calendar, MessageCircle, Share,
  Heart, Copy, Zap
} from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ReservationCard from '@/components/ReservationCard';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { toast } from '@/hooks/use-toast';

const PropertyDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [property, setProperty] = useState(null);
  const [host, setHost] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [amenities, setAmenities] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPropertyDetails();
  }, [id]);

  const fetchPropertyDetails = async () => {
    try {
      // Fetch property details
      const { data: propertyData } = await supabase
        .from('properties')
        .select('*')
        .eq('id', id)
        .single();

      if (propertyData) {
        setProperty(propertyData);

        // Fetch host details
        const { data: hostData } = await supabase
          .from('profiles')
          .select('*')
          .eq('user_id', propertyData.host_id)
          .single();

        setHost(hostData);

        // Fetch property amenities
        const { data: amenitiesData } = await supabase
          .from('property_amenities')
          .select(`
            amenities (name, icon)
          `)
          .eq('property_id', id);

        setAmenities(amenitiesData?.map(pa => pa.amenities) || []);

        // Fetch property reviews
        const { data: reviewsData } = await supabase
          .from('property_reviews')
          .select(`
            *,
            profiles (full_name)
          `)
          .eq('property_id', id)
          .order('created_at', { ascending: false })
          .limit(3);

        setReviews(reviewsData || []);
      }
    } catch (error) {
      console.error('Error fetching property details:', error);
      toast({
        title: "Error",
        description: "Failed to load property details",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleContactHost = () => {
    if (!user) {
      toast({
        title: "Please log in",
        description: "You need to be logged in to contact the host",
        variant: "destructive",
      });
      navigate('/auth');
      return;
    }
    
    toast({
      title: "Contact Host",
      description: "Contact feature coming soon!",
    });
  };

  const calculateNights = () => {
    const checkIn = new Date();
    const checkOut = new Date();
    checkOut.setDate(checkOut.getDate() + 7);
    return 7;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse space-y-8">
            <div className="h-8 bg-muted rounded w-1/3"></div>
            <div className="h-96 bg-muted rounded"></div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-6">
                <div className="h-32 bg-muted rounded"></div>
                <div className="h-48 bg-muted rounded"></div>
              </div>
              <div className="h-96 bg-muted rounded"></div>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (!property) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <h1 className="text-2xl font-semibold mb-4">Property Not Found</h1>
            <p className="text-muted-foreground">The property you're looking for doesn't exist.</p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const nights = calculateNights();

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Property Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold mb-2">{property.title}</h1>
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center space-x-4 text-sm">
              <div className="flex items-center">
                <Star className="h-4 w-4 fill-current text-yellow-400 mr-1" />
                <span className="font-semibold">4.8</span>
                <span className="text-muted-foreground ml-1">({reviews.length} reviews)</span>
              </div>
              <span className="text-muted-foreground">•</span>
              <div className="flex items-center">
                <MapPin className="h-4 w-4 text-muted-foreground mr-1" />
                <span className="underline">{property.location}</span>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm">
                <Share className="h-4 w-4 mr-2" />
                Share
              </Button>
              <Button variant="ghost" size="sm">
                <Heart className="h-4 w-4 mr-2" />
                Save
              </Button>
            </div>
          </div>
        </div>

        {/* Property Images */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-2 mb-8 rounded-xl overflow-hidden">
          <div className="aspect-square">
            <img
              src={`https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=800&fit=crop&sig=${property.id}`}
              alt={property.title}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="grid grid-cols-2 gap-2">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="aspect-square">
                <img
                  src={`https://images.unsplash.com/photo-${1570129477909 + i}-${i * 123456789}?w=400&h=400&fit=crop`}
                  alt={`${property.title} ${i + 2}`}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Property Overview */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-2xl font-semibold">{property.property_type} hosted by {host?.full_name || 'Host'}</h2>
                  <p className="text-muted-foreground">
                    {property.guests} guests · {property.bedrooms} bedrooms · {property.bedrooms} beds · {property.bathrooms} bathrooms
                  </p>
                </div>
                <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-white font-semibold">
                  {host?.full_name?.[0] || 'H'}
                </div>
              </div>
              
              <Separator className="my-6" />

              {/* Special Features */}
              <div className="space-y-4">
                {property.self_check_in && (
                  <div className="flex items-start space-x-4">
                    <CheckCircle className="h-6 w-6 text-green-500 mt-1" />
                    <div>
                      <h3 className="font-semibold">Self check-in</h3>
                      <p className="text-muted-foreground">Check yourself in with the keypad.</p>
                    </div>
                  </div>
                )}
                
                {property.enhanced_cleaning && (
                  <div className="flex items-start space-x-4">
                    <Zap className="h-6 w-6 text-primary mt-1" />
                    <div>
                      <h3 className="font-semibold">Enhanced Clean</h3>
                      <p className="text-muted-foreground">This host committed to Airbnb's 5-step enhanced cleaning process.</p>
                    </div>
                  </div>
                )}
                
                <div className="flex items-start space-x-4">
                  <Calendar className="h-6 w-6 text-muted-foreground mt-1" />
                  <div>
                    <h3 className="font-semibold">Free cancellation before check-in</h3>
                    <p className="text-muted-foreground">Get a full refund if you change your mind.</p>
                  </div>
                </div>
              </div>
            </div>

            <Separator />

            {/* Description */}
            <div>
              <p className="text-foreground leading-relaxed">{property.description}</p>
            </div>

            <Separator />

            {/* Sleep Info */}
            <div>
              <h3 className="text-xl font-semibold mb-4">Where you'll sleep</h3>
              <Card className="p-6">
                <div className="flex items-center space-x-4">
                  <Bed className="h-8 w-8 text-muted-foreground" />
                  <div>
                    <h4 className="font-semibold">Bedroom</h4>
                    <p className="text-muted-foreground">{property.bedrooms} bed{property.bedrooms !== 1 ? 's' : ''}</p>
                  </div>
                </div>
              </Card>
            </div>

            <Separator />

            {/* Amenities */}
            <div>
              <h3 className="text-xl font-semibold mb-4">What this place offers</h3>
              <div className="grid grid-cols-2 gap-4">
                {amenities.map((amenity, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <Wifi className="h-5 w-5 text-muted-foreground" />
                    <span>{amenity.name}</span>
                  </div>
                ))}
                {amenities.length === 0 && (
                  <>
                    <div className="flex items-center space-x-3">
                      <Wifi className="h-5 w-5 text-muted-foreground" />
                      <span>Wifi</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Car className="h-5 w-5 text-muted-foreground" />
                      <span>Free parking</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Waves className="h-5 w-5 text-muted-foreground" />
                      <span>Pool</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Shield className="h-5 w-5 text-muted-foreground" />
                      <span>Security system</span>
                    </div>
                  </>
                )}
              </div>
            </div>

            <Separator />

            {/* Location */}
            <div>
              <h3 className="text-xl font-semibold mb-4">{nights} nights in {property.location}</h3>
              <div className="h-64 bg-muted rounded-lg flex items-center justify-center">
                <p className="text-muted-foreground">Interactive map would go here</p>
              </div>
            </div>
          </div>

          {/* Reservation Card */}
          <div className="lg:sticky lg:top-8 lg:self-start">
            <ReservationCard 
              property={property} 
              onReservationSuccess={() => {
                toast({
                  title: "Reservation Successful!",
                  description: "Your booking has been confirmed.",
                });
              }}
            />
          </div>
        </div>

        {/* Reviews Section */}
        <div className="mt-12">
          <div className="flex items-center space-x-4 mb-6">
            <Star className="h-6 w-6 fill-current text-yellow-400" />
            <h3 className="text-xl font-semibold">4.8 · {reviews.length} reviews</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {reviews.length > 0 ? (
              reviews.map((review) => (
                <Card key={review.id} className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-semibold">
                      {review.profiles?.full_name?.[0] || 'G'}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <h4 className="font-semibold">{review.profiles?.full_name || 'Guest'}</h4>
                        <div className="flex">
                          {[...Array(Math.floor(review.rating))].map((_, i) => (
                            <Star key={i} className="h-4 w-4 fill-current text-yellow-400" />
                          ))}
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">
                        {new Date(review.created_at).toLocaleDateString()}
                      </p>
                      <p className="text-foreground">{review.review_text}</p>
                    </div>
                  </div>
                </Card>
              ))
            ) : (
              // Generic reviews when no reviews exist
              <>
                <Card className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-semibold">
                      S
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <h4 className="font-semibold">Sarah</h4>
                        <div className="flex">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className="h-4 w-4 fill-current text-yellow-400" />
                          ))}
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">March 2024</p>
                      <p className="text-foreground">Amazing stay! The place was exactly as described and the host was very responsive.</p>
                    </div>
                  </div>
                </Card>
                
                <Card className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-white font-semibold">
                      M
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <h4 className="font-semibold">Michael</h4>
                        <div className="flex">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className="h-4 w-4 fill-current text-yellow-400" />
                          ))}
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">February 2024</p>
                      <p className="text-foreground">Perfect location and beautifully decorated. Would definitely stay again!</p>
                    </div>
                  </div>
                </Card>
                
                <Card className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center text-white font-semibold">
                      E
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <h4 className="font-semibold">Emily</h4>
                        <div className="flex">
                          {[...Array(4)].map((_, i) => (
                            <Star key={i} className="h-4 w-4 fill-current text-yellow-400" />
                          ))}
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">January 2024</p>
                      <p className="text-foreground">Great value for money and excellent amenities. Highly recommended!</p>
                    </div>
                  </div>
                </Card>
              </>
            )}
          </div>
        </div>

        {/* Host Section */}
        <div className="mt-12">
          <div className="flex items-start space-x-6 mb-6">
            <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center text-white text-xl font-semibold">
              {host?.full_name?.[0] || 'H'}
            </div>
            <div className="flex-1">
              <h3 className="text-2xl font-semibold mb-2">Hosted by {host?.full_name || 'Host'}</h3>
              <p className="text-muted-foreground mb-4">Joined in March 2020</p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="flex items-center space-x-2">
                  <Star className="h-5 w-5 text-yellow-400" />
                  <span className="font-semibold">4.8</span>
                  <span className="text-muted-foreground">Reviews</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-5 w-5 text-green-500" />
                  <span className="font-semibold">Identity verified</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge variant="secondary" className="bg-primary text-white">
                    Superhost
                  </Badge>
                </div>
              </div>
              
              <div className="space-y-2 mb-6">
                <p className="text-foreground"><strong>Response rate:</strong> 100%</p>
                <p className="text-foreground"><strong>Response time:</strong> within an hour</p>
              </div>
              
              <Button onClick={handleContactHost} className="mb-4">
                <MessageCircle className="h-4 w-4 mr-2" />
                Contact Host
              </Button>
              
              <p className="text-muted-foreground text-sm">
                To protect your payment, never transfer money or communicate outside of the Airbnb website or app.
              </p>
            </div>
          </div>
        </div>

        {/* Policies */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-4">House rules</h3>
            <ul className="space-y-2 text-sm">
              <li>Check-in: 3:00 PM - 9:00 PM</li>
              <li>Checkout: 11:00 AM</li>
              <li>8 guests maximum</li>
              <li>No smoking</li>
              <li>No pets</li>
              <li>No parties or events</li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Health & safety</h3>
            <ul className="space-y-2 text-sm">
              <li>Enhanced cleaning protocol</li>
              <li>Airbnb's social-distancing guidelines apply</li>
              <li>Carbon monoxide alarm</li>
              <li>Smoke alarm</li>
              <li>Security deposit required</li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Cancellation policy</h3>
            <p className="text-sm mb-2">
              <strong>Flexible:</strong> Free cancellation for 24 hours.
            </p>
            <p className="text-sm text-muted-foreground">
              Cancel before check-in on your trip dates for a partial refund.
              Review the Host's full cancellation policy which applies even if you cancel for illness or disruptions caused by COVID-19.
            </p>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default PropertyDetails;