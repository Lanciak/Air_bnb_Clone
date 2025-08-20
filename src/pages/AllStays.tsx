import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ListingCard from "@/components/ListingCard";
import { toast } from "@/hooks/use-toast";

interface Review {
  reviewer: string;
  initials: string;
  rating: number;
  comment: string;
  color: string;
}

interface Listing {
  id: string;
  title: string;
  location: string;
  price: number;
  image: string;
  reviews: Review[];
  guests: number;
  bedrooms: number;
  bathrooms: number;
}

const listings: Listing[] = [
  {
    id: "1",
    title: "Modern Apartment Downtown",
    location: "New York, NY",
    price: 150,
    image: "/uploads/stay1.jpg",
    guests: 4,
    bedrooms: 2,
    bathrooms: 1,
    reviews: [
      { reviewer: "John Doe", initials: "JD", rating: 5, comment: "Amazing view and great host!", color: "#F87171" },
      { reviewer: "Jane Smith", initials: "JS", rating: 4, comment: "Comfortable stay, will return.", color: "#60A5FA" },
      { reviewer: "Mark Lee", initials: "ML", rating: 5, comment: "Perfect location!", color: "#34D399" },
    ],
  },
  {
    id: "2",
    title: "Cozy Beach House",
    location: "Malibu, CA",
    price: 280,
    image: "/uploads/stay2.jpg",
    guests: 6,
    bedrooms: 3,
    bathrooms: 2,
    reviews: [
      { reviewer: "Alice Brown", initials: "AB", rating: 5, comment: "Beautiful location and cozy home.", color: "#FBBF24" },
      { reviewer: "Bob White", initials: "BW", rating: 4, comment: "Very relaxing and clean.", color: "#A78BFA" },
      { reviewer: "Cathy Green", initials: "CG", rating: 5, comment: "Loved the ocean view!", color: "#F472B6" },
    ],
  },
  {
    id: "3",
    title: "Historic Loft in Arts District",
    location: "Los Angeles, CA",
    price: 200,
    image: "/uploads/stay3.jpg",
    guests: 2,
    bedrooms: 1,
    bathrooms: 1,
    reviews: [
      { reviewer: "Sam Wilson", initials: "SW", rating: 5, comment: "Loved the unique loft style!", color: "#34D399" },
      { reviewer: "Linda Gray", initials: "LG", rating: 4, comment: "Convenient location for exploring.", color: "#60A5FA" },
      { reviewer: "Paul King", initials: "PK", rating: 5, comment: "Very stylish and clean.", color: "#F87171" },
    ],
  },
  {
    id: "4",
    title: "Mountain Cabin Retreat",
    location: "Aspen, CO",
    price: 220,
    image: "/uploads/stay4.jpg",
    guests: 5,
    bedrooms: 3,
    bathrooms: 2,
    reviews: [
      { reviewer: "Nina Young", initials: "NY", rating: 5, comment: "Cozy and peaceful!", color: "#FBBF24" },
      { reviewer: "Tom Hardy", initials: "TH", rating: 4, comment: "Great mountain views.", color: "#A78BFA" },
      { reviewer: "Sara Lee", initials: "SL", rating: 5, comment: "Perfect cabin for a getaway.", color: "#F472B6" },
    ],
  },
  {
    id: "5",
    title: "City Center Studio",
    location: "Chicago, IL",
    price: 130,
    image: "/uploads/stay5.jpg",
    guests: 2,
    bedrooms: 1,
    bathrooms: 1,
    reviews: [
      { reviewer: "Kevin Hart", initials: "KH", rating: 5, comment: "Super convenient location.", color: "#F87171" },
      { reviewer: "Olivia White", initials: "OW", rating: 4, comment: "Small but cozy.", color: "#60A5FA" },
      { reviewer: "Brian Adams", initials: "BA", rating: 5, comment: "Exactly as advertised.", color: "#34D399" },
    ],
  },
  {
    id: "6",
    title: "Luxury Villa with Pool",
    location: "Miami, FL",
    price: 500,
    image: "/uploads/stay6.jpg",
    guests: 8,
    bedrooms: 4,
    bathrooms: 3,
    reviews: [
      { reviewer: "Emily Rose", initials: "ER", rating: 5, comment: "Absolutely stunning!", color: "#FBBF24" },
      { reviewer: "Daniel Fox", initials: "DF", rating: 5, comment: "Perfect for our family.", color: "#A78BFA" },
      { reviewer: "Sophia King", initials: "SK", rating: 5, comment: "Amazing pool and location.", color: "#F472B6" },
    ],
  },
];

const AllStays = () => {
  const [selected, setSelected] = useState<Listing | null>(null);

  const handleBooking = (listing: Listing) => {
    setSelected(listing);
    // call MongoDB API to save reservation
    toast({
      title: "Reservation successful",
      description: `You booked ${listing.title}!`,
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="max-w-7xl mx-auto py-16 px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {listings.map((listing) => (
          <ListingCard
            key={listing.id}
            listing={listing}
            onBook={() => handleBooking(listing)}
          />
        ))}
      </div>
      <Footer />
    </div>
  );
};

export default AllStays;
