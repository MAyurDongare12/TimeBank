import { Trophy, Gift, Star, ShoppingBag, Award, Coins, ExternalLink, Clock } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { BadgeIcon } from "@/components/ui/badge-icon";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const rewardCategories = {
  certificates: {
    icon: Award,
    name: "Certificates",
    description: "Official recognition documents"
  },
  giftCards: {
    icon: Gift,
    name: "Gift Cards", 
    description: "Popular retailers and services"
  },
  localDeals: {
    icon: ShoppingBag,
    name: "Local Deals",
    description: "Discounts from community businesses"
  },
  experiences: {
    icon: Star,
    name: "Experiences",
    description: "Special events and activities"
  }
};

const rewards = [
  {
    id: 1,
    title: "Volunteer Service Certificate",
    description: "Official certificate recognizing your volunteer contributions",
    cost: 250,
    category: "certificates",
    availability: "unlimited",
    popular: false
  },
  {
    id: 2, 
    title: "$10 Coffee Shop Gift Card",
    description: "Enjoy a coffee at Downtown Brew or Cozy Café",
    cost: 100,
    category: "giftCards",
    availability: "12 remaining",
    popular: true
  },
  {
    id: 3,
    title: "$25 Local Restaurant Voucher", 
    description: "Dining credit at participating community restaurants",
    cost: 250,
    category: "localDeals",
    availability: "8 remaining",
    popular: true
  },
  {
    id: 4,
    title: "Community Garden Tour",
    description: "Private guided tour of the city's community garden network",
    cost: 150,
    category: "experiences",
    availability: "Next tour: Jan 15",
    popular: false
  },
  {
    id: 5,
    title: "$50 Amazon Gift Card",
    description: "Popular online retailer credit",
    cost: 500,
    category: "giftCards", 
    availability: "5 remaining",
    popular: true
  },
  {
    id: 6,
    title: "Book Store Discount (20% off)",
    description: "20% discount at Pages & Stories bookstore",
    cost: 75,
    category: "localDeals",
    availability: "15 remaining",
    popular: false
  }
];

const achievements = [
  {
    title: "First Timer",
    description: "Logged your first volunteer hours",
    earned: true,
    icon: Clock,
    variant: "bronze" as const,
    earnedDate: "Dec 5, 2024"
  },
  {
    title: "Team Player", 
    description: "Volunteered with 3+ different organizations",
    earned: true,
    icon: Trophy,
    variant: "silver" as const,
    earnedDate: "Dec 10, 2024"
  },
  {
    title: "Time Keeper",
    description: "Logged 25+ volunteer hours",
    earned: false,
    icon: Clock,
    variant: "gold" as const,
    progress: 15,
    target: 25
  },
  {
    title: "Community Champion",
    description: "Helped 5+ organizations",
    earned: false,
    icon: Award,
    variant: "gold" as const,
    progress: 3,
    target: 5
  }
];

const recentRedemptions = [
  {
    item: "$10 Coffee Shop Gift Card",
    cost: 100,
    date: "Dec 8, 2024",
    status: "delivered"
  },
  {
    item: "Volunteer Service Certificate", 
    cost: 250,
    date: "Nov 28, 2024",
    status: "delivered"
  }
];

export default function Rewards() {
  const currentBalance = 1270;
  
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold">Rewards & Recognition</h1>
          <p className="text-muted-foreground">Redeem your TimeCoins and celebrate your achievements</p>
        </div>
      </div>

      {/* Balance Card */}
      <Card className="bg-gradient-to-br from-primary to-accent text-white">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white/80 mb-2">Your TimeCoins Balance</p>
              <div className="flex items-center gap-2">
                <Coins className="w-8 h-8" />
                <span className="text-4xl font-bold">{currentBalance.toLocaleString()}</span>
              </div>
              <p className="text-white/80 text-sm mt-2">Earned from 127 volunteer hours</p>
            </div>
            <div className="text-right">
              <p className="text-white/80 text-sm">Rate</p>
              <p className="text-xl font-semibold">10 coins/hour</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="rewards" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="rewards">Rewards Store</TabsTrigger>
          <TabsTrigger value="achievements">Achievements</TabsTrigger>
          <TabsTrigger value="history">Redemption History</TabsTrigger>
        </TabsList>

        {/* Rewards Store */}
        <TabsContent value="rewards" className="space-y-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {Object.entries(rewardCategories).map(([key, category]) => {
              const CategoryIcon = category.icon;
              return (
                <Card key={key} className="text-center cursor-pointer hover:shadow-md transition-shadow">
                  <CardContent className="p-4">
                    <CategoryIcon className="w-8 h-8 mx-auto mb-2 text-primary" />
                    <h3 className="font-medium">{category.name}</h3>
                    <p className="text-sm text-muted-foreground">{category.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {rewards.map((reward) => {
              const canAfford = currentBalance >= reward.cost;
              
              return (
                <Card key={reward.id} className="relative">
                  {reward.popular && (
                    <Badge className="absolute top-4 right-4 bg-secondary text-secondary-foreground">
                      Popular
                    </Badge>
                  )}
                  <CardHeader>
                    <CardTitle className="text-lg">{reward.title}</CardTitle>
                    <CardDescription>{reward.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Coins className="w-4 h-4 text-primary" />
                        <span className="font-semibold">{reward.cost} coins</span>
                      </div>
                      <span className="text-sm text-muted-foreground">{reward.availability}</span>
                    </div>
                    
                    <Button 
                      className="w-full" 
                      disabled={!canAfford}
                      variant={canAfford ? "default" : "secondary"}
                    >
                      {canAfford ? "Redeem Now" : "Insufficient Coins"}
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>

        {/* Achievements */}
        <TabsContent value="achievements" className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            {achievements.map((achievement, index) => (
              <Card key={index} className={achievement.earned ? "border-primary/50" : ""}>
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <BadgeIcon
                      icon={achievement.icon}
                      variant={achievement.earned ? achievement.variant : "default"}
                      size="lg"
                    />
                    <div className="flex-1 space-y-2">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="font-semibold">{achievement.title}</h3>
                          <p className="text-sm text-muted-foreground">{achievement.description}</p>
                        </div>
                        {achievement.earned && (
                          <Badge variant="secondary">Earned</Badge>
                        )}
                      </div>
                      
                      {achievement.earned ? (
                        <p className="text-xs text-muted-foreground">
                          Earned on {achievement.earnedDate}
                        </p>
                      ) : (
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span>Progress</span>
                            <span>{achievement.progress}/{achievement.target}</span>
                          </div>
                          <Progress 
                            value={(achievement.progress! / achievement.target!) * 100} 
                            className="h-2"
                          />
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Redemption History */}
        <TabsContent value="history" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Recent Redemptions</CardTitle>
              <CardDescription>Your reward redemption history</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentRedemptions.map((redemption, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <p className="font-medium">{redemption.item}</p>
                      <p className="text-sm text-muted-foreground">{redemption.date}</p>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-2 mb-1">
                        <Coins className="w-4 h-4 text-primary" />
                        <span className="font-medium">{redemption.cost} coins</span>
                      </div>
                      <Badge variant={redemption.status === "delivered" ? "default" : "secondary"}>
                        {redemption.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Total Impact</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-primary">2,350</div>
                  <div className="text-sm text-muted-foreground">Total Coins Earned</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-primary">1,080</div>
                  <div className="text-sm text-muted-foreground">Total Coins Redeemed</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}