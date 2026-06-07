import { Calendar, MapPin, Users, Clock, Heart, Leaf, Book, Utensils, Search, Filter } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const eventCategories = {
  "community": { icon: Heart, color: "text-pink-600", bg: "bg-pink-100" },
  "environment": { icon: Leaf, color: "text-green-600", bg: "bg-green-100" },
  "education": { icon: Book, color: "text-blue-600", bg: "bg-blue-100" },
  "food": { icon: Utensils, color: "text-orange-600", bg: "bg-orange-100" }
};

const events = [
  {
    id: 1,
    title: "Community Food Bank Distribution",
    organization: "City Food Bank",
    date: "Tomorrow, Dec 15",
    time: "8:00 AM - 12:00 PM",
    location: "Downtown Community Center",
    spotsAvailable: 15,
    totalSpots: 20,
    category: "food" as keyof typeof eventCategories,
    description: "Help distribute food packages to families in need during our weekly distribution day.",
    requirements: ["Background check preferred", "Able to lift 25 lbs"],
    featured: true
  },
  {
    id: 2,
    title: "River Cleanup Initiative",
    organization: "Green Future",
    date: "This Saturday, Dec 16",
    time: "9:00 AM - 3:00 PM",
    location: "Riverside Park",
    spotsAvailable: 8,
    totalSpots: 25,
    category: "environment" as keyof typeof eventCategories,
    description: "Join us for a day of cleaning up our local waterways and protecting wildlife habitats.",
    requirements: ["Bring water and snacks", "Wear old clothes"],
    featured: false
  },
  {
    id: 3,
    title: "Reading Program for Kids",
    organization: "Learn Together",
    date: "Monday, Dec 18",
    time: "3:30 PM - 5:30 PM",
    location: "Jefferson Elementary School",
    spotsAvailable: 5,
    totalSpots: 10,
    category: "education" as keyof typeof eventCategories,
    description: "Read with elementary students and help them develop a love for books and learning.",
    requirements: ["Background check required", "Experience with children preferred"],
    featured: false
  },
  {
    id: 4,
    title: "Senior Center Holiday Party",
    organization: "Care Connect",
    date: "Wednesday, Dec 20",
    time: "2:00 PM - 6:00 PM",
    location: "Sunset Manor",
    spotsAvailable: 12,
    totalSpots: 15,
    category: "community" as keyof typeof eventCategories,
    description: "Help organize and participate in a holiday celebration for our senior community members.",
    requirements: ["Friendly and patient demeanor", "Holiday spirit required!"],
    featured: true
  },
  {
    id: 5,
    title: "Urban Garden Planting",
    organization: "Green Spaces Initiative",
    date: "Friday, Dec 22",
    time: "10:00 AM - 2:00 PM",
    location: "Community Garden Plot #7",
    spotsAvailable: 3,
    totalSpots: 12,
    category: "environment" as keyof typeof eventCategories,
    description: "Plant winter vegetables and maintain our community garden for local food security.",
    requirements: ["Gardening gloves provided", "Dress for outdoor work"],
    featured: false
  },
  {
    id: 6,
    title: "Homeless Shelter Meal Prep",
    organization: "Shelter Support Network",
    date: "Next Sunday, Dec 24",
    time: "11:00 AM - 4:00 PM",
    location: "Hope House Shelter",
    spotsAvailable: 7,
    totalSpots: 20,
    category: "food" as keyof typeof eventCategories,
    description: "Prepare and serve meals for individuals experiencing homelessness during the holidays.",
    requirements: ["Food handler's permit helpful", "Hairnet and apron provided"],
    featured: true
  }
];

export default function Events() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold">Volunteer Events</h1>
          <p className="text-muted-foreground">Discover meaningful opportunities in your community</p>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input 
            placeholder="Search events by title, organization, or location..." 
            className="pl-10"
          />
        </div>
        <Select>
          <SelectTrigger className="w-full sm:w-48">
            <Filter className="w-4 h-4 mr-2" />
            <SelectValue placeholder="Category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            <SelectItem value="food">Food & Hunger</SelectItem>
            <SelectItem value="environment">Environment</SelectItem>
            <SelectItem value="education">Education</SelectItem>
            <SelectItem value="community">Community</SelectItem>
          </SelectContent>
        </Select>
        <Select>
          <SelectTrigger className="w-full sm:w-32">
            <SelectValue placeholder="Date" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="today">Today</SelectItem>
            <SelectItem value="tomorrow">Tomorrow</SelectItem>
            <SelectItem value="week">This Week</SelectItem>
            <SelectItem value="month">This Month</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Featured Events */}
      <div>
        <h2 className="text-xl font-semibold mb-4">Featured Events</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.filter(event => event.featured).map((event) => {
            const categoryInfo = eventCategories[event.category];
            const CategoryIcon = categoryInfo.icon;
            
            return (
              <Card key={event.id} className="hover:shadow-lg transition-shadow border-2 border-primary/20">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className={`p-2 rounded-lg ${categoryInfo.bg}`}>
                      <CategoryIcon className={`w-5 h-5 ${categoryInfo.color}`} />
                    </div>
                    <Badge variant="secondary">Featured</Badge>
                  </div>
                  <CardTitle className="text-lg leading-tight">{event.title}</CardTitle>
                  <CardDescription className="text-primary font-medium">
                    {event.organization}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {event.description}
                  </p>
                  
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-muted-foreground" />
                      <span>{event.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-muted-foreground" />
                      <span>{event.time}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-muted-foreground" />
                      <span>{event.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-muted-foreground" />
                      <span>{event.spotsAvailable} of {event.totalSpots} spots available</span>
                    </div>
                  </div>

                  <div className="pt-2">
                    <Button className="w-full">
                      Register to Volunteer
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* All Events */}
      <div>
        <h2 className="text-xl font-semibold mb-4">All Events</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.filter(event => !event.featured).map((event) => {
            const categoryInfo = eventCategories[event.category];
            const CategoryIcon = categoryInfo.icon;
            
            return (
              <Card key={event.id} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className={`p-2 rounded-lg ${categoryInfo.bg}`}>
                      <CategoryIcon className={`w-5 h-5 ${categoryInfo.color}`} />
                    </div>
                    {event.spotsAvailable <= 3 && (
                      <Badge variant="destructive">Few spots left</Badge>
                    )}
                  </div>
                  <CardTitle className="text-lg leading-tight">{event.title}</CardTitle>
                  <CardDescription className="text-primary font-medium">
                    {event.organization}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {event.description}
                  </p>
                  
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-muted-foreground" />
                      <span>{event.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-muted-foreground" />
                      <span>{event.time}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-muted-foreground" />
                      <span>{event.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-muted-foreground" />
                      <span>{event.spotsAvailable} of {event.totalSpots} spots available</span>
                    </div>
                  </div>

                  <div className="pt-2">
                    <Button variant="outline" className="w-full">
                      Learn More & Register
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}