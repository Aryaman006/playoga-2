import { useState } from "react";
import { Link } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Clock, Flame, Star, Play } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { trainingPrograms, mockVideos } from "@/data/mockData";

const Classes = () => {
  const [selectedLevel, setSelectedLevel] = useState("all");

  const filteredVideos = selectedLevel === "all" 
    ? mockVideos 
    : mockVideos.filter(v => v.difficulty.toLowerCase() === selectedLevel);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="container py-8 space-y-8">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold">Popular Classes</h1>
          <p className="text-muted-foreground">
            Discover yoga training programs tailored to your goals
          </p>
        </div>

        <Tabs value={selectedLevel} onValueChange={setSelectedLevel} className="w-full">
          <TabsList className="grid w-full max-w-md grid-cols-4 mb-8">
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="beginner">Beginners</TabsTrigger>
            <TabsTrigger value="intermediate">Intermediate</TabsTrigger>
            <TabsTrigger value="advanced">Advanced</TabsTrigger>
          </TabsList>
        </Tabs>

        {/* Training Programs */}
        <section className="space-y-6">
          <h2 className="text-2xl font-bold">Training Programs</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {trainingPrograms.map((program) => (
              <Link key={program.id} to={`/program/${program.id}`}>
                <Card className="group overflow-hidden border-none shadow-lg hover:shadow-xl transition-all duration-300">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={program.thumbnail}
                      alt={program.name}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-t ${program.color} opacity-60`} />
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-6">
                      <h3 className="text-3xl font-bold mb-2">{program.name}</h3>
                      <p className="text-lg">{program.duration}</p>
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </section>

        {/* All Classes */}
        <section className="space-y-6">
          <h2 className="text-2xl font-bold">
            {selectedLevel === "all" ? "All Classes" : `${selectedLevel.charAt(0).toUpperCase() + selectedLevel.slice(1)} Classes`}
          </h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredVideos.map((video) => (
              <Link key={video.id} to={`/video/${video.id}`}>
                <Card className="group overflow-hidden border-none shadow-md hover:shadow-xl transition-all duration-300">
                  <div className="relative aspect-video overflow-hidden">
                    <img
                      src={video.thumbnail}
                      alt={video.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    
                    <Badge className="absolute top-3 right-3 bg-black/50 text-white border-none backdrop-blur">
                      {video.difficulty}
                    </Badge>

                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="h-16 w-16 rounded-full bg-white/90 flex items-center justify-center">
                        <Play className="h-8 w-8 text-primary fill-primary" />
                      </div>
                    </div>
                  </div>

                  <div className="p-4 space-y-3">
                    <div className="space-y-1">
                      <h3 className="font-semibold text-lg line-clamp-1 group-hover:text-primary transition-colors">
                        {video.title}
                      </h3>
                      <p className="text-sm text-muted-foreground">{video.instructor}</p>
                    </div>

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

                    <Badge variant="secondary" className="text-xs">
                      {video.focus}
                    </Badge>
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

export default Classes;
