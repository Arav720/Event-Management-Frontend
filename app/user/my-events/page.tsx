"use client";

import Link from "next/link";
import {
  Calendar,
  Clock,
  MapPin,
  Download,
  QrCode,
  ExternalLink,
  ChevronRight,
} from "lucide-react";
import { mockEvents, mockRegistrations, categoryColors, categoryIcons } from "../../lib/data";

export default function MyEventsPage() {
  const registeredEvents = mockEvents.filter((e) =>
    mockRegistrations.some((r) => r.eventId === e.id)
  );

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold mb-1">My Events</h1>
        <p className="text-muted-foreground">
          Events you&apos;ve registered for ({registeredEvents.length} total)
        </p>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-secondary/50 p-1 rounded-xl w-fit">
        {["Upcoming", "Past", "Cancelled"].map((tab, i) => (
          <button
            key={tab}
            className={`px-5 py-2 rounded-lg text-sm font-medium transition-all ${
              i === 0
                ? "bg-card text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Event Cards */}
      <div className="space-y-4 stagger-children">
        {registeredEvents.map((event) => {
          const reg = mockRegistrations.find((r) => r.eventId === event.id)!;
          return (
            <div
              key={event.id}
              className="bg-card rounded-2xl border border-border overflow-hidden card-hover"
            >
              <div className="flex flex-col sm:flex-row">
                <div className="relative w-full sm:w-56 h-48 sm:h-auto flex-shrink-0">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 left-3">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${categoryColors[event.category]}`}>
                      {categoryIcons[event.category]} {event.category}
                    </span>
                  </div>
                </div>
                <div className="flex-1 p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-semibold mb-1">{event.title}</h3>
                      <p className="text-sm text-muted-foreground line-clamp-2">{event.description}</p>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold flex-shrink-0 ${
                        reg.status === "confirmed"
                          ? "bg-emerald-500/10 text-emerald-600 border border-emerald-500/20"
                          : "bg-amber-500/10 text-amber-600 border border-amber-500/20"
                      }`}
                    >
                      {reg.status === "confirmed" ? "✓ Confirmed" : "⏳ Pending"}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 mt-4">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="w-4 h-4 text-primary" />
                      {new Date(event.date).toLocaleDateString("en-US", {
                        weekday: "short",
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Clock className="w-4 h-4 text-primary" />
                      {event.time} - {event.endTime}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground col-span-2">
                      <MapPin className="w-4 h-4 text-primary" />
                      {event.location}
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-5 pt-4 border-t border-border">
                    <div>
                      <span className="text-xs text-muted-foreground">Ticket type:</span>
                      <span className="text-sm font-medium ml-1">{reg.ticketType}</span>
                    </div>
                    <div className="flex gap-2">
                      <button className="flex items-center gap-1.5 px-3 py-1.5 bg-secondary text-foreground text-xs font-medium rounded-lg hover:bg-secondary/80 transition-colors">
                        <QrCode className="w-3.5 h-3.5" />
                        View QR
                      </button>
                      <button className="flex items-center gap-1.5 px-3 py-1.5 bg-secondary text-foreground text-xs font-medium rounded-lg hover:bg-secondary/80 transition-colors">
                        <Download className="w-3.5 h-3.5" />
                        Download
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
