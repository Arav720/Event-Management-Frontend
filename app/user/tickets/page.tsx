"use client";

import {
  Calendar,
  Clock,
  MapPin,
  QrCode,
  Download,
  Share2,
  Ticket as TicketIcon,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { mockEvents, mockRegistrations, categoryIcons } from "../../lib/data";

export default function TicketsPage() {
  const tickets = mockRegistrations.map((reg) => ({
    ...reg,
    event: mockEvents.find((e) => e.id === reg.eventId)!,
  }));

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold mb-1">My Tickets</h1>
        <p className="text-muted-foreground">
          {tickets.length} tickets in your wallet
        </p>
      </div>

      <div className="grid gap-6 stagger-children">
        {tickets.map((ticket) => (
          <div
            key={ticket.id}
            className="bg-card rounded-2xl border border-border overflow-hidden card-hover"
          >
            {/* Ticket Header */}
            <div className="bg-gradient-to-r from-primary/10 to-accent/10 p-5 border-b border-border">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                    <TicketIcon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Ticket #{ticket.id.toUpperCase()}</p>
                    <p className="font-semibold">{ticket.ticketType}</p>
                  </div>
                </div>
                <div
                  className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${
                    ticket.status === "confirmed"
                      ? "bg-emerald-500/10 text-emerald-600"
                      : ticket.status === "pending"
                      ? "bg-amber-500/10 text-amber-600"
                      : "bg-red-500/10 text-red-600"
                  }`}
                >
                  {ticket.status === "confirmed" ? (
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  ) : (
                    <AlertCircle className="w-3.5 h-3.5" />
                  )}
                  {ticket.status.charAt(0).toUpperCase() + ticket.status.slice(1)}
                </div>
              </div>
            </div>

            <div className="p-5">
              <div className="flex flex-col sm:flex-row gap-5">
                {/* Event Info */}
                <div className="flex-1">
                  <h3 className="text-lg font-bold mb-3">{ticket.event.title}</h3>
                  <div className="space-y-2.5">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="w-4 h-4 text-primary" />
                      {new Date(ticket.event.date).toLocaleDateString("en-US", {
                        weekday: "long",
                        month: "long",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Clock className="w-4 h-4 text-primary" />
                      {ticket.event.time} - {ticket.event.endTime}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <MapPin className="w-4 h-4 text-primary" />
                      {ticket.event.location}
                    </div>
                  </div>
                  <div className="mt-4 text-sm">
                    <span className="text-muted-foreground">Registered on: </span>
                    <span className="font-medium">
                      {new Date(ticket.registeredAt).toLocaleDateString("en-US", {
                        month: "long",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </span>
                  </div>
                </div>

                {/* QR Code Placeholder */}
                <div className="flex flex-col items-center gap-3">
                  <div className="w-36 h-36 bg-secondary rounded-xl border-2 border-dashed border-border flex flex-col items-center justify-center">
                    <QrCode className="w-12 h-12 text-muted-foreground/50" />
                    <p className="text-[10px] text-muted-foreground mt-1">Scan to check in</p>
                  </div>
                  <p className="text-xs text-muted-foreground font-mono">
                    {ticket.id.toUpperCase()}-{ticket.eventId.toUpperCase()}
                  </p>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2 mt-5 pt-4 border-t border-border">
                <button className="flex-1 flex items-center justify-center gap-2 py-2 bg-primary text-primary-foreground text-sm font-medium rounded-xl hover:opacity-90 transition-all">
                  <Download className="w-4 h-4" />
                  Download Ticket
                </button>
                <button className="flex items-center justify-center gap-2 px-4 py-2 bg-secondary text-foreground text-sm font-medium rounded-xl hover:bg-secondary/80 transition-colors">
                  <Share2 className="w-4 h-4" />
                  Share
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
