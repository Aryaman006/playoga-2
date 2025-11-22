import { useParams, Link } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Clock, Flame, Star, Play, ArrowLeft, Heart, Share2 } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { mockVideos } from "@/data/mockData";

const VideoDetail = () => {
  const { id } = useParams();
  const video = mockVideos.find((v) => v.id === id);

  if (!video) {
    return <div>Video not found</div>;
  }

  const relatedVideos = mockVideos.filter((v) => v.category === video.category && v.id !== video.id).slice(0, 3);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="container py-8 space-y-8">
        <Link to="/classes">
          <Button variant="ghost" size="sm">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Classes
          </Button>
        </Link>

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            {/* Video Player */}
            <Card className="overflow-hidden border-none shadow-xl">
              <div className="relative aspect-video bg-black">
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                  <Link to={`/player/${video.id}`}>
                    <Button size="lg" className="h-20 w-20 rounded-full">
                      <Play className="h-10 w-10 fill-white" />
                    </Button>
                  </Link>
                </div>
              </div>
            </Card>

            {/* Video Info */}
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-2 flex-1">
                  <Badge className="bg-primary/10 text-primary border-primary/20">
                    {video.category}
                  </Badge>
                  <h1 className="text-3xl font-bold">{video.title}</h1>
                  <p className="text-muted-foreground">with {video.instructor}</p>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="icon">
                    <Heart className="h-5 w-5" />
                  </Button>
                  <Button variant="outline" size="icon">
                    <Share2 className="h-5 w-5" />
                  </Button>
                </div>
              </div>

              <div className="flex items-center gap-6 text-sm">
                <div className="flex items-center gap-2">
                  <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />
                  <span className="font-semibold">{video.rating}</span>
                  <span className="text-muted-foreground">({video.views.toLocaleString()} views)</span>
                </div>
              </div>

              <Card className="p-6 bg-secondary/50 border-none">
                <div className="grid grid-cols-3 gap-6">
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">Focus</p>
                    <p className="font-semibold">{video.focus}</p>
                  </div>
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">Specs</p>
                    <div className="space-y-1">
                      <div className="flex items-center gap-1 text-sm">
                        <Clock className="h-4 w-4" />
                        {video.duration} mins
                      </div>
                      <div className="flex items-center gap-1 text-sm">
                        <Flame className="h-4 w-4 text-wellness-orange" />
                        {video.calories} Kcals
                      </div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">Difficulty</p>
                    <Badge variant="secondary" className="font-semibold">
                      {video.difficulty}
                    </Badge>
                  </div>
                </div>
              </Card>

              <div className="space-y-3">
                <h2 className="text-xl font-semibold">About this class</h2>
                <p className="text-muted-foreground leading-relaxed">{video.description}</p>
              </div>

              <div className="space-y-3">
                <h2 className="text-xl font-semibold">Tags</h2>
                <div className="flex flex-wrap gap-2">
                  {video.tags.map((tag) => (
                    <Badge key={tag} variant="outline">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <Card className="p-6 border-none shadow-lg bg-gradient-to-br from-primary/10 to-purple-500/10">
              <h3 className="text-xl font-semibold mb-4">Ready to start?</h3>
              <Link to={`/player/${video.id}`}>
                <Button className="w-full" size="lg">
                  <Play className="mr-2 h-5 w-5" />
                  Start Workout
                </Button>
              </Link>
            </Card>

            {relatedVideos.length > 0 && (
              <div className="space-y-4">
                <h3 className="text-xl font-semibold">Related Classes</h3>
                <div className="space-y-4">
                  {relatedVideos.map((related) => (
                    <Link key={related.id} to={`/video/${related.id}`}>
                      <Card className="group overflow-hidden border-none shadow-md hover:shadow-lg transition-all duration-300">
                        <div className="flex gap-4 p-4">
                          <div className="relative w-28 h-20 rounded-lg overflow-hidden flex-shrink-0">
                            <img
                              src={related.thumbnail}
                              alt={related.title}
                              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                          </div>
                          <div className="flex-1 space-y-2">
                            <h4 className="font-semibold text-sm line-clamp-2 group-hover:text-primary transition-colors">
                              {related.title}
                            </h4>
                            <div className="flex items-center gap-3 text-xs text-muted-foreground">
                              <div className="flex items-center gap-1">
                                <Clock className="h-3 w-3" />
                                {related.duration} min
                              </div>
                              <div className="flex items-center gap-1">
                                <Flame className="h-3 w-3 text-wellness-orange" />
                                {related.calories} kcal
                              </div>
                            </div>
                            <Badge variant="secondary" className="text-xs w-fit">
                              {related.difficulty}
                            </Badge>
                          </div>
                        </div>
                      </Card>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default VideoDetail;
