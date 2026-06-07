import { useEffect, useState } from "react";
import { Clock, Trophy, Calendar, TrendingUp, Award, MapPin } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ProgressRing } from "@/components/ui/progress-ring";
import { BadgeIcon } from "@/components/ui/badge-icon";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";

const recentActivity = [
  { date: "Today", event: "Food Bank Volunteer", hours: 4, status: "verified" },
  { date: "Yesterday", event: "Park Cleanup", hours: 3, status: "pending" },
  { date: "3 days ago", event: "Reading Program", hours: 2, status: "verified" }
];

const upcomingEvents = [
  { 
    title: "Community Garden", 
    date: "Tomorrow", 
    time: "9:00 AM", 
    organization: "Green Future",
    location: "Central Park"
  },
  { 
    title: "Senior Center Visit", 
    date: "This Weekend", 
    time: "2:00 PM", 
    organization: "Care Connect",
    location: "Sunset Manor"
  }
];

const achievements = [
  { icon: Award, title: "First Timer", description: "Logged your first volunteer hours", variant: "bronze" as const },
  { icon: Clock, title: "Time Keeper", description: "Logged 25+ volunteer hours", variant: "silver" as const },
  { icon: Trophy, title: "Community Champion", description: "Helped 5+ organizations", variant: "gold" as const }
];

export default function Dashboard() {
  const [userName, setUserName] = useState<string>("User");
  const [userRole, setUserRole] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUserData();
  }, []);

  const fetchUserData = async () => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return;

      // Fetch profile
      const { data: profile } = await supabase
        .from("profiles")
        .select("first_name, last_name")
        .eq("id", session.user.id)
        .single();

      if (profile) {
        setUserName(profile.first_name || "User");
      }

      // Fetch user role
      const { data: roleData } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", session.user.id)
        .single();

      if (roleData) {
        setUserRole(roleData.role);
      }

      setLoading(false);
    } catch (error) {
      console.error("Error fetching user data:", error);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center space-y-4">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-muted-foreground">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  // Redirect admins to admin panel
  if (userRole === "admin") {
    return (
      <div className="space-y-8">
        <div className="text-center space-y-4 py-12">
          <h1 className="text-3xl font-bold">Welcome back, {userName}!</h1>
          <p className="text-muted-foreground">As an administrator, you can manage the platform</p>
          <Button asChild size="lg" className="mt-4">
            <Link to="/admin">Go to Admin Panel</Link>
          </Button>
        </div>
      </div>
    );
  }

  // Organization dashboard
  if (userRole === "organization") {
    return (
      <div className="space-y-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold">Welcome back, {userName}!</h1>
            <p className="text-muted-foreground">Manage your organization's events and volunteers</p>
          </div>
          <Button asChild>
            <Link to="/events">
              <Calendar className="w-4 h-4 mr-2" />
              Manage Events
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Events</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">0</div>
              <p className="text-xs text-muted-foreground">Events this month</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Volunteers</CardTitle>
              <Trophy className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">0</div>
              <p className="text-xs text-muted-foreground">Signed up volunteers</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Hours Logged</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">0</div>
              <p className="text-xs text-muted-foreground">This month</p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Getting Started</CardTitle>
            <p className="text-sm text-muted-foreground">Set up your organization profile and create events</p>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div>
                <p className="font-medium">Create Your First Event</p>
                <p className="text-sm text-muted-foreground">Start recruiting volunteers</p>
              </div>
              <Button asChild>
                <Link to="/events">Create Event</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Volunteer dashboard (default)
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold">Welcome back, {userName}!</h1>
          <p className="text-muted-foreground">Here's your volunteer impact summary</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" asChild>
            <Link to="/events">
              <Calendar className="w-4 h-4 mr-2" />
              Browse Events
            </Link>
          </Button>
          <Button asChild>
            <Link to="/log-hours">
              <Clock className="w-4 h-4 mr-2" />
              Log Hours
            </Link>
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Hours</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">127</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-success">+12</span> from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">TimeCoins</CardTitle>
            <Trophy className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,270</div>
            <p className="text-xs text-muted-foreground">
              10 coins per hour
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Organizations</CardTitle>
            <MapPin className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8</div>
            <p className="text-xs text-muted-foreground">
              Helped this year
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Rank</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">#47</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-success">↑ 5</span> from last week
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Monthly Goal */}
        <Card>
          <CardHeader>
            <CardTitle>Monthly Goal</CardTitle>
            <p className="text-sm text-muted-foreground">Target: 20 hours</p>
          </CardHeader>
          <CardContent className="flex flex-col items-center space-y-4">
            <ProgressRing progress={75}>
              <div className="text-center">
                <div className="text-2xl font-bold">15</div>
                <div className="text-xs text-muted-foreground">of 20 hours</div>
              </div>
            </ProgressRing>
            <p className="text-sm text-center text-muted-foreground">
              You're 75% of the way to your monthly goal! 🎉
            </p>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentActivity.map((activity, index) => (
              <div key={index} className="flex justify-between items-center">
                <div>
                  <p className="font-medium">{activity.event}</p>
                  <p className="text-sm text-muted-foreground">{activity.date}</p>
                </div>
                <div className="text-right">
                  <p className="font-medium">{activity.hours}h</p>
                  <Badge 
                    variant={activity.status === "verified" ? "default" : "secondary"}
                    className="text-xs"
                  >
                    {activity.status}
                  </Badge>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Upcoming Events */}
        <Card>
          <CardHeader>
            <CardTitle>Upcoming Events</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {upcomingEvents.map((event, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-medium">{event.title}</p>
                    <p className="text-sm text-muted-foreground">{event.organization}</p>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    {event.date}
                  </Badge>
                </div>
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>{event.time}</span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    {event.location}
                  </span>
                </div>
              </div>
            ))}
            <Button variant="outline" className="w-full mt-4" asChild>
              <Link to="/events">View All Events</Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Achievements */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Achievements</CardTitle>
          <p className="text-sm text-muted-foreground">Your volunteer milestones</p>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-6">
            {achievements.map((achievement, index) => (
              <div key={index} className="flex items-center gap-4 p-4 rounded-lg bg-muted/30">
                <BadgeIcon 
                  icon={achievement.icon} 
                  variant={achievement.variant}
                  size="lg"
                />
                <div>
                  <p className="font-medium">{achievement.title}</p>
                  <p className="text-sm text-muted-foreground">{achievement.description}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}