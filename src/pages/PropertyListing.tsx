import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Home, MapPin, Bed, Bath, Square, Calendar, ArrowRight, Heart, Share2, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";

const MOCK_PROPERTY = {
  id: "prop-001",
  title: "Modern 2-Bedroom Apartment in Sandton",
  address: "42 Rivonia Road, Sandton, Johannesburg",
  price: 12500,
  deposit: 12500,
  bedrooms: 2,
  bathrooms: 1,
  size: 75,
  description:
    "A beautifully renovated 2-bedroom apartment in the heart of Sandton. Features open-plan living, modern kitchen with granite countertops, built-in wardrobes, secure parking, and 24-hour security. Close to Sandton City, Gautrain station, and major highways.",
  features: ["Secure parking", "24hr security", "Fibre-ready", "Built-in wardrobes", "Balcony", "Pet-friendly"],
  images: [
    "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80",
    "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80",
    "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80",
  ],
  availableFrom: "1 April 2026",
  viewingSlots: [
    { id: "v1", date: "Sat, 7 Mar", time: "10:00 AM", available: true },
    { id: "v2", date: "Sat, 7 Mar", time: "2:00 PM", available: true },
    { id: "v3", date: "Sun, 8 Mar", time: "11:00 AM", available: false },
    { id: "v4", date: "Wed, 11 Mar", time: "5:00 PM", available: true },
    { id: "v5", date: "Sat, 14 Mar", time: "10:00 AM", available: true },
    { id: "v6", date: "Sat, 14 Mar", time: "2:00 PM", available: true },
  ],
  landlord: "Thandi M.",
};

const PropertyListing = () => {
  const navigate = useNavigate();
  const [currentImage, setCurrentImage] = useState(0);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [bookingStep, setBookingStep] = useState<"view" | "book" | "confirmed">("view");
  const [bookingForm, setBookingForm] = useState({ name: "", phone: "", email: "" });

  const property = MOCK_PROPERTY;

  const handleBookViewing = () => {
    if (!bookingForm.name || !bookingForm.phone || !bookingForm.email || !selectedSlot) return;
    setBookingStep("confirmed");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Nav */}
      <nav className="flex items-center justify-between px-6 py-4 border-b border-border">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate("/")}>
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <Home className="w-4 h-4 text-primary-foreground" />
          </div>
          <span className="font-display font-bold text-lg">RentSafe</span>
        </div>
        <Button variant="ghost" size="sm" onClick={() => navigate("/onboarding?role=tenant")}>
          Sign In
        </Button>
      </nav>

      <div className="max-w-5xl mx-auto px-4 py-6">
        {/* Image Gallery */}
        <div className="relative rounded-xl overflow-hidden mb-6 aspect-[16/9] bg-muted">
          <img
            src={property.images[currentImage]}
            alt={property.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute top-4 right-4 flex gap-2">
            <Button size="icon" variant="secondary" className="rounded-full bg-card/80 backdrop-blur-sm">
              <Heart className="w-4 h-4" />
            </Button>
            <Button size="icon" variant="secondary" className="rounded-full bg-card/80 backdrop-blur-sm">
              <Share2 className="w-4 h-4" />
            </Button>
          </div>
          {property.images.length > 1 && (
            <>
              <Button
                size="icon"
                variant="secondary"
                className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-card/80 backdrop-blur-sm"
                onClick={() => setCurrentImage((p) => (p === 0 ? property.images.length - 1 : p - 1))}
              >
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <Button
                size="icon"
                variant="secondary"
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-card/80 backdrop-blur-sm"
                onClick={() => setCurrentImage((p) => (p === property.images.length - 1 ? 0 : p + 1))}
              >
                <ChevronRight className="w-4 h-4" />
              </Button>
            </>
          )}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5">
            {property.images.map((_, i) => (
              <button
                key={i}
                className={`w-2 h-2 rounded-full transition-colors ${i === currentImage ? "bg-primary-foreground" : "bg-primary-foreground/40"}`}
                onClick={() => setCurrentImage(i)}
              />
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Property Details */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h1 className="text-2xl font-display font-bold">{property.title}</h1>
                  <p className="text-muted-foreground flex items-center gap-1 mt-1">
                    <MapPin className="w-4 h-4" /> {property.address}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1 mt-3">
                <span className="text-3xl font-display font-bold text-primary">R{property.price.toLocaleString()}</span>
                <span className="text-muted-foreground">/month</span>
              </div>
            </div>

            <div className="flex gap-6 text-sm">
              <div className="flex items-center gap-1.5 text-muted-foreground">
                <Bed className="w-4 h-4" /> {property.bedrooms} Beds
              </div>
              <div className="flex items-center gap-1.5 text-muted-foreground">
                <Bath className="w-4 h-4" /> {property.bathrooms} Bath
              </div>
              <div className="flex items-center gap-1.5 text-muted-foreground">
                <Square className="w-4 h-4" /> {property.size}m²
              </div>
              <div className="flex items-center gap-1.5 text-muted-foreground">
                <Calendar className="w-4 h-4" /> Available {property.availableFrom}
              </div>
            </div>

            <Separator />

            <div>
              <h2 className="font-display font-semibold text-lg mb-2">Description</h2>
              <p className="text-muted-foreground leading-relaxed">{property.description}</p>
            </div>

            <div>
              <h2 className="font-display font-semibold text-lg mb-3">Features</h2>
              <div className="flex flex-wrap gap-2">
                {property.features.map((f) => (
                  <Badge key={f} variant="secondary">{f}</Badge>
                ))}
              </div>
            </div>

            <Separator />

            {/* Location Map Placeholder */}
            <div>
              <h2 className="font-display font-semibold text-lg mb-3">Location</h2>
              <div className="rounded-xl bg-muted h-48 flex items-center justify-center border border-border">
                <div className="text-center text-muted-foreground">
                  <MapPin className="w-8 h-8 mx-auto mb-2" />
                  <p className="text-sm font-medium">{property.address}</p>
                  <p className="text-xs mt-1">Map integration coming soon</p>
                </div>
              </div>
            </div>
          </div>

          {/* Booking Sidebar */}
          <div className="lg:col-span-1">
            <Card className="sticky top-6">
              <CardHeader>
                <CardTitle className="text-lg">
                  {bookingStep === "confirmed" ? "Viewing Booked!" : "Book a Viewing"}
                </CardTitle>
              </CardHeader>
              <CardContent>
                {bookingStep === "confirmed" ? (
                  <div className="text-center space-y-4 animate-fade-in">
                    <div className="w-12 h-12 rounded-full bg-success/10 flex items-center justify-center mx-auto">
                      <Calendar className="w-6 h-6 text-success" />
                    </div>
                    <div>
                      <p className="font-medium">
                        {property.viewingSlots.find((s) => s.id === selectedSlot)?.date}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {property.viewingSlots.find((s) => s.id === selectedSlot)?.time}
                      </p>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      You'll receive a confirmation email with directions.
                    </p>
                    <Separator />
                    <Button className="w-full gap-2" onClick={() => navigate("/apply/prop-001")}>
                      Apply for this Property <ArrowRight className="w-4 h-4" />
                    </Button>
                  </div>
                ) : bookingStep === "book" ? (
                  <div className="space-y-4 animate-fade-in">
                    <p className="text-sm text-muted-foreground">
                      Selected: <span className="font-medium text-foreground">
                        {property.viewingSlots.find((s) => s.id === selectedSlot)?.date},{" "}
                        {property.viewingSlots.find((s) => s.id === selectedSlot)?.time}
                      </span>
                    </p>
                    <div className="space-y-3">
                      <div>
                        <Label>Full Name</Label>
                        <Input
                          value={bookingForm.name}
                          onChange={(e) => setBookingForm({ ...bookingForm, name: e.target.value })}
                          placeholder="Your full name"
                        />
                      </div>
                      <div>
                        <Label>Phone Number</Label>
                        <Input
                          value={bookingForm.phone}
                          onChange={(e) => setBookingForm({ ...bookingForm, phone: e.target.value })}
                          placeholder="071 234 5678"
                        />
                      </div>
                      <div>
                        <Label>Email</Label>
                        <Input
                          type="email"
                          value={bookingForm.email}
                          onChange={(e) => setBookingForm({ ...bookingForm, email: e.target.value })}
                          placeholder="you@email.com"
                        />
                      </div>
                    </div>
                    <Button
                      className="w-full"
                      disabled={!bookingForm.name || !bookingForm.phone || !bookingForm.email}
                      onClick={handleBookViewing}
                    >
                      Confirm Booking
                    </Button>
                    <Button variant="ghost" className="w-full" onClick={() => setBookingStep("view")}>
                      Back
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-3 animate-fade-in">
                    <p className="text-sm text-muted-foreground mb-4">Select an available time slot</p>
                    {property.viewingSlots.map((slot) => (
                      <button
                        key={slot.id}
                        disabled={!slot.available}
                        onClick={() => setSelectedSlot(slot.id)}
                        className={`w-full flex items-center justify-between p-3 rounded-lg border text-sm transition-colors ${
                          !slot.available
                            ? "opacity-40 cursor-not-allowed border-border"
                            : selectedSlot === slot.id
                            ? "border-primary bg-primary/5 text-foreground"
                            : "border-border hover:border-primary/50"
                        }`}
                      >
                        <span className="font-medium">{slot.date}</span>
                        <span className="text-muted-foreground">{slot.time}</span>
                      </button>
                    ))}
                    <Button
                      className="w-full mt-2"
                      disabled={!selectedSlot}
                      onClick={() => setBookingStep("book")}
                    >
                      Continue
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyListing;
