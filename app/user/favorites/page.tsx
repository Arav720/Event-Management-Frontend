"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Heart,
  Calendar,
  Clock,
  MapPin,
  Users,
  Trash2,
} from "lucide-react";
import { mockEvents, categoryColors, categoryIcons } from "../../lib/data";

export default function FavoritesPage() {
  // Simulate some favorites
  const [favoriteIds, setFavoriteIds] = useState<string[]>(["evt-2", "evt-5", "evt-6", "evt-8"]);
  const favoriteEvents = mockEvents.filter((e) => favoriteIds.includes(e.id));

  const removeFavorite = (id: string) => {
    setFavoriteIds((prev) => prev.filter((fid) => fid !== id));
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold mb-1">Favorites</h1>
        <p className="text-muted-foreground">
          {favoriteEvents.length} saved events
        </p>
      </div>

      {favoriteEvents.length === 0 ? (
        <div className="text-center py-20">
          <Heart className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-1">No favorites yet</h3>
          <p className="text-muted-foreground text-sm mb-4">
            Browse events and save the ones you love
          </p>
          <Link
            href="/user/explore"
            className="inline-flex px-6 py-2.5 bg-primary text-primary-foreground text-sm font-semibold rounded-xl hover:opacity-90 transition-all"
          >
            Explore Events
          </Link>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 gap-6 stagger-children">
          {favoriteEvents.map((event) => (
            <div
              key={event.id}
              className="group bg-card rounded-2xl border border-border overflow-hidden card-hover"
            >
              <div className="relative h-44 overflow-hidden">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${categoryColors[event.category]}`}>
                    {categoryIcons[event.category]} {event.category}
                  </span>
                </div>
                <button
                  onClick={() => removeFavorite(event.id)}
                  className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/90 flex items-center justify-center hover:bg-red-50 transition-colors group/btn"
                >
                  <Heart className="w-4 h-4 fill-red-500 text-red-500" />
                </button>
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                  <h3 className="text-lg font-bold text-white line-clamp-1">{event.title}</h3>
                  <span className="text-lg font-bold text-white">${event.price}</span>
                </div>
              </div>
              <div className="p-5">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="w-4 h-4 text-primary" />
                    {new Date(event.date).toLocaleDateString("en-US", {
                      weekday: "short",
                      month: "short",
                      day: "numeric",
                    })}
                    <span className="text-muted-foreground/50">•</span>
                    <Clock className="w-4 h-4 text-primary" />
                    {event.time}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="w-4 h-4 text-primary" />
                    <span className="line-clamp-1">{event.location}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
                  <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                    <Users className="w-4 h-4" />
                    {event.registered} attending
                  </div>
                  <Link
                    href={`/user/event/${event.id}`}
                    className="px-4 py-1.5 bg-primary text-primary-foreground text-xs font-semibold rounded-lg hover:opacity-90 transition-all"
                  >
                    Book Now
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
