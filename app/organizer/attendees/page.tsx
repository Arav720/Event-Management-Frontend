"use client";

import { useState } from "react";
import {
  Search,
  Users,
  Mail,
  Phone,
  Calendar,
  Ticket,
  CheckCircle2,
  AlertCircle,
  Clock,
  Download,
  Filter,
  MoreVertical,
} from "lucide-react";
import { mockEvents } from "../../lib/data";

const attendees = [
  { id: 1, name: "John Doe", email: "john@example.com", phone: "+1 555-0101", event: "Tech Innovation Summit 2026", ticket: "VIP", status: "confirmed", date: "Jan 15, 2026", avatar: "JD" },
  { id: 2, name: "Emily Roberts", email: "emily@example.com", phone: "+1 555-0102", event: "Summer Music Festival", ticket: "General", status: "confirmed", date: "Jan 18, 2026", avatar: "ER" },
  { id: 3, name: "Mike Chen", email: "mike@example.com", phone: "+1 555-0103", event: "Tech Innovation Summit 2026", ticket: "General", status: "pending", date: "Jan 20, 2026", avatar: "MC" },
  { id: 4, name: "Sarah K.", email: "sarah.k@example.com", phone: "+1 555-0104", event: "Startup Pitch Night", ticket: "General", status: "confirmed", date: "Jan 22, 2026", avatar: "SK" },
  { id: 5, name: "David Wilson", email: "david@example.com", phone: "+1 555-0105", event: "Contemporary Art Exhibition", ticket: "VIP", status: "confirmed", date: "Jan 25, 2026", avatar: "DW" },
  { id: 6, name: "Lisa Park", email: "lisa@example.com", phone: "+1 555-0106", event: "Gourmet Food & Wine Festival", ticket: "General", status: "cancelled", date: "Feb 01, 2026", avatar: "LP" },
  { id: 7, name: "James Brown", email: "james@example.com", phone: "+1 555-0107", event: "Summer Music Festival", ticket: "VIP", status: "confirmed", date: "Feb 03, 2026", avatar: "JB" },
  { id: 8, name: "Ana Martinez", email: "ana@example.com", phone: "+1 555-0108", event: "Wellness Retreat", ticket: "General", status: "pending", date: "Feb 05, 2026", avatar: "AM" },
];

const avatarColors = [
  "from-blue-500 to-indigo-500",
  "from-emerald-500 to-teal-500",
  "from-purple-500 to-pink-500",
  "from-amber-500 to-orange-500",
  "from-rose-500 to-red-500",
  "from-cyan-500 to-blue-500",
  "from-violet-500 to-purple-500",
  "from-green-500 to-emerald-500",
];

export default function AttendeesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const filteredAttendees = attendees.filter((a) => {
    const matchesSearch =
      a.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.event.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || a.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold mb-1">Attendees</h1>
          <p className="text-muted-foreground">{attendees.length} total registrations across all events</p>
        </div>
        <button className="flex items-center gap-2 px-5 py-2.5 bg-secondary text-foreground text-sm font-medium rounded-xl hover:bg-secondary/80 transition-colors">
          <Download className="w-4 h-4" />
          Export CSV
        </button>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Confirmed", value: attendees.filter((a) => a.status === "confirmed").length, color: "text-emerald-500", bg: "bg-emerald-500/10" },
          { label: "Pending", value: attendees.filter((a) => a.status === "pending").length, color: "text-amber-500", bg: "bg-amber-500/10" },
          { label: "Cancelled", value: attendees.filter((a) => a.status === "cancelled").length, color: "text-red-500", bg: "bg-red-500/10" },
        ].map((stat) => (
          <div key={stat.label} className="bg-card rounded-2xl border border-border p-4">
            <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
            <p className="text-sm text-muted-foreground">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search by name, email, or event..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-4 py-3 bg-card border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
          />
        </div>
        <div className="flex gap-1 bg-secondary/50 p-1 rounded-xl">
          {["all", "confirmed", "pending", "cancelled"].map((status) => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={`px-4 py-2 rounded-lg text-xs font-medium capitalize transition-all ${
                statusFilter === status
                  ? "bg-card text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Attendees Table */}
      <div className="bg-card rounded-2xl border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Attendee</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Event</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Ticket</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Date</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider"></th>
              </tr>
            </thead>
            <tbody className="stagger-children">
              {filteredAttendees.map((attendee, i) => (
                <tr key={attendee.id} className="border-b border-border hover:bg-secondary/30 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-9 h-9 rounded-full bg-gradient-to-br ${avatarColors[i % avatarColors.length]} flex items-center justify-center text-white text-xs font-bold`}>
                        {attendee.avatar}
                      </div>
                      <div>
                        <p className="text-sm font-medium">{attendee.name}</p>
                        <p className="text-xs text-muted-foreground">{attendee.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-muted-foreground max-w-[200px] truncate">
                    {attendee.event}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                      attendee.ticket === "VIP"
                        ? "bg-purple-500/10 text-purple-600"
                        : "bg-secondary text-muted-foreground"
                    }`}>
                      {attendee.ticket}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-muted-foreground">{attendee.date}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold w-fit ${
                        attendee.status === "confirmed"
                          ? "bg-emerald-500/10 text-emerald-600"
                          : attendee.status === "pending"
                          ? "bg-amber-500/10 text-amber-600"
                          : "bg-red-500/10 text-red-600"
                      }`}
                    >
                      {attendee.status === "confirmed" ? (
                        <CheckCircle2 className="w-3 h-3" />
                      ) : attendee.status === "pending" ? (
                        <Clock className="w-3 h-3" />
                      ) : (
                        <AlertCircle className="w-3 h-3" />
                      )}
                      {attendee.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button className="p-1.5 rounded-lg hover:bg-secondary transition-colors">
                      <MoreVertical className="w-4 h-4 text-muted-foreground" />
                    </button>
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
