import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Star, Calendar, Users, MapPin } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const Index = () => {
  const locations = [
    {
      id: 1,
      name: 'Cape Town',
      image: '/uploads/capetown.jpg',
      description: 'Beautiful coastal paradise',
    },
    {
      id: 2,
      name: 'New York',
      image: '/uploads/newyork.jpg',
      description: 'The city that never sleeps',
    },
    {
      id: 3,
      name: 'Paris',
      image: '/uploads/paris.jpg',
      description: 'City of lights and romance',
    },
    {
      id: 4,
      name: 'Thailand',
      image: '/uploads/thailand.jpg',
      description: 'Tropical beaches and culture',
    },
    {
      id: 5,
      name: 'Tokyo',
      image: '/uploads/tokyo.jpg',
      description: 'Modern metropolis meets tradition',
    },
  ];

  const inspirations = [
    { title: 'Destinations for arts & culture', locations: ['Phoenix', 'Hot Springs', 'Los Angeles', 'San Diego'] },
    { title: 'Destinations for outdoor adventure', locations: ['Mentone', 'Sedona', 'Helen', 'Pine Mountain'] },
    { title: 'Mountain cabins', locations: ['Mentone', 'Blue Ridge', 'Asheville', 'Gatlinburg'] },
    { title: 'Beach destinations', locations: ['Mentone', 'Santa Barbara', 'Ocean City', 'Tel Aviv'] },
    { title: 'Popular destinations', locations: ['Canmore', 'Benalmádena', 'Marbella', 'Mijas'] },
    { title: 'Unique stays', locations: ['Dripping Springs', 'Nauvoo', 'Santa Barbara', 'Put-in-Bay'] },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Banner */}
      <section className="relative h-[70vh] overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1920&h=1080&fit=crop')"
          }}
        >
          <div className="absolute inset-0 bg-black bg-opacity-30" />
        </div>
        <div className="relative z-10 flex items-center justify-center h-full">
          <div className="text-center text-white">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Not sure where to go? Perfect.
            </h1>
            <Button size="lg" className="bg-white text-black hover:bg-gray-100 text-lg px-8 py-6 rounded-full">
              I'm flexible
            </Button>
          </div>
        </div>
      </section>

      {/* Inspirations for your next trip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-2xl font-semibold mb-8">Inspiration for your next trip</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {locations.map((location) => (
            <Link 
              key={location.id}
              to={`/locations?location=${encodeURIComponent(location.name)}`}
              className="group flex flex-col items-center text-center"
            >
              <img
                src={location.image}
                alt={location.name}
                className="w-full h-40 object-cover rounded-lg mb-2"
              />
              <h3 className="font-semibold text-lg">{location.name}</h3>
              <p className="text-sm text-muted-foreground">{location.description}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Discover Airbnb Experiences */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-2xl font-semibold mb-8">Discover Airbnb Experiences</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Things to do on your trip */}
          <Card className="airbnb-card border-0 overflow-hidden">
            <div className="relative h-80">
              <img
                src="https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=600&h=400&fit=crop"
                alt="Things to do on your trip"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black bg-opacity-30" />
              <div className="absolute bottom-6 left-6 text-white">
                <h3 className="text-2xl font-semibold mb-2">Things to do on your trip</h3>
                <Button variant="outline" className="bg-white text-black hover:bg-gray-100">
                  Experiences
                </Button>
              </div>
            </div>
          </Card>

          {/* Things to do from home */}
          <Card className="airbnb-card border-0 overflow-hidden">
            <div className="relative h-80">
              <img
                src="https://images.unsplash.com/photo-1588196749597-9ff075ee6b5b?w=600&h=400&fit=crop"
                alt="Things to do from home"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black bg-opacity-30" />
              <div className="absolute bottom-6 left-6 text-white">
                <h3 className="text-2xl font-semibold mb-2">Things to do from home</h3>
                <Button variant="outline" className="bg-white text-black hover:bg-gray-100">
                  Online Experiences
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Shop Airbnb gift cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-semibold mb-4">Shop Airbnb gift cards</h2>
            <p className="text-muted-foreground text-lg mb-6">
              Give the gift of travel. Airbnb gift cards can be used to book stays or experiences.
            </p>
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
              Learn more
            </Button>
          </div>
          <div className="flex justify-center">
            <img
              src="https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=500&h=300&fit=crop"
              alt="Airbnb gift cards"
              className="rounded-xl max-w-full h-auto"
            />
          </div>
        </div>
      </section>

      {/* Questions about hosting */}
      <section className="bg-muted py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-semibold mb-4">Questions about hosting?</h2>
          <p className="text-muted-foreground text-lg mb-6">
            Get answers from experienced hosts or connect with local communities
          </p>
          <Button 
            size="lg" 
            variant="outline"
            className="hover:bg-background hover:shadow-lg transition-all duration-200"
          >
            Ask a Superhost
          </Button>
        </div>
      </section>

      {/* Inspiration for future getaways */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-2xl font-semibold mb-8">Inspiration for future getaways</h2>
        <Tabs defaultValue="arts-culture" className="w-full">
          <TabsList className="grid w-full grid-cols-3 lg:grid-cols-6 mb-8">
            <TabsTrigger value="arts-culture">Arts & culture</TabsTrigger>
            <TabsTrigger value="outdoor">Outdoor</TabsTrigger>
            <TabsTrigger value="mountains">Mountains</TabsTrigger>
            <TabsTrigger value="beach">Beach</TabsTrigger>
            <TabsTrigger value="popular">Popular</TabsTrigger>
            <TabsTrigger value="unique">Unique stays</TabsTrigger>
          </TabsList>
          
          {inspirations.map((inspiration, index) => (
            <TabsContent key={index} value={index === 0 ? 'arts-culture' : index === 1 ? 'outdoor' : index === 2 ? 'mountains' : index === 3 ? 'beach' : index === 4 ? 'popular' : 'unique'}>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {inspiration.locations.map((location, locationIndex) => (
                  <div key={locationIndex} className="flex flex-col">
                    <Link to={`/locations?location=${encodeURIComponent(location)}`} className="text-foreground hover:text-primary transition-colors font-medium">
                      {location}
                    </Link>
                    <span className="text-muted-foreground text-sm">Vacation rentals</span>
                  </div>
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
