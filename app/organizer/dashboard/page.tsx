"use client";

import Link from "next/link";
import {
  Calendar,
  Users,
  DollarSign,
  TrendingUp,
  ArrowRight,
  ArrowUpRight,
  ArrowDownRight,
  Eye,
  Ticket,
  BarChart3,
  Clock,
  MapPin,
  Plus,
} from "lucide-react";
import { mockEvents, categoryColors, categoryIcons } from "../../lib/data";

export default function OrganizerDashboard() {
  const totalRevenue = mockEvents.reduce((sum, e) => sum + e.price * e.registered, 0);
  const totalRegistrations = mockEvents.reduce((sum, e) => sum + e.registered, 0);
  const totalCapacity = mockEvents.reduce((sum, e) => sum + e.capacity, 0);
  const avgOccupancy = Math.round((totalRegistrations / totalCapacity) * 100);

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Welcome Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold mb-1">Welcome back, Sarah 🎉</h1>
          <p className="text-muted-foreground">Here&apos;s what&apos;s happening with your events today</p>
        </div>
        <Link
          href="/organizer/create"
          className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-primary to-accent text-primary-foreground text-sm font-semibold rounded-xl hover:opacity-90 transition-all shadow-lg shadow-primary/25"
        >
          <Plus className="w-4 h-4" />
          Create Event
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            label: "Total Revenue",
            value: `$${(totalRevenue / 1000).toFixed(1)}K`,
            change: "+12.5%",
            up: true,
            icon: DollarSign,
            color: "text-emerald-500",
            bg: "bg-emerald-500/10",
          },
          {
            label: "Total Events",
            value: mockEvents.length.toString(),
            change: "+3",
            up: true,
            icon: Calendar,
            color: "text-blue-500",
            bg: "bg-blue-500/10",
          },
          {
            label: "Total Registrations",
            value: totalRegistrations.toLocaleString(),
            change: "+8.2%",
            up: true,
            icon: Users,
            color: "text-purple-500",
            bg: "bg-purple-500/10",
          },
          {
            label: "Avg. Occupancy",
            value: `${avgOccupancy}%`,
            change: "-2.1%",
            up: false,
            icon: TrendingUp,
            color: "text-amber-500",
            bg: "bg-amber-500/10",
          },
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="bg-card rounded-2xl border border-border p-5 card-hover">
              <div className="flex items-center justify-between mb-3">
                <div className={`w-10 h-10 rounded-xl ${stat.bg} ${stat.color} flex items-center justify-center`}>
                  <Icon className="w-5 h-5" />
                </div>
                <span
                  className={`flex items-center gap-0.5 text-xs font-semibold ${
                    stat.up ? "text-emerald-500" : "text-red-500"
                  }`}
                >
                  {stat.up ? <ArrowUpRight className="w-3.5 h-3.5" /> : <ArrowDownRight className="w-3.5 h-3.5" />}
                  {stat.change}
                </span>
              </div>
              <p className="text-2xl font-bold">{stat.value}</p>
              <p className="text-sm text-muted-foreground mt-0.5">{stat.label}</p>
            </div>
          );
        })}
      </div>

      {/* Charts & Activity */}
      <div className="grid lg:grid-cols-5 gap-6">
        {/* Revenue Chart Placeholder */}
        <div className="lg:col-span-3 bg-card rounded-2xl border border-border p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold">Revenue Overview</h2>
            <select className="px-3 py-1.5 bg-secondary border border-border rounded-lg text-xs focus:outline-none">
              <option>Last 7 days</option>
              <option>Last 30 days</option>
              <option>Last 90 days</option>
            </select>
          </div>
          {/* Chart Bars */}
          <div className="flex items-end gap-2 h-48">
            {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day, i) => {
              const heights = [60, 80, 45, 90, 70, 95, 55];
              return (
                <div key={day} className="flex-1 flex flex-col items-center gap-2">
                  <div className="w-full relative group">
                    <div
                      className="w-full bg-gradient-to-t from-primary to-accent rounded-t-lg transition-all hover:opacity-80 cursor-pointer"
                      style={{ height: `${heights[i] * 1.8}px` }}
                    />
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 bg-foreground text-background text-[10px] font-bold rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                      ${(heights[i] * 42).toLocaleString()}
                    </div>
                  </div>
                  <span className="text-[10px] text-muted-foreground font-medium">{day}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="lg:col-span-2 bg-card rounded-2xl border border-border p-6">
          <h2 className="text-lg font-semibold mb-5">Recent Activity</h2>
          <div className="space-y-4">
            {[
              { action: "New registration", detail: "John D. registered for Tech Innovation Summit", time: "5 min ago", color: "bg-emerald-500" },
              { action: "Ticket sold", detail: "VIP ticket for Summer Music Festival", time: "12 min ago", color: "bg-blue-500" },
              { action: "Event updated", detail: "Changed venue for Startup Pitch Night", time: "1 hour ago", color: "bg-amber-500" },
              { action: "New registration", detail: "Emily R. registered for Art Exhibition", time: "2 hours ago", color: "bg-emerald-500" },
              { action: "Review received", detail: "5-star review for Wellness Retreat", time: "3 hours ago", color: "bg-purple-500" },
              { action: "Payout processed", detail: "$2,450 deposited to your account", time: "5 hours ago", color: "bg-teal-500" },
            ].map((activity, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${activity.color}`} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium">{activity.action}</p>
                  <p className="text-xs text-muted-foreground line-clamp-1">{activity.detail}</p>
                  <p className="text-[10px] text-muted-foreground/70 mt-0.5">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Events Table */}
      <div className="bg-card rounded-2xl border border-border overflow-hidden">
        <div className="p-6 border-b border-border flex items-center justify-between">
          <h2 className="text-lg font-semibold">Your Events</h2>
          <Link
            href="/organizer/events"
            className="text-sm text-primary font-medium flex items-center gap-1 hover:gap-2 transition-all"
          >
            View all <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Event</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Date</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Registrations</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Revenue</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="stagger-children">
              {mockEvents.slice(0, 5).map((event) => (
                <tr key={event.id} className="border-b border-border hover:bg-secondary/30 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img src={event.image} alt="" className="w-10 h-10 rounded-lg object-cover" />
                      <div>
                        <p className="text-sm font-medium line-clamp-1">{event.title}</p>
                        <p className="text-xs text-muted-foreground">{event.category}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-muted-foreground">
                    {new Date(event.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">{event.registered}</span>
                      <span className="text-xs text-muted-foreground">/ {event.capacity}</span>
                      <div className="w-16 h-1.5 bg-secondary rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
                          style={{ width: `${(event.registered / event.capacity) * 100}%` }}
                        />
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm font-semibold">
                    ${(event.price * event.registered).toLocaleString()}
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-600 border border-emerald-500/20">
                      Active
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
