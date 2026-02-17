"use client";

import Link from "next/link";
import {
  Calendar,
  Clock,
  MapPin,
  TrendingUp,
  Ticket,
  Heart,
  ArrowRight,
  Star,
  Users,
} from "lucide-react";
import { mockEvents, mockRegistrations, categoryColors, categoryIcons } from "../../lib/data";

export default function UserDashboard() {
  const registeredEvents = mockEvents.filter((e) =>
    mockRegistrations.some((r) => r.eventId === e.id)
  );
  const upcomingEvents = mockEvents.filter((e) => e.status === "upcoming").slice(0, 3);

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Welcome Header */}
      <div className="relative rounded-2xl bg-gradient-to-r from-primary via-accent to-purple-500 p-8 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-1/3 w-24 h-24 bg-white/5 rounded-full translate-y-1/2" />
        </div>
        <div className="relative z-10">
          <p className="text-white/80 text-sm font-medium mb-1">Good morning,</p>
          <h1 className="text-3xl font-bold text-white mb-2">Alex Johnson 👋</h1>
          <p className="text-white/70 max-w-md">
            You have {registeredEvents.length} upcoming events. Explore new events and keep discovering!
          </p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Registered Events", value: registeredEvents.length, icon: Calendar, color: "text-blue-500", bg: "bg-blue-500/10" },
          { label: "Upcoming Events", value: upcomingEvents.length, icon: Clock, color: "text-purple-500", bg: "bg-purple-500/10" },
          { label: "Tickets Held", value: mockRegistrations.length, icon: Ticket, color: "text-emerald-500", bg: "bg-emerald-500/10" },
          { label: "Favorites", value: 7, icon: Heart, color: "text-rose-500", bg: "bg-rose-500/10" },
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="bg-card rounded-2xl border border-border p-5 card-hover"
            >
              <div className="flex items-center justify-between mb-3">
                <div className={`w-10 h-10 rounded-xl ${stat.bg} ${stat.color} flex items-center justify-center`}>
                  <Icon className="w-5 h-5" />
                </div>
                <TrendingUp className="w-4 h-4 text-emerald-500" />
              </div>
              <p className="text-2xl font-bold">{stat.value}</p>
              <p className="text-sm text-muted-foreground mt-0.5">{stat.label}</p>
            </div>
          );
        })}
      </div>

      {/* Two Column Layout */}
      <div className="grid lg:grid-cols-5 gap-6">
        {/* My Registered Events */}
        <div className="lg:col-span-3 bg-card rounded-2xl border border-border p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold">My Registered Events</h2>
            <Link
              href="/user/my-events"
              className="text-sm text-primary font-medium flex items-center gap-1 hover:gap-2 transition-all"
            >
              View all <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="space-y-4 stagger-children">
            {registeredEvents.map((event) => {
              const reg = mockRegistrations.find((r) => r.eventId === event.id)!;
              return (
                <div
                  key={event.id}
                  className="flex gap-4 p-4 rounded-xl bg-secondary/30 hover:bg-secondary/50 transition-colors"
                >
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-20 h-20 rounded-xl object-cover flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-semibold text-sm line-clamp-1">{event.title}</h3>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-semibold flex-shrink-0 ${
                          reg.status === "confirmed"
                            ? "bg-emerald-500/10 text-emerald-600"
                            : "bg-amber-500/10 text-amber-600"
                        }`}
                      >
                        {reg.status}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {new Date(event.date).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                        })}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {event.time}
                      </span>
                    </div>
                    <div className="flex items-center gap-1 mt-1 text-xs text-muted-foreground">
                      <MapPin className="w-3 h-3" />
                      <span className="line-clamp-1">{event.location}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Recommended Events */}
        <div className="lg:col-span-2 bg-card rounded-2xl border border-border p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold">Recommended</h2>
            <Link
              href="/user/explore"
              className="text-sm text-primary font-medium flex items-center gap-1 hover:gap-2 transition-all"
            >
              Explore <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="space-y-4 stagger-children">
            {upcomingEvents.map((event) => (
              <div key={event.id} className="group cursor-pointer">
                <div className="relative h-32 rounded-xl overflow-hidden mb-3">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3">
                    <span className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-semibold border mb-1 ${categoryColors[event.category]}`}>
                      {categoryIcons[event.category]} {event.category}
                    </span>
                    <h3 className="text-sm font-semibold text-white line-clamp-1">{event.title}</h3>
                  </div>
                  <div className="absolute top-3 right-3">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-white/90 text-gray-800">
                      ${event.price}
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {new Date(event.date).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                    })}
                  </span>
                  <span className="flex items-center gap-1">
                    <Users className="w-3 h-3" />
                    {event.registered} registered
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
