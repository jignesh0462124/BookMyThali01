import React from 'react';
import { Star } from 'lucide-react';

interface MessCardProps {
    mess_name: string;
    location: string;
    price: string;
    rating: string;
    reviews: string;
    per_tiffin_price: string;
    fssai_id: string;
}

export function MessCard({
    mess_name,
    location,
    price,
    rating,
    reviews,
    per_tiffin_price,
    fssai_id,
}: MessCardProps) {
    return (
        <div className="bg-card text-card-foreground rounded-3xl shadow-sm hover:shadow-xl hover:scale-105 transition-all duration-300 overflow-hidden border border-border">
            <div className="p-6">
                <div className="flex items-start justify-between">
                    <div className="flex gap-4">
                        <div className="h-16 w-16 bg-muted rounded-full flex items-center justify-center">
                            {/* Placeholder for mess image */}
                            <span className="text-2xl">🍽️</span>
                        </div>
                        <div>
                            <h3 className="text-lg font-bold font-heading text-foreground">{mess_name}</h3>
                            <p className="text-sm text-muted-foreground font-body">{location}</p>
                        </div>
                    </div>
                    <div className="flex gap-1">
                        {/* Veg/Non-veg indicators */}
                        <div className="w-6 h-6 border border-red-500 flex items-center justify-center p-0.5">
                            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                        </div>
                        <div className="w-6 h-6 border border-green-500 flex items-center justify-center p-0.5">
                            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                        </div>
                    </div>
                </div>

                <div className="mt-4 flex justify-between items-end">
                    <div>
                        <div className="text-2xl font-bold font-heading text-foreground">
                            {price} <span className="text-sm font-normal text-muted-foreground">/mo</span>
                        </div>
                        <div className="text-xs text-muted-foreground font-body">{per_tiffin_price}</div>
                    </div>
                    <div className="text-right">
                        <div className="flex items-center justify-end gap-1 text-sm font-bold text-foreground">
                            <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                            {rating} <span className="text-muted-foreground font-normal">({reviews})</span>
                        </div>
                        <div className="text-xs text-muted-foreground mt-1">FSSAI ID: {fssai_id}</div>
                    </div>
                </div>

                <button className="w-full mt-6 bg-gradient-to-r from-orange-400 to-orange-500 hover:from-orange-500 hover:to-orange-600 text-white font-bold py-3 rounded-2xl transition-colors font-heading">
                    View Details
                </button>
            </div>
        </div>
    );
}
