import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Edit, MapPin, Flame, TrendingUp, Activity } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { userStats } from "@/data/mockData";

const Profile = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="container py-8 space-y-8">
        <Card className="overflow-hidden border-none shadow-xl">
          <div className="h-32 bg-gradient-to-r from-primary to-primary-dark" />
          <div className="px-8 pb-8">
            <div className="flex flex-col md:flex-row gap-6 items-start md:items-end -mt-16">
              <div className="relative">
                <Avatar className="h-32 w-32 border-4 border-background shadow-xl">
                  <AvatarImage src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=400&fit=crop" />
                  <AvatarFallback>JR</AvatarFallback>
                </Avatar>
                <Button 
                  size="icon" 
                  className="absolute bottom-0 right-0 rounded-full h-10 w-10"
                >
                  <Edit className="h-4 w-4" />
                </Button>
              </div>

              <div className="flex-1 space-y-3">
                <div>
                  <h1 className="text-3xl font-bold">{userStats.name}</h1>
                  <div className="flex items-center gap-2 text-muted-foreground mt-1">
                    <MapPin className="h-4 w-4" />
                    {userStats.location}
                  </div>
                </div>

                <div className="flex flex-wrap gap-4">
                  <div className="space-y-1">
                    <p className="text-2xl font-bold">{userStats.weight} <span className="text-sm text-muted-foreground">kg</span></p>
                    <p className="text-xs text-muted-foreground">Weight</p>
                  </div>
                  <div className="h-12 w-px bg-border" />
                  <div className="space-y-1">
                    <p className="text-2xl font-bold">{userStats.height} <span className="text-sm text-muted-foreground">cm</span></p>
                    <p className="text-xs text-muted-foreground">Height</p>
                  </div>
                  <div className="h-12 w-px bg-border" />
                  <div className="space-y-1">
                    <p className="text-2xl font-bold">{userStats.fatMass} <span className="text-sm text-muted-foreground">%</span></p>
                    <p className="text-xs text-muted-foreground">Fat mass</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Card>

        <Tabs defaultValue="statistics" className="w-full">
          <TabsList className="grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="activities">Activities</TabsTrigger>
            <TabsTrigger value="statistics">Statistics</TabsTrigger>
          </TabsList>

          <TabsContent value="statistics" className="space-y-6 mt-6">
            {/* Weekly Calories */}
            <Card className="p-6 border-none shadow-lg">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-full bg-wellness-orange/10 flex items-center justify-center">
                    <Flame className="h-6 w-6 text-wellness-orange" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{userStats.weeklyCalories.toLocaleString()}</p>
                    <p className="text-sm text-muted-foreground">Kcal this week</p>
                  </div>
                </div>
                <Button variant="ghost" size="icon">
                  <TrendingUp className="h-5 w-5 text-wellness-green" />
                </Button>
              </div>

              <div className="flex items-end justify-between gap-2 h-40">
                {userStats.dailyCalories.map((day) => (
                  <div key={day.day} className="flex-1 flex flex-col items-center gap-2">
                    <div className="w-full bg-primary rounded-t-lg transition-all hover:bg-primary-dark" 
                         style={{ height: `${(day.value / 2500) * 100}%` }}>
                      <div className="h-2 w-2 bg-white rounded-full mx-auto mt-2" />
                    </div>
                    <p className="text-xs text-muted-foreground">{day.day}</p>
                  </div>
                ))}
              </div>
            </Card>

            {/* Activities */}
            <div className="grid gap-4 md:grid-cols-3">
              {userStats.activities.map((activity) => (
                <Card key={activity.name} className="p-6 border-none shadow-lg">
                  <div className="space-y-3">
                    <div className="text-4xl">{activity.icon}</div>
                    <div>
                      <p className="text-2xl font-bold">{activity.calories}</p>
                      <p className="text-sm text-muted-foreground">kcal</p>
                    </div>
                    <p className="font-semibold">{activity.name}</p>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="activities" className="mt-6">
            <Card className="p-8 border-none shadow-lg text-center">
              <Activity className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">No Recent Activities</h3>
              <p className="text-muted-foreground mb-6">Start a workout to see your activity history</p>
              <Button>Browse Classes</Button>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default Profile;
