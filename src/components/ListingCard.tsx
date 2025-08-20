import React from "react";
import { Button } from "./ui/button";
import { Star } from "lucide-react";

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
  guests: number;
  bedrooms: number;
  bathrooms: number;
  reviews: Review[];
}

interface Props {
  listing: Listing;
  onBook: () => void;
}

const ListingCard: React.FC<Props> = ({ listing, onBook }) => {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden">
      <img
        src={listing.image}
        alt={listing.title}
        className="w-full h-48 object-cover"
      />
      <div className="p-4">
        <h3 className="font-semibold text-lg">{listing.title}</h3>
        <p className="text-sm text-muted-foreground">{listing.location}</p>
        <p className="font-semibold mt-2">${listing.price} / night</p>

        <div className="mt-3 space-y-2">
          {listing.reviews.map((review, index) => (
            <div key={index} className="flex items-center space-x-2">
              <div
                className="w-8 h-8 flex items-center justify-center rounded-full text-white font-semibold"
                style={{ backgroundColor: review.color }}
              >
                {review.initials}
              </div>
              <div>
                <div className="flex items-center space-x-1">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400" />
                  ))}
                </div>
                <p className="text-sm">{review.comment}</p>
              </div>
            </div>
          ))}
        </div>

        <Button className="mt-4 w-full" onClick={onBook}>
          Book Now
        </Button>
      </div>
    </div>
  );
};

export default ListingCard;
