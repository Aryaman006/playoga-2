import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Clock, Play, Calendar, Loader2 } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { WatchHistory, fetchWatchHistory } from "@/data/userVideoData";
import { format } from "date-fns";

const MyVideos = () => {
  const [videos, setVideos] = useState<WatchHistory[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadVideos = async () => {
      try {
        const data = await fetchWatchHistory();
        setVideos(data);
      } catch (error) {
        console.error("Error fetching watch history:", error);
      } finally {
        setLoading(false);
      }
    };

    loadVideos();
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="container py-8 space-y-8">
        <div className="space-y-4">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold">My Videos</h1>
            <p className="text-muted-foreground">
              Your watch history and recently viewed classes
            </p>
          </div>

          {/* Stats Cards */}
          {!loading && videos.length > 0 && (
            <div className="grid gap-4 md:grid-cols-3">
              <Card className="p-4 border-none shadow-md bg-gradient-to-br from-primary/10 to-primary/5">
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Total Videos Watched</p>
                  <p className="text-2xl font-bold">{videos.length}</p>
                </div>
              </Card>
              <Card className="p-4 border-none shadow-md bg-gradient-to-br from-wellness-orange/10 to-wellness-orange/5">
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Total Time Watched</p>
                  <p className="text-2xl font-bold">
                    {videos.reduce((acc, v) => acc + Math.round((v.duration * v.progress) / 100), 0)} min
                  </p>
                </div>
              </Card>
              <Card className="p-4 border-none shadow-md bg-gradient-to-br from-wellness-green/10 to-wellness-green/5">
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Completion Rate</p>
                  <p className="text-2xl font-bold">
                    {Math.round(videos.reduce((acc, v) => acc + v.progress, 0) / videos.length)}%
                  </p>
                </div>
              </Card>
            </div>
          )}
        </div>

        {loading ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Card key={i} className="overflow-hidden border-none shadow-md">
                <Skeleton className="aspect-video w-full" />
                <div className="p-4 space-y-3">
                  <Skeleton className="h-6 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                  <Skeleton className="h-2 w-full" />
                </div>
              </Card>
            ))}
          </div>
        ) : videos.length === 0 ? (
          <Card className="p-12 text-center border-none shadow-lg">
            <div className="max-w-md mx-auto space-y-4">
              <Play className="h-16 w-16 text-muted-foreground mx-auto" />
              <h3 className="text-xl font-semibold">No videos yet</h3>
              <p className="text-muted-foreground">
                Start watching yoga classes to see them here
              </p>
              <Link to="/classes">
                <Button size="lg">Browse Classes</Button>
              </Link>
            </div>
          </Card>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {videos.map((video) => (
              <Link key={video.videoId} to={`/video/${video.videoId}`}>
                <Card className="group overflow-hidden border-none shadow-md hover:shadow-xl transition-all duration-300">
                  <div className="relative aspect-video overflow-hidden">
                    <img
                      src={video.thumbnail}
                      alt={video.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    
                    <Badge className="absolute top-3 right-3 bg-black/50 text-white border-none backdrop-blur">
                      {video.category}
                    </Badge>

                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="h-16 w-16 rounded-full bg-white/90 flex items-center justify-center">
                        <Play className="h-8 w-8 text-primary fill-primary ml-1" />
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
                        <Clock className="h-4 w-4" />
                        {video.duration} min
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        {format(new Date(video.watchedAt), 'MMM d')}
                      </div>
                    </div>

                    {video.progress > 0 && (
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-xs text-muted-foreground">
                          <span>{video.progress}% complete</span>
                          <span>
                            {Math.round((video.duration * video.progress) / 100)} / {video.duration} min
                          </span>
                        </div>
                        <div className="w-full bg-secondary rounded-full h-1.5">
                          <div
                            className="bg-primary h-1.5 rounded-full transition-all"
                            style={{ width: `${video.progress}%` }}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        )}

        {!loading && videos.length > 0 && (
          <div className="text-center">
            <p className="text-sm text-muted-foreground mb-4">
              Showing {videos.length} video{videos.length !== 1 ? 's' : ''}
            </p>
            <Link to="/classes">
              <Button variant="outline" size="lg">
                Explore More Classes
              </Button>
            </Link>
          </div>
        )}
      </main>
    </div>
  );
};

export default MyVideos;
