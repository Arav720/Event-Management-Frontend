"use client";

import {
  BarChart3,
  TrendingUp,
  Users,
  DollarSign,
  Calendar,
  ArrowUpRight,
  ArrowDownRight,
  Eye,
  Ticket,
  Globe,
  Smartphone,
  Monitor,
} from "lucide-react";
import { mockEvents, categoryIcons } from "../../lib/data";

export default function AnalyticsPage() {
  const totalRevenue = mockEvents.reduce((sum, e) => sum + e.price * e.registered, 0);
  const totalRegistrations = mockEvents.reduce((sum, e) => sum + e.registered, 0);
  const totalViews = 48250;
  const conversionRate = ((totalRegistrations / totalViews) * 100).toFixed(1);

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold mb-1">Analytics</h1>
          <p className="text-muted-foreground">Track performance across all your events</p>
        </div>
        <select className="px-4 py-2.5 bg-card border border-border rounded-xl text-sm focus:outline-none">
          <option>Last 30 days</option>
          <option>Last 90 days</option>
          <option>This year</option>
          <option>All time</option>
        </select>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total Revenue", value: `$${(totalRevenue / 1000).toFixed(0)}K`, change: "+14.2%", up: true, icon: DollarSign, color: "text-emerald-500", bg: "bg-emerald-500/10" },
          { label: "Total Registrations", value: totalRegistrations.toLocaleString(), change: "+8.5%", up: true, icon: Users, color: "text-blue-500", bg: "bg-blue-500/10" },
          { label: "Page Views", value: `${(totalViews / 1000).toFixed(1)}K`, change: "+22.3%", up: true, icon: Eye, color: "text-purple-500", bg: "bg-purple-500/10" },
          { label: "Conversion Rate", value: `${conversionRate}%`, change: "-1.2%", up: false, icon: TrendingUp, color: "text-amber-500", bg: "bg-amber-500/10" },
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="bg-card rounded-2xl border border-border p-5 card-hover">
              <div className="flex items-center justify-between mb-3">
                <div className={`w-10 h-10 rounded-xl ${stat.bg} ${stat.color} flex items-center justify-center`}>
                  <Icon className="w-5 h-5" />
                </div>
                <span className={`flex items-center gap-0.5 text-xs font-semibold ${stat.up ? "text-emerald-500" : "text-red-500"}`}>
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

      <div className="grid lg:grid-cols-5 gap-6">
        {/* Registration Chart */}
        <div className="lg:col-span-3 bg-card rounded-2xl border border-border p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold">Registration Trends</h2>
            <div className="flex gap-4 text-xs">
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-primary" />
                Registrations
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-accent/50" />
                Views
              </span>
            </div>
          </div>
          {/* Simulated line chart using bars */}
          <div className="flex items-end gap-1 h-52">
            {Array.from({ length: 30 }, (_, i) => {
              const h1 = Math.random() * 60 + 20;
              const h2 = Math.random() * 40 + 10;
              return (
                <div key={i} className="flex-1 flex flex-col items-center gap-0.5 group cursor-pointer">
                  <div className="w-full flex flex-col items-center gap-0.5">
                    <div
                      className="w-full bg-accent/20 rounded-t transition-all group-hover:bg-accent/40"
                      style={{ height: `${h2}px` }}
                    />
                    <div
                      className="w-full bg-gradient-to-t from-primary to-accent rounded-t transition-all group-hover:opacity-80"
                      style={{ height: `${h1}px` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
          <div className="flex justify-between mt-2 text-[10px] text-muted-foreground">
            <span>Jan 18</span>
            <span>Jan 25</span>
            <span>Feb 1</span>
            <span>Feb 8</span>
            <span>Feb 17</span>
          </div>
        </div>

        {/* Top Events */}
        <div className="lg:col-span-2 bg-card rounded-2xl border border-border p-6">
          <h2 className="text-lg font-semibold mb-5">Top Performing Events</h2>
          <div className="space-y-4">
            {mockEvents
              .sort((a, b) => b.registered - a.registered)
              .slice(0, 5)
              .map((event, i) => (
                <div key={event.id} className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-secondary flex items-center justify-center text-xs font-bold text-muted-foreground">
                    {i + 1}
                  </span>
                  <img src={event.image} alt="" className="w-9 h-9 rounded-lg object-cover" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium line-clamp-1">{event.title}</p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-xs text-muted-foreground">
                        {event.registered} registrations
                      </span>
                      <div className="flex-1 h-1 bg-secondary rounded-full overflow-hidden max-w-20">
                        <div
                          className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
                          style={{ width: `${(event.registered / event.capacity) * 100}%` }}
                        />
                      </div>
                    </div>
                  </div>
                  <span className="text-sm font-bold">${(event.price * event.registered).toLocaleString()}</span>
                </div>
              ))}
          </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Revenue by Category */}
        <div className="bg-card rounded-2xl border border-border p-6">
          <h2 className="text-lg font-semibold mb-5">Revenue by Category</h2>
          <div className="space-y-3">
            {Object.entries(
              mockEvents.reduce((acc, e) => {
                const rev = e.price * e.registered;
                acc[e.category] = (acc[e.category] || 0) + rev;
                return acc;
              }, {} as Record<string, number>)
            )
              .sort((a, b) => b[1] - a[1])
              .slice(0, 6)
              .map(([cat, rev]) => {
                const maxRev = mockEvents.reduce((sum, e) => sum + e.price * e.registered, 0);
                return (
                  <div key={cat} className="space-y-1.5">
                    <div className="flex items-center justify-between text-sm">
                      <span className="flex items-center gap-1.5">
                        {categoryIcons[cat]} {cat}
                      </span>
                      <span className="font-semibold">${(rev / 1000).toFixed(1)}K</span>
                    </div>
                    <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-primary to-accent rounded-full transition-all"
                        style={{ width: `${(rev / maxRev) * 100}%` }}
                      />
                    </div>
                  </div>
                );
              })}
          </div>
        </div>

        {/* Audience Demographics (simulated) */}
        <div className="bg-card rounded-2xl border border-border p-6">
          <h2 className="text-lg font-semibold mb-5">Audience by Device</h2>
          <div className="flex items-center justify-center gap-8 mb-6">
            {/* Pie Chart Simulation */}
            <div className="relative w-32 h-32">
              <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="20" className="text-secondary" />
                <circle cx="50" cy="50" r="40" fill="none" stroke="url(#grad1)" strokeWidth="20" strokeDasharray="155 251.33" />
                <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="20" strokeDasharray="62 251.33" strokeDashoffset="-155" className="text-accent/60" />
                <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="20" strokeDasharray="34 251.33" strokeDashoffset="-217" className="text-emerald-400" />
                <defs>
                  <linearGradient id="grad1">
                    <stop offset="0%" stopColor="var(--primary)" />
                    <stop offset="100%" stopColor="var(--accent)" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </div>
          <div className="space-y-3">
            {[
              { label: "Desktop", value: "62%", icon: Monitor, color: "bg-primary" },
              { label: "Mobile", value: "25%", icon: Smartphone, color: "bg-accent/60" },
              { label: "Tablet", value: "13%", icon: Globe, color: "bg-emerald-400" },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className={`w-2.5 h-2.5 rounded-full ${item.color}`} />
                    <Icon className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm">{item.label}</span>
                  </div>
                  <span className="text-sm font-semibold">{item.value}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-card rounded-2xl border border-border p-6">
          <h2 className="text-lg font-semibold mb-5">Quick Insights</h2>
          <div className="space-y-4">
            {[
              { label: "Best performing day", value: "Saturday", desc: "42% more registrations" },
              { label: "Peak registration hour", value: "2:00 PM", desc: "EST timezone" },
              { label: "Average ticket price", value: `$${Math.round(mockEvents.reduce((s, e) => s + e.price, 0) / mockEvents.length)}`, desc: "across all events" },
              { label: "Repeat attendees", value: "34%", desc: "attend more than 1 event" },
              { label: "Social shares", value: "1,240", desc: "total shares this month" },
            ].map((insight) => (
              <div key={insight.label} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                <div>
                  <p className="text-sm font-medium">{insight.label}</p>
                  <p className="text-[10px] text-muted-foreground">{insight.desc}</p>
                </div>
                <span className="text-sm font-bold gradient-text">{insight.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
