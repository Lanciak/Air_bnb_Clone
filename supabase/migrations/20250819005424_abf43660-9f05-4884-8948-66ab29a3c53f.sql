
INSERT INTO public.profiles (user_id, full_name, user_type, created_at, updated_at) VALUES
('550e8400-e29b-41d4-a716-446655440001', 'John Doe', 'guest', now(), now()),
('550e8400-e29b-41d4-a716-446655440002', 'Jane Doe', 'host', now(), now()),
('550e8400-e29b-41d4-a716-446655440006', 'Alice Smith', 'guest', now(), now()),
('550e8400-e29b-41d4-a716-446655440007', 'Bob Johnson', 'guest', now(), now()),
('550e8400-e29b-41d4-a716-446655440008', 'Carol Lee', 'guest', now(), now());

INSERT INTO public.properties (
    id, host_id, title, description, location, property_type, 
    price_per_night, guests, bedrooms, bathrooms, 
    cleaning_fee, service_fee, weekly_discount, 
    enhanced_cleaning, self_check_in, is_active
) VALUES
('550e8400-e29b-41d4-a716-446655440003','550e8400-e29b-41d4-a716-446655440002','Modern Apartment in Downtown','Beautiful modern apartment with city views','New York, NY','Entire apartment',150,4,2,1,25,15,10,true,true,true),
('550e8400-e29b-41d4-a716-446655440004','550e8400-e29b-41d4-a716-446655440002','Cozy Beach House','Charming beach house steps from the ocean','Malibu, CA','Entire house',280,6,3,2,40,20,15,true,false,true),
('550e8400-e29b-41d4-a716-446655440005','550e8400-e29b-41d4-a716-446655440002','Historic Loft in Arts District','Unique loft with exposed brick and high ceilings','Los Angeles, CA','Loft',200,2,1,1,30,18,12,false,true,true),
('550e8400-e29b-41d4-a716-446655440009','550e8400-e29b-41d4-a716-446655440002','Mountain Cabin Retreat','Cozy cabin surrounded by nature','Aspen, CO','Cabin',180,4,2,2,20,10,5,true,true,true),
('550e8400-e29b-41d4-a716-446655440010','550e8400-e29b-41d4-a716-446655440002','Urban Studio Apartment','Stylish studio in the heart of the city','Chicago, IL','Studio',120,2,1,1,15,10,0,false,true,true),
('550e8400-e29b-41d4-a716-446655440011','550e8400-e29b-41d4-a716-446655440002','Luxury Villa with Pool','Spacious villa with private pool and garden','Miami, FL','Villa',500,8,4,3,50,30,20,true,true,true);

INSERT INTO public.property_images (property_id, image_url, is_main) VALUES
('550e8400-e29b-41d4-a716-446655440003','/uploads/apt1_main.jpg', true),
('550e8400-e29b-41d4-a716-446655440003','/uploads/apt1_2.jpg', false),
('550e8400-e29b-41d4-a716-446655440004','/uploads/beach1_main.jpg', true),
('550e8400-e29b-41d4-a716-446655440004','/uploads/beach1_2.jpg', false),
('550e8400-e29b-41d4-a716-446655440005','/uploads/loft1_main.jpg', true),
('550e8400-e29b-41d4-a716-446655440005','/uploads/loft1_2.jpg', false),
('550e8400-e29b-41d4-a716-446655440009','/uploads/cabin1_main.jpg', true),
('550e8400-e29b-41d4-a716-446655440010','/uploads/studio1_main.jpg', true),
('550e8400-e29b-41d4-a716-446655440011','/uploads/villa1_main.jpg', true);

INSERT INTO public.amenities (name) VALUES
('WiFi'), ('Kitchen'), ('Air conditioning'), ('Parking'), ('Heating'), ('Pool'), ('Washer'), ('Dryer');

INSERT INTO public.property_amenities (property_id, amenity_id) VALUES
('550e8400-e29b-41d4-a716-446655440003',(SELECT id FROM amenities WHERE name='WiFi')),
('550e8400-e29b-41d4-a716-446655440004',(SELECT id FROM amenities WHERE name='Pool')),
('550e8400-e29b-41d4-a716-446655440005',(SELECT id FROM amenities WHERE name='Kitchen')),
('550e8400-e29b-41d4-a716-446655440009',(SELECT id FROM amenities WHERE name='Heating')),
('550e8400-e29b-41d4-a716-446655440010',(SELECT id FROM amenities WHERE name='WiFi')),
('550e8400-e29b-41d4-a716-446655440011',(SELECT id FROM amenities WHERE name='Pool'));

INSERT INTO public.property_reviews (property_id, guest_id, rating, review_text, cleanliness_rating, communication_rating, check_in_rating, accuracy_rating, location_rating, value_rating) VALUES
('550e8400-e29b-41d4-a716-446655440003','550e8400-e29b-41d4-a716-446655440006',4.5,'Really enjoyed my stay, very comfortable and convenient.',4,5,4,4,5,4),
('550e8400-e29b-41d4-a716-446655440003','550e8400-e29b-41d4-a716-446655440007',5,'Fantastic apartment! Great host.',5,5,5,5,5,5),
('550e8400-e29b-41d4-a716-446655440004','550e8400-e29b-41d4-a716-446655440008',4,'Beautiful location, loved the ocean view.',4,4,4,4,4,4),
('550e8400-e29b-41d4-a716-446655440005','550e8400-e29b-41d4-a716-446655440006',5,'Unique loft with amazing character.',5,5,5,5,5,5),
('550e8400-e29b-41d4-a716-446655440009','550e8400-e29b-41d4-a716-446655440007',4.5,'Cozy cabin in the mountains, highly recommended.',4,5,5,4,5,4),
('550e8400-e29b-41d4-a716-446655440010','550e8400-e29b-41d4-a716-446655440008',4,'Compact studio but very functional and clean.',4,4,4,4,4,4),
('550e8400-e29b-41d4-a716-446655440011','550e8400-e29b-41d4-a716-446655440006',5,'Luxury villa with private pool and great amenities.',5,5,5,5,5,5);
