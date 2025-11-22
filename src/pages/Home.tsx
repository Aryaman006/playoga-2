import { Link } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Clock, Flame, Play, ArrowRight, Star } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { continueWatching, yogaCategories, mockVideos } from "@/data/mockData";

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-secondary">
      <Navbar />

      <main className="container py-8 space-y-12">
        {/* Hero Section */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-gold via-accent to-bronze p-8 md:p-12 text-foreground">
          <div className="relative z-10 max-w-2xl space-y-4">
            <Badge className="bg-background/80 text-foreground border-none backdrop-blur">
              Welcome back!
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight text-bronze">
              Find Your Inner Peace Through Yoga
            </h1>
            <p className="text-lg text-bronze/90">
              Explore thousands of yoga classes designed for every level. Start your wellness journey today.
            </p>
            <Button size="lg" className="bg-bronze text-background hover:bg-bronze/90">
              Start Practicing
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
          <div className="absolute -right-20 -bottom-20 h-80 w-80 rounded-full bg-gold-light/30 blur-3xl" />
          <div className="absolute -right-40 -top-20 h-80 w-80 rounded-full bg-accent/20 blur-3xl" />
        </section>

        {/* Continue Watching */}
        {continueWatching.length > 0 && (
          <section className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">Continue Watching</h2>
              <Link to="/my-videos">
                <Button variant="ghost" className="text-primary">
                  View all
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {continueWatching.map((video) => (
                <Link key={video.id} to={`/video/${video.id}`}>
                  <Card className="group overflow-hidden border-none shadow-lg hover:shadow-xl transition-all duration-300">
                    <div className="relative aspect-video overflow-hidden">
                      <img
                        src={video.thumbnail}
                        alt={video.title}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <div className="absolute bottom-0 left-0 right-0 p-4 space-y-2">
                        <div className="flex gap-2">
                          {video.tags.map((tag) => (
                            <Badge key={tag} variant="secondary" className="bg-black/50 text-white border-none backdrop-blur">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                        <h3 className="font-semibold text-white text-lg">{video.title}</h3>
                      </div>
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <div className="h-16 w-16 rounded-full bg-white/90 flex items-center justify-center">
                          <Play className="h-8 w-8 text-primary fill-primary" />
                        </div>
                      </div>
                    </div>
                    <div className="p-4 bg-card">
                      <div className="w-full bg-secondary rounded-full h-1.5 mb-2">
                        <div
                          className="bg-primary h-1.5 rounded-full transition-all"
                          style={{ width: `${video.progress}%` }}
                        />
                      </div>
                      <p className="text-sm text-muted-foreground">{video.progress}% complete</p>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Yoga Categories */}
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold">Choose a Yoga Category</h2>
            <Link to="/classes">
              <Button variant="ghost" className="text-primary">
                View All
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {yogaCategories.map((category) => (
              <Link key={category.id} to={`/classes?category=${category.id}`}>
                <Card className="group cursor-pointer overflow-hidden border-none shadow-md hover:shadow-xl transition-all duration-300 h-full">
                  <div className={`p-6 bg-gradient-to-br ${category.color} text-white space-y-3`}>
                    <div className="text-4xl">{category.icon}</div>
                    <div>
                      <h3 className="font-semibold text-lg">{category.name}</h3>
                      <p className="text-sm text-white/80">{category.workoutCount} Workouts</p>
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </section>

        {/* Popular Videos */}
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold">Popular Videos</h2>
            <Link to="/classes">
              <Button variant="ghost" className="text-primary">
                See all
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="space-y-4">
            {mockVideos.slice(0, 4).map((video) => (
              <Link key={video.id} to={`/video/${video.id}`}>
                <Card className="group overflow-hidden border-none shadow-md hover:shadow-lg transition-all duration-300">
                  <div className="flex gap-4 p-4">
                    <div className="relative w-32 h-24 rounded-lg overflow-hidden flex-shrink-0">
                      <img
                        src={video.thumbnail}
                        alt={video.title}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/30">
                        <Play className="h-8 w-8 text-white fill-white" />
                      </div>
                    </div>

                    <div className="flex-1 space-y-2">
                      <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">
                        {video.title}
                      </h3>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Flame className="h-4 w-4 text-wellness-orange" />
                          {video.calories} kcal
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          {video.duration} min
                        </div>
                        <div className="flex items-center gap-1">
                          <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                          {video.rating}
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {video.difficulty} - {video.focus}
                      </p>
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

export default Home;
