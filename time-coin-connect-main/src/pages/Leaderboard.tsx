import { Trophy, Crown, Medal, Award } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const topVolunteers = [
  { rank: 1, name: "Sarah Johnson", hours: 247, coins: 2470, avatar: "SJ", streak: 12 },
  { rank: 2, name: "Michael Chen", hours: 198, coins: 1980, avatar: "MC", streak: 8 },
  { rank: 3, name: "Emily Rodriguez", hours: 165, coins: 1650, avatar: "ER", streak: 15 },
  { rank: 4, name: "David Kim", hours: 142, coins: 1420, avatar: "DK", streak: 6 },
  { rank: 5, name: "Lisa Thompson", hours: 128, coins: 1280, avatar: "LT", streak: 9 },
  { rank: 6, name: "James Wilson", hours: 115, coins: 1150, avatar: "JW", streak: 4 },
  { rank: 7, name: "Anna Martinez", hours: 102, coins: 1020, avatar: "AM", streak: 7 },
  { rank: 8, name: "Robert Brown", hours: 89, coins: 890, avatar: "RB", streak: 3 }
];

const getRankIcon = (rank: number) => {
  switch (rank) {
    case 1: return <Crown className="w-5 h-5 text-yellow-500" />;
    case 2: return <Medal className="w-5 h-5 text-gray-400" />;
    case 3: return <Award className="w-5 h-5 text-amber-600" />;
    default: return <span className="w-5 h-5 flex items-center justify-center text-sm font-bold text-muted-foreground">#{rank}</span>;
  }
};

export default function Leaderboard() {
  return (
    <div className="p-6 space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-bold">Community Leaderboard</h1>
        <p className="text-muted-foreground">
          Celebrating our most dedicated volunteers this month
        </p>
      </div>

      <div className="grid gap-6">
        {/* Top 3 */}
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          {topVolunteers.slice(0, 3).map((volunteer) => (
            <Card key={volunteer.rank} className={`text-center ${volunteer.rank === 1 ? 'ring-2 ring-yellow-500' : ''}`}>
              <CardHeader className="pb-4">
                <div className="flex justify-center mb-2">
                  {getRankIcon(volunteer.rank)}
                </div>
                <Avatar className="w-16 h-16 mx-auto mb-2">
                  <AvatarFallback className="text-lg font-bold bg-gradient-to-br from-primary to-accent text-white">
                    {volunteer.avatar}
                  </AvatarFallback>
                </Avatar>
                <CardTitle className="text-lg">{volunteer.name}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="text-2xl font-bold text-primary">{volunteer.hours} hrs</div>
                <Badge variant="secondary">{volunteer.coins} TimeCoins</Badge>
                <div className="text-sm text-muted-foreground">
                  🔥 {volunteer.streak} day streak
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Rest of leaderboard */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Trophy className="w-5 h-5" />
              Top Volunteers Rankings
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topVolunteers.slice(3).map((volunteer) => (
                <div key={volunteer.rank} className="flex items-center gap-4 p-3 rounded-lg hover:bg-muted/50 transition-colors">
                  <div className="w-8 h-8 flex items-center justify-center">
                    {getRankIcon(volunteer.rank)}
                  </div>
                  <Avatar className="w-10 h-10">
                    <AvatarFallback className="bg-gradient-to-br from-primary to-accent text-white">
                      {volunteer.avatar}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="font-medium">{volunteer.name}</div>
                    <div className="text-sm text-muted-foreground">
                      🔥 {volunteer.streak} day streak
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-primary">{volunteer.hours} hrs</div>
                    <div className="text-sm text-muted-foreground">{volunteer.coins} coins</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}