import { Building2, Users, MapPin, Star } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const organizations = [
  {
    id: 1,
    name: "Food Bank Network",
    description: "Providing meals to families in need across the community",
    volunteers: 245,
    location: "Downtown",
    rating: 4.8,
    activeEvents: 5
  },
  {
    id: 2,
    name: "Environmental Alliance",
    description: "Protecting local ecosystems through community action",
    volunteers: 189,
    location: "City Park",
    rating: 4.9,
    activeEvents: 3
  },
  {
    id: 3,
    name: "Youth Mentorship Program",
    description: "Empowering the next generation through guidance and support",
    volunteers: 156,
    location: "School District",
    rating: 4.7,
    activeEvents: 8
  },
  {
    id: 4,
    name: "Senior Care Services",
    description: "Providing companionship and assistance to elderly residents",
    volunteers: 123,
    location: "Various Locations",
    rating: 4.9,
    activeEvents: 4
  }
];

export default function Organizations() {
  return (
    <div className="p-6 space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Partner Organizations</h1>
        <p className="text-muted-foreground mt-2">
          Discover amazing organizations making a difference in our community
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {organizations.map((org) => (
          <Card key={org.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
                  <Building2 className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm font-medium">{org.rating}</span>
                </div>
              </div>
              <CardTitle className="text-xl">{org.name}</CardTitle>
              <CardDescription>{org.description}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-1 text-muted-foreground">
                  <Users className="w-4 h-4" />
                  {org.volunteers} volunteers
                </div>
                <div className="flex items-center gap-1 text-muted-foreground">
                  <MapPin className="w-4 h-4" />
                  {org.location}
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <Badge variant="secondary">
                  {org.activeEvents} active events
                </Badge>
                <Button size="sm">
                  View Details
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}