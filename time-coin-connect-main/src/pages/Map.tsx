import { MapPin, Calendar, Users, Navigation } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const nearbyEvents = [
  {
    id: 1,
    title: "Community Garden Cleanup",
    organization: "Green Valley Initiative",
    location: "Central Park, 123 Park Ave",
    distance: "0.5 miles",
    date: "Tomorrow",
    volunteers: 15,
    maxVolunteers: 20
  },
  {
    id: 2,
    title: "Food Distribution Drive",
    organization: "Food Bank Network",
    location: "Community Center, 456 Main St",
    distance: "1.2 miles",
    date: "This Weekend",
    volunteers: 28,
    maxVolunteers: 30
  },
  {
    id: 3,
    title: "Senior Reading Program",
    organization: "Elder Care Alliance",
    location: "Sunset Manor, 789 Oak St",
    distance: "2.1 miles",
    date: "Next Week",
    volunteers: 8,
    maxVolunteers: 12
  },
  {
    id: 4,
    title: "Beach Cleanup Initiative",
    organization: "Ocean Guardians",
    location: "Marina Beach, Coastal Rd",
    distance: "3.4 miles",
    date: "This Month",
    volunteers: 45,
    maxVolunteers: 50
  }
];

export default function Map() {
  return (
    <div className="p-6 space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Volunteer Opportunities Near You</h1>
        <p className="text-muted-foreground mt-2">
          Discover volunteer events and organizations in your area
        </p>
      </div>

      {/* Map Placeholder */}
      <Card className="h-64">
        <CardContent className="h-full flex items-center justify-center bg-muted/20">
          <div className="text-center space-y-2">
            <MapPin className="w-12 h-12 mx-auto text-muted-foreground" />
            <p className="text-muted-foreground">Interactive map will be displayed here</p>
            <p className="text-sm text-muted-foreground">Showing volunteer opportunities near your location</p>
          </div>
        </CardContent>
      </Card>

      {/* Nearby Events */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Nearby Events</h2>
          <Button variant="outline" size="sm">
            <Navigation className="w-4 h-4 mr-2" />
            Use My Location
          </Button>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {nearbyEvents.map((event) => (
            <Card key={event.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-lg">{event.title}</CardTitle>
                    <CardDescription>{event.organization}</CardDescription>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    {event.distance}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="w-4 h-4" />
                  {event.location}
                </div>

                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Calendar className="w-4 h-4" />
                    {event.date}
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Users className="w-4 h-4" />
                    {event.volunteers}/{event.maxVolunteers} volunteers
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="w-full bg-muted rounded-full h-2 mr-4">
                    <div 
                      className="bg-primary h-2 rounded-full" 
                      style={{ width: `${(event.volunteers / event.maxVolunteers) * 100}%` }}
                    />
                  </div>
                  <Button size="sm">
                    Register
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}