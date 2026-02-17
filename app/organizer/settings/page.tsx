"use client";

import { useState } from "react";
import {
  User,
  Bell,
  Shield,
  CreditCard,
  Building2,
  Mail,
  Phone,
  MapPin,
  Globe,
  Save,
  Camera,
  Check,
} from "lucide-react";

export default function OrganizerSettingsPage() {
  const [activeTab, setActiveTab] = useState("profile");
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const tabs = [
    { id: "profile", label: "Profile", icon: User },
    { id: "organization", label: "Organization", icon: Building2 },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "payout", label: "Payout", icon: CreditCard },
    { id: "security", label: "Security", icon: Shield },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold mb-1">Settings</h1>
        <p className="text-muted-foreground">Manage your account and organization preferences</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Sidebar Tabs */}
        <div className="lg:w-56 shrink-0">
          <div className="bg-card rounded-2xl border border-border p-2 flex lg:flex-col gap-1 overflow-x-auto">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-sm font-medium transition-all whitespace-nowrap ${
                    activeTab === tab.id
                      ? "bg-primary text-white"
                      : "text-muted-foreground hover:bg-secondary"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 min-w-0">
          {activeTab === "profile" && (
            <div className="bg-card rounded-2xl border border-border p-6 space-y-8">
              <h2 className="text-lg font-semibold">Personal Information</h2>

              {/* Avatar */}
              <div className="flex items-center gap-5">
                <div className="relative">
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center text-white text-2xl font-bold">
                    JD
                  </div>
                  <button className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-primary text-white flex items-center justify-center shadow-lg hover:scale-110 transition-transform">
                    <Camera className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div>
                  <p className="font-semibold">John Doe</p>
                  <p className="text-sm text-muted-foreground">Event Organizer</p>
                </div>
              </div>

              {/* Form */}
              <div className="grid sm:grid-cols-2 gap-5">
                {[
                  { label: "First Name", value: "John", icon: User },
                  { label: "Last Name", value: "Doe", icon: User },
                  { label: "Email", value: "john@eventflow.com", icon: Mail },
                  { label: "Phone", value: "+1 (555) 123-4567", icon: Phone },
                  { label: "Location", value: "San Francisco, CA", icon: MapPin },
                  { label: "Website", value: "https://johndoe.com", icon: Globe },
                ].map((field) => {
                  const Icon = field.icon;
                  return (
                    <div key={field.label} className="space-y-1.5">
                      <label className="text-sm font-medium text-muted-foreground">{field.label}</label>
                      <div className="relative">
                        <Icon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <input
                          type="text"
                          defaultValue={field.value}
                          className="w-full pl-10 pr-4 py-2.5 bg-secondary/50 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-medium text-muted-foreground">Bio</label>
                <textarea
                  rows={3}
                  defaultValue="Passionate event organizer with 5+ years of experience creating unforgettable experiences."
                  className="w-full px-4 py-2.5 bg-secondary/50 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition resize-none"
                />
              </div>
            </div>
          )}

          {activeTab === "organization" && (
            <div className="bg-card rounded-2xl border border-border p-6 space-y-8">
              <h2 className="text-lg font-semibold">Organization Details</h2>

              <div className="grid sm:grid-cols-2 gap-5">
                {[
                  { label: "Organization Name", value: "EventFlow Productions", icon: Building2 },
                  { label: "Business Email", value: "contact@eventflow.com", icon: Mail },
                  { label: "Business Phone", value: "+1 (555) 900-1234", icon: Phone },
                  { label: "Address", value: "123 Market St, SF, CA 94105", icon: MapPin },
                ].map((field) => {
                  const Icon = field.icon;
                  return (
                    <div key={field.label} className="space-y-1.5">
                      <label className="text-sm font-medium text-muted-foreground">{field.label}</label>
                      <div className="relative">
                        <Icon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <input
                          type="text"
                          defaultValue={field.value}
                          className="w-full pl-10 pr-4 py-2.5 bg-secondary/50 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="space-y-1.5">
                <label className="text-sm font-medium text-muted-foreground">Description</label>
                <textarea
                  rows={4}
                  defaultValue="We create world-class events that bring people together. From tech conferences to cultural festivals, we deliver unforgettable experiences."
                  className="w-full px-4 py-2.5 bg-secondary/50 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition resize-none"
                />
              </div>

              <div className="p-4 bg-primary/5 rounded-xl border border-primary/20">
                <p className="text-sm font-medium mb-1">Verification Status</p>
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-emerald-500 flex items-center justify-center">
                    <Check className="w-3 h-3 text-white" />
                  </span>
                  <span className="text-sm text-emerald-600 font-medium">Verified Organization</span>
                </div>
              </div>
            </div>
          )}

          {activeTab === "notifications" && (
            <div className="bg-card rounded-2xl border border-border p-6 space-y-6">
              <h2 className="text-lg font-semibold">Notification Preferences</h2>

              {[
                { title: "Email Notifications", items: [
                  { label: "New registrations", desc: "Get notified when someone registers for your event", on: true },
                  { label: "Registration cancellations", desc: "When an attendee cancels their registration", on: true },
                  { label: "Event reminders", desc: "Reminders before your events start", on: true },
                  { label: "Weekly analytics", desc: "Receive weekly performance summaries", on: false },
                ]},
                { title: "Push Notifications", items: [
                  { label: "Real-time registrations", desc: "Instant notifications for new registrations", on: true },
                  { label: "Messages from attendees", desc: "Get notified of attendee questions", on: true },
                  { label: "Payout updates", desc: "When payouts are processed", on: true },
                ]},
                { title: "Marketing", items: [
                  { label: "Product updates", desc: "New features and improvements", on: false },
                  { label: "Tips & tutorials", desc: "Best practices for event organizers", on: false },
                ]},
              ].map((section) => (
                <div key={section.title} className="space-y-3">
                  <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">{section.title}</h3>
                  {section.items.map((item) => (
                    <div key={item.label} className="flex items-center justify-between py-3 border-b border-border last:border-0">
                      <div>
                        <p className="text-sm font-medium">{item.label}</p>
                        <p className="text-xs text-muted-foreground">{item.desc}</p>
                      </div>
                      <label className="relative inline-flex cursor-pointer">
                        <input type="checkbox" defaultChecked={item.on} className="sr-only peer" />
                        <div className="w-10 h-5.5 bg-secondary rounded-full peer peer-checked:bg-primary transition-colors after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-4.5 after:w-4.5 after:transition-all peer-checked:after:translate-x-[18px] after:shadow-sm" />
                      </label>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          )}

          {activeTab === "payout" && (
            <div className="bg-card rounded-2xl border border-border p-6 space-y-8">
              <h2 className="text-lg font-semibold">Payout Settings</h2>

              <div className="p-4 bg-gradient-to-r from-primary/10 to-accent/10 rounded-xl border border-primary/20">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-medium text-muted-foreground">Available Balance</p>
                  <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full font-medium">Active</span>
                </div>
                <p className="text-3xl font-bold gradient-text">$12,450.00</p>
                <p className="text-xs text-muted-foreground mt-1">Next payout: March 15, 2025</p>
              </div>

              <div className="space-y-4">
                <h3 className="text-sm font-semibold">Payout Method</h3>
                <div className="grid sm:grid-cols-2 gap-3">
                  {[
                    { method: "Bank Account", detail: "****4567", active: true },
                    { method: "PayPal", detail: "john@eventflow.com", active: false },
                  ].map((pm) => (
                    <div
                      key={pm.method}
                      className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                        pm.active
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-muted-foreground/30"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <CreditCard className="w-5 h-5 text-muted-foreground mb-2" />
                          <p className="text-sm font-semibold">{pm.method}</p>
                          <p className="text-xs text-muted-foreground">{pm.detail}</p>
                        </div>
                        {pm.active && (
                          <span className="w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                            <Check className="w-3 h-3 text-white" />
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="text-sm font-semibold">Payout Schedule</h3>
                <select className="w-full px-4 py-2.5 bg-secondary/50 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition">
                  <option>Weekly (Every Monday)</option>
                  <option>Bi-weekly</option>
                  <option>Monthly (1st of month)</option>
                  <option>After each event</option>
                </select>
              </div>

              <div className="space-y-3">
                <h3 className="text-sm font-semibold">Recent Payouts</h3>
                <div className="space-y-2">
                  {[
                    { date: "Feb 25, 2025", amount: "$3,200.00", status: "Completed" },
                    { date: "Feb 18, 2025", amount: "$2,850.00", status: "Completed" },
                    { date: "Feb 11, 2025", amount: "$1,975.00", status: "Completed" },
                  ].map((payout, i) => (
                    <div key={i} className="flex items-center justify-between py-3 border-b border-border last:border-0">
                      <div>
                        <p className="text-sm font-medium">{payout.date}</p>
                        <p className="text-xs text-emerald-500 font-medium">{payout.status}</p>
                      </div>
                      <span className="text-sm font-bold">{payout.amount}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === "security" && (
            <div className="bg-card rounded-2xl border border-border p-6 space-y-8">
              <h2 className="text-lg font-semibold">Security Settings</h2>

              <div className="space-y-5">
                <h3 className="text-sm font-semibold">Change Password</h3>
                {["Current Password", "New Password", "Confirm New Password"].map((label) => (
                  <div key={label} className="space-y-1.5">
                    <label className="text-sm font-medium text-muted-foreground">{label}</label>
                    <div className="relative">
                      <Shield className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <input
                        type="password"
                        placeholder="••••••••"
                        className="w-full pl-10 pr-4 py-2.5 bg-secondary/50 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition"
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-4">
                <h3 className="text-sm font-semibold">Two-Factor Authentication</h3>
                <div className="flex items-center justify-between p-4 bg-secondary/50 rounded-xl border border-border">
                  <div>
                    <p className="text-sm font-medium">Authenticator App</p>
                    <p className="text-xs text-muted-foreground">Use an authenticator app for 2FA</p>
                  </div>
                  <button className="px-4 py-2 bg-primary text-white text-sm rounded-xl hover:opacity-90 transition">
                    Enable
                  </button>
                </div>
                <div className="flex items-center justify-between p-4 bg-secondary/50 rounded-xl border border-border">
                  <div>
                    <p className="text-sm font-medium">SMS Verification</p>
                    <p className="text-xs text-muted-foreground">Receive codes via text message</p>
                  </div>
                  <span className="text-xs font-medium text-emerald-500 bg-emerald-500/10 px-2.5 py-1 rounded-full">Active</span>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="text-sm font-semibold">Active Sessions</h3>
                {[
                  { device: "Chrome on MacOS", time: "Current session", current: true },
                  { device: "Safari on iPhone", time: "2 hours ago", current: false },
                ].map((session, i) => (
                  <div key={i} className="flex items-center justify-between py-3 border-b border-border last:border-0">
                    <div>
                      <p className="text-sm font-medium">{session.device}</p>
                      <p className="text-xs text-muted-foreground">{session.time}</p>
                    </div>
                    {session.current ? (
                      <span className="text-xs text-emerald-500 font-medium">Current</span>
                    ) : (
                      <button className="text-xs text-red-500 font-medium hover:underline">Revoke</button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Save Button */}
          <div className="flex justify-end gap-3 mt-6">
            <button className="px-5 py-2.5 bg-secondary text-foreground rounded-xl text-sm font-medium hover:bg-secondary/80 transition">
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="px-6 py-2.5 bg-gradient-to-r from-primary to-accent text-white rounded-xl text-sm font-medium hover:opacity-90 transition flex items-center gap-2"
            >
              {saved ? (
                <>
                  <Check className="w-4 h-4" /> Saved!
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" /> Save Changes
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
