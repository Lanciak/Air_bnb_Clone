-- Create properties table for Airbnb listings
CREATE TABLE public.properties (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  host_id UUID NOT NULL REFERENCES public.profiles(user_id),
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  location TEXT NOT NULL,
  property_type TEXT NOT NULL DEFAULT 'Entire apartment',
  price_per_night DECIMAL(10,2) NOT NULL,
  guests INTEGER NOT NULL DEFAULT 1,
  bedrooms INTEGER NOT NULL DEFAULT 1,
  bathrooms INTEGER NOT NULL DEFAULT 1,
  weekly_discount DECIMAL(5,2) DEFAULT 0,
  cleaning_fee DECIMAL(10,2) DEFAULT 0,
  service_fee DECIMAL(10,2) DEFAULT 0,
  occupancy_taxes DECIMAL(10,2) DEFAULT 0,
  enhanced_cleaning BOOLEAN DEFAULT false,
  self_check_in BOOLEAN DEFAULT false,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create property_images table
CREATE TABLE public.property_images (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  property_id UUID NOT NULL REFERENCES public.properties(id) ON DELETE CASCADE,
  image_url TEXT NOT NULL,
  is_main BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create amenities table
CREATE TABLE public.amenities (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  icon TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create property_amenities junction table
CREATE TABLE public.property_amenities (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  property_id UUID NOT NULL REFERENCES public.properties(id) ON DELETE CASCADE,
  amenity_id UUID NOT NULL REFERENCES public.amenities(id) ON DELETE CASCADE,
  UNIQUE(property_id, amenity_id)
);

-- Create reservations table
CREATE TABLE public.reservations (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  property_id UUID NOT NULL REFERENCES public.properties(id) ON DELETE CASCADE,
  guest_id UUID NOT NULL REFERENCES public.profiles(user_id),
  check_in_date DATE NOT NULL,
  check_out_date DATE NOT NULL,
  guest_count INTEGER NOT NULL DEFAULT 1,
  total_cost DECIMAL(10,2) NOT NULL,
  status TEXT DEFAULT 'confirmed',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create property_reviews table
CREATE TABLE public.property_reviews (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  property_id UUID NOT NULL REFERENCES public.properties(id) ON DELETE CASCADE,
  guest_id UUID NOT NULL REFERENCES public.profiles(user_id),
  reservation_id UUID REFERENCES public.reservations(id),
  rating DECIMAL(2,1) NOT NULL CHECK (rating >= 1 AND rating <= 5),
  review_text TEXT,
  cleanliness_rating DECIMAL(2,1) CHECK (cleanliness_rating >= 1 AND cleanliness_rating <= 5),
  communication_rating DECIMAL(2,1) CHECK (communication_rating >= 1 AND communication_rating <= 5),
  check_in_rating DECIMAL(2,1) CHECK (check_in_rating >= 1 AND check_in_rating <= 5),
  accuracy_rating DECIMAL(2,1) CHECK (accuracy_rating >= 1 AND accuracy_rating <= 5),
  location_rating DECIMAL(2,1) CHECK (location_rating >= 1 AND location_rating <= 5),
  value_rating DECIMAL(2,1) CHECK (value_rating >= 1 AND value_rating <= 5),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS on all tables
ALTER TABLE public.properties ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.property_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.amenities ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.property_amenities ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reservations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.property_reviews ENABLE ROW LEVEL SECURITY;

-- RLS Policies for properties
CREATE POLICY "Properties are viewable by everyone" 
ON public.properties FOR SELECT USING (true);

CREATE POLICY "Hosts can manage their own properties" 
ON public.properties FOR ALL USING (auth.uid() = host_id);

-- RLS Policies for property_images
CREATE POLICY "Property images are viewable by everyone" 
ON public.property_images FOR SELECT USING (true);

CREATE POLICY "Hosts can manage their property images" 
ON public.property_images FOR ALL 
USING (EXISTS (
  SELECT 1 FROM public.properties p 
  WHERE p.id = property_id AND p.host_id = auth.uid()
));

-- RLS Policies for amenities
CREATE POLICY "Amenities are viewable by everyone" 
ON public.amenities FOR SELECT USING (true);

-- RLS Policies for property_amenities
CREATE POLICY "Property amenities are viewable by everyone" 
ON public.property_amenities FOR SELECT USING (true);

CREATE POLICY "Hosts can manage their property amenities" 
ON public.property_amenities FOR ALL 
USING (EXISTS (
  SELECT 1 FROM public.properties p 
  WHERE p.id = property_id AND p.host_id = auth.uid()
));

-- RLS Policies for reservations
CREATE POLICY "Users can view their own reservations" 
ON public.reservations FOR SELECT 
USING (auth.uid() = guest_id OR EXISTS (
  SELECT 1 FROM public.properties p 
  WHERE p.id = property_id AND p.host_id = auth.uid()
));

CREATE POLICY "Guests can create reservations" 
ON public.reservations FOR INSERT 
WITH CHECK (auth.uid() = guest_id);

CREATE POLICY "Guests and hosts can update reservations" 
ON public.reservations FOR UPDATE 
USING (auth.uid() = guest_id OR EXISTS (
  SELECT 1 FROM public.properties p 
  WHERE p.id = property_id AND p.host_id = auth.uid()
));

CREATE POLICY "Guests and hosts can delete reservations" 
ON public.reservations FOR DELETE 
USING (auth.uid() = guest_id OR EXISTS (
  SELECT 1 FROM public.properties p 
  WHERE p.id = property_id AND p.host_id = auth.uid()
));

-- RLS Policies for property_reviews
CREATE POLICY "Property reviews are viewable by everyone" 
ON public.property_reviews FOR SELECT USING (true);

CREATE POLICY "Guests can create reviews for their reservations" 
ON public.property_reviews FOR INSERT 
WITH CHECK (auth.uid() = guest_id);

CREATE POLICY "Guests can update their own reviews" 
ON public.property_reviews FOR UPDATE 
USING (auth.uid() = guest_id);

-- Create triggers for updated_at columns
CREATE TRIGGER update_properties_updated_at
  BEFORE UPDATE ON public.properties
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_reservations_updated_at
  BEFORE UPDATE ON public.reservations
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_property_reviews_updated_at
  BEFORE UPDATE ON public.property_reviews
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

-- Insert sample amenities
INSERT INTO public.amenities (name, icon) VALUES
('WiFi', 'wifi'),
('Kitchen', 'chef-hat'),
('Free parking', 'car'),
('Pool', 'waves'),
('Air conditioning', 'wind'),
('Heating', 'thermometer'),
('TV', 'tv'),
('Washing machine', 'washing-machine'),
('Gym', 'dumbbell'),
('Pet friendly', 'heart'),
('Smoking allowed', 'cigarette'),
('Hot tub', 'bath'),
('Fireplace', 'flame'),
('Balcony', 'home'),
('Garden', 'flower-2');