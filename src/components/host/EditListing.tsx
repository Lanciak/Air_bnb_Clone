import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Switch } from '@/components/ui/switch';
import { ArrowLeft } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useAuth } from '@/contexts/AuthContext';
import { supabase } from '@/integrations/supabase/client';
import { toast } from '@/hooks/use-toast';

const EditListing = ({ onSuccess }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [fetchLoading, setFetchLoading] = useState(true);
  const [amenities, setAmenities] = useState([]);
  const [selectedAmenities, setSelectedAmenities] = useState([]);
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    location: '',
    property_type: 'Entire apartment',
    price_per_night: '',
    guests: 1,
    bedrooms: 1,
    bathrooms: 1,
    cleaning_fee: 0,
    service_fee: 0,
    occupancy_taxes: 0,
    weekly_discount: 0,
    enhanced_cleaning: false,
    self_check_in: false,
    is_active: true,
  });

  useEffect(() => {
    fetchAmenities();
    fetchProperty();
  }, [id]);

  const fetchAmenities = async () => {
    try {
      const { data } = await supabase.from('amenities').select('*');
      setAmenities(data || []);
    } catch (error) {
      console.error('Error fetching amenities:', error);
    }
  };

  const fetchProperty = async () => {
    try {
      const { data: property } = await supabase
        .from('properties')
        .select('*')
        .eq('id', id)
        .eq('host_id', user.id)
        .single();

      if (property) {
        setFormData({
          title: property.title || '',
          description: property.description || '',
          location: property.location || '',
          property_type: property.property_type || 'Entire apartment',
          price_per_night: property.price_per_night?.toString() || '',
          guests: property.guests || 1,
          bedrooms: property.bedrooms || 1,
          bathrooms: property.bathrooms || 1,
          cleaning_fee: property.cleaning_fee || 0,
          service_fee: property.service_fee || 0,
          occupancy_taxes: property.occupancy_taxes || 0,
          weekly_discount: property.weekly_discount || 0,
          enhanced_cleaning: property.enhanced_cleaning || false,
          self_check_in: property.self_check_in || false,
          is_active: property.is_active !== false,
        });

        // Fetch property amenities
        const { data: propertyAmenities } = await supabase
          .from('property_amenities')
          .select('amenity_id')
          .eq('property_id', id);

        setSelectedAmenities(propertyAmenities?.map(pa => pa.amenity_id) || []);
      }
    } catch (error) {
      console.error('Error fetching property:', error);
      toast({
        title: "Error",
        description: "Failed to load property details",
        variant: "destructive",
      });
    } finally {
      setFetchLoading(false);
    }
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleAmenityChange = (amenityId, checked) => {
    if (checked) {
      setSelectedAmenities(prev => [...prev, amenityId]);
    } else {
      setSelectedAmenities(prev => prev.filter(id => id !== amenityId));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Update the property
      const { error: propertyError } = await supabase
        .from('properties')
        .update({
          ...formData,
          price_per_night: Number(formData.price_per_night),
          cleaning_fee: Number(formData.cleaning_fee),
          service_fee: Number(formData.service_fee),
          occupancy_taxes: Number(formData.occupancy_taxes),
          weekly_discount: Number(formData.weekly_discount),
        })
        .eq('id', id);

      if (propertyError) throw propertyError;

      // Update amenities - first delete existing ones
      await supabase
        .from('property_amenities')
        .delete()
        .eq('property_id', id);

      // Then add new ones
      if (selectedAmenities.length > 0) {
        const amenityInserts = selectedAmenities.map(amenityId => ({
          property_id: id,
          amenity_id: amenityId
        }));

        const { error: amenitiesError } = await supabase
          .from('property_amenities')
          .insert(amenityInserts);

        if (amenitiesError) throw amenitiesError;
      }

      toast({
        title: "Success!",
        description: "Your listing has been updated successfully.",
      });

      onSuccess?.();
      navigate('/host');
    } catch (error) {
      console.error('Error updating listing:', error);
      toast({
        title: "Error",
        description: "Failed to update listing. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  if (fetchLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse space-y-8">
            <div className="h-8 bg-muted rounded w-1/4"></div>
            <div className="h-64 bg-muted rounded"></div>
            <div className="h-64 bg-muted rounded"></div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <Button 
            variant="ghost" 
            onClick={() => navigate('/host')}
            className="mb-4"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Button>
          <h1 className="text-3xl font-bold">Edit Listing</h1>
          <p className="text-muted-foreground mt-2">Update your property details</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Basic Information */}
          <Card>
            <CardHeader>
              <CardTitle>Basic Information</CardTitle>
              <CardDescription>Tell guests about your place</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="title">Property Title</Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) => handleInputChange('title', e.target.value)}
                  placeholder="Beautiful apartment in downtown"
                  required
                />
              </div>
              
              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  placeholder="Describe your property, what makes it special..."
                  rows={4}
                  required
                />
              </div>
              
              <div>
                <Label htmlFor="location">Location</Label>
                <Input
                  id="location"
                  value={formData.location}
                  onChange={(e) => handleInputChange('location', e.target.value)}
                  placeholder="New York, NY"
                  required
                />
              </div>
              
              <div>
                <Label htmlFor="property_type">Property Type</Label>
                <Select
                  value={formData.property_type}
                  onValueChange={(value) => handleInputChange('property_type', value)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Entire apartment">Entire apartment</SelectItem>
                    <SelectItem value="Entire house">Entire house</SelectItem>
                    <SelectItem value="Private room">Private room</SelectItem>
                    <SelectItem value="Shared room">Shared room</SelectItem>
                    <SelectItem value="Hotel room">Hotel room</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Property Details */}
          <Card>
            <CardHeader>
              <CardTitle>Property Details</CardTitle>
              <CardDescription>Specify the details of your property</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="guests">Max Guests</Label>
                  <Input
                    id="guests"
                    type="number"
                    min="1"
                    value={formData.guests}
                    onChange={(e) => handleInputChange('guests', parseInt(e.target.value))}
                    required
                  />
                </div>
                
                <div>
                  <Label htmlFor="bedrooms">Bedrooms</Label>
                  <Input
                    id="bedrooms"
                    type="number"
                    min="0"
                    value={formData.bedrooms}
                    onChange={(e) => handleInputChange('bedrooms', parseInt(e.target.value))}
                    required
                  />
                </div>
                
                <div>
                  <Label htmlFor="bathrooms">Bathrooms</Label>
                  <Input
                    id="bathrooms"
                    type="number"
                    min="0"
                    step="0.5"
                    value={formData.bathrooms}
                    onChange={(e) => handleInputChange('bathrooms', parseFloat(e.target.value))}
                    required
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Pricing */}
          <Card>
            <CardHeader>
              <CardTitle>Pricing</CardTitle>
              <CardDescription>Set your pricing and fees</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="price_per_night">Price per Night ($)</Label>
                  <Input
                    id="price_per_night"
                    type="number"
                    min="1"
                    value={formData.price_per_night}
                    onChange={(e) => handleInputChange('price_per_night', e.target.value)}
                    required
                  />
                </div>
                
                <div>
                  <Label htmlFor="cleaning_fee">Cleaning Fee ($)</Label>
                  <Input
                    id="cleaning_fee"
                    type="number"
                    min="0"
                    value={formData.cleaning_fee}
                    onChange={(e) => handleInputChange('cleaning_fee', e.target.value)}
                  />
                </div>
                
                <div>
                  <Label htmlFor="service_fee">Service Fee ($)</Label>
                  <Input
                    id="service_fee"
                    type="number"
                    min="0"
                    value={formData.service_fee}
                    onChange={(e) => handleInputChange('service_fee', e.target.value)}
                  />
                </div>
                
                <div>
                  <Label htmlFor="weekly_discount">Weekly Discount (%)</Label>
                  <Input
                    id="weekly_discount"
                    type="number"
                    min="0"
                    max="50"
                    value={formData.weekly_discount}
                    onChange={(e) => handleInputChange('weekly_discount', e.target.value)}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Amenities */}
          <Card>
            <CardHeader>
              <CardTitle>Amenities</CardTitle>
              <CardDescription>What does your place offer?</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {amenities.map((amenity) => (
                  <div key={amenity.id} className="flex items-center space-x-2">
                    <Checkbox
                      id={amenity.id}
                      checked={selectedAmenities.includes(amenity.id)}
                      onCheckedChange={(checked) => handleAmenityChange(amenity.id, checked)}
                    />
                    <Label htmlFor={amenity.id} className="text-sm font-normal">
                      {amenity.name}
                    </Label>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Additional Options */}
          <Card>
            <CardHeader>
              <CardTitle>Additional Options</CardTitle>
              <CardDescription>Extra features and settings</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="enhanced_cleaning">Enhanced Cleaning</Label>
                  <p className="text-sm text-muted-foreground">Professional cleaning service</p>
                </div>
                <Switch
                  id="enhanced_cleaning"
                  checked={formData.enhanced_cleaning}
                  onCheckedChange={(checked) => handleInputChange('enhanced_cleaning', checked)}
                />
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="self_check_in">Self Check-in</Label>
                  <p className="text-sm text-muted-foreground">Guests can check in themselves</p>
                </div>
                <Switch
                  id="self_check_in"
                  checked={formData.self_check_in}
                  onCheckedChange={(checked) => handleInputChange('self_check_in', checked)}
                />
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="is_active">Active Listing</Label>
                  <p className="text-sm text-muted-foreground">Make this listing available for booking</p>
                </div>
                <Switch
                  id="is_active"
                  checked={formData.is_active}
                  onCheckedChange={(checked) => handleInputChange('is_active', checked)}
                />
              </div>
            </CardContent>
          </Card>

          <div className="flex justify-end space-x-4">
            <Button type="button" variant="outline" onClick={() => navigate('/host')}>
              Cancel
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? 'Updating...' : 'Update Listing'}
            </Button>
          </div>
        </form>
      </div>
      
      <Footer />
    </div>
  );
};

export default EditListing;