import { useState } from "react";
import { Calendar, Clock, MapPin, Users, Plus, Camera } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";

const organizations = [
  "City Food Bank",
  "Green Future",
  "Learn Together", 
  "Care Connect",
  "Shelter Support Network",
  "Green Spaces Initiative"
];

const recentEntries = [
  {
    id: 1,
    organization: "City Food Bank",
    activity: "Food distribution assistance",
    date: "2024-12-10",
    hours: 4,
    status: "verified"
  },
  {
    id: 2,
    organization: "Green Future", 
    activity: "River cleanup - removed debris and litter",
    date: "2024-12-08",
    hours: 3,
    status: "pending"
  },
  {
    id: 3,
    organization: "Learn Together",
    activity: "Reading program with 3rd graders", 
    date: "2024-12-05",
    hours: 2,
    status: "verified"
  }
];

export default function LogHours() {
  const [formData, setFormData] = useState({
    organization: "",
    activity: "",
    description: "",
    date: "",
    startTime: "",
    endTime: "",
    location: "",
    supervisor: "",
    supervisorEmail: ""
  });

  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Calculate hours
    const start = new Date(`${formData.date} ${formData.startTime}`);
    const end = new Date(`${formData.date} ${formData.endTime}`);
    const hours = (end.getTime() - start.getTime()) / (1000 * 60 * 60);
    
    if (hours <= 0) {
      toast({
        title: "Invalid Time Range",
        description: "End time must be after start time.",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Hours Logged Successfully!",
      description: `${hours.toFixed(1)} hours submitted for verification at ${formData.organization}.`,
    });

    // Reset form
    setFormData({
      organization: "",
      activity: "",
      description: "",
      date: "",
      startTime: "",
      endTime: "",
      location: "",
      supervisor: "",
      supervisorEmail: ""
    });
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Log Volunteer Hours</h1>
        <p className="text-muted-foreground">Record your volunteer activities for verification and rewards</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Log Hours Form */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="w-5 h-5" />
                New Activity Entry
              </CardTitle>
              <CardDescription>
                Fill out the details of your volunteer activity. All entries require verification from the organization.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Organization & Activity */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="organization">Organization *</Label>
                    <Select 
                      value={formData.organization} 
                      onValueChange={(value) => handleInputChange("organization", value)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select organization" />
                      </SelectTrigger>
                      <SelectContent>
                        {organizations.map((org) => (
                          <SelectItem key={org} value={org}>{org}</SelectItem>
                        ))}
                        <SelectItem value="other">Other (please specify below)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="activity">Activity Type *</Label>
                    <Input
                      id="activity"
                      placeholder="e.g., Food distribution, Park cleanup"
                      value={formData.activity}
                      onChange={(e) => handleInputChange("activity", e.target.value)}
                      required
                    />
                  </div>
                </div>

                {/* Description */}
                <div className="space-y-2">
                  <Label htmlFor="description">Activity Description *</Label>
                  <Textarea
                    id="description"
                    placeholder="Describe what you did during your volunteer session..."
                    value={formData.description}
                    onChange={(e) => handleInputChange("description", e.target.value)}
                    rows={3}
                    required
                  />
                </div>

                {/* Date & Time */}
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="date">Date *</Label>
                    <Input
                      id="date"
                      type="date"
                      value={formData.date}
                      onChange={(e) => handleInputChange("date", e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="startTime">Start Time *</Label>
                    <Input
                      id="startTime"
                      type="time"
                      value={formData.startTime}
                      onChange={(e) => handleInputChange("startTime", e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="endTime">End Time *</Label>
                    <Input
                      id="endTime"
                      type="time"
                      value={formData.endTime}
                      onChange={(e) => handleInputChange("endTime", e.target.value)}
                      required
                    />
                  </div>
                </div>

                {/* Location */}
                <div className="space-y-2">
                  <Label htmlFor="location">Location</Label>
                  <Input
                    id="location"
                    placeholder="Where did the volunteer activity take place?"
                    value={formData.location}
                    onChange={(e) => handleInputChange("location", e.target.value)}
                  />
                </div>

                {/* Supervisor Info */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="supervisor">Supervisor/Contact Name</Label>
                    <Input
                      id="supervisor"
                      placeholder="Name of person who can verify"
                      value={formData.supervisor}
                      onChange={(e) => handleInputChange("supervisor", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="supervisorEmail">Supervisor Email</Label>
                    <Input
                      id="supervisorEmail"
                      type="email"
                      placeholder="supervisor@organization.org"
                      value={formData.supervisorEmail}
                      onChange={(e) => handleInputChange("supervisorEmail", e.target.value)}
                    />
                  </div>
                </div>

                {/* Photo Upload */}
                <div className="space-y-2">
                  <Label>Photo Evidence (Optional)</Label>
                  <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 text-center">
                    <Camera className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground mb-2">
                      Upload photos from your volunteer activity
                    </p>
                    <Button variant="outline" type="button">
                      <Plus className="w-4 h-4 mr-2" />
                      Add Photos
                    </Button>
                  </div>
                </div>

                {/* Submit */}
                <Button type="submit" className="w-full" size="lg">
                  Submit for Verification
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Recent Entries */}
        <div>
          <Card>
            <CardHeader>
              <CardTitle>Recent Entries</CardTitle>
              <CardDescription>
                Your recently logged volunteer hours
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {recentEntries.map((entry) => (
                <div key={entry.id} className="p-4 border rounded-lg space-y-2">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-medium">{entry.organization}</p>
                      <p className="text-sm text-muted-foreground">{entry.activity}</p>
                    </div>
                    <Badge variant={entry.status === "verified" ? "default" : "secondary"}>
                      {entry.status}
                    </Badge>
                  </div>
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>{entry.date}</span>
                    <span>{entry.hours}h</span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Quick Stats */}
          <Card className="mt-6">
            <CardHeader>
              <CardTitle>This Month</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Hours Logged</span>
                <span className="font-medium">15 hours</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Pending Verification</span>
                <span className="font-medium">3 hours</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Organizations</span>
                <span className="font-medium">3</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}