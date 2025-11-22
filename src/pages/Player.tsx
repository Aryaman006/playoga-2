import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Play, Pause, SkipBack, SkipForward, ArrowLeft, Volume2 } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { mockVideos } from "@/data/mockData";

const Player = () => {
  const { id } = useParams();
  const video = mockVideos.find((v) => v.id === id);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [currentStep, setCurrentStep] = useState(1);

  const totalSteps = 5;
  const stepDuration = video ? (video.duration * 60) / totalSteps : 300;

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying && video) {
      interval = setInterval(() => {
        setCurrentTime((prev) => {
          const newTime = prev + 1;
          const newStep = Math.floor(newTime / stepDuration) + 1;
          if (newStep !== currentStep && newStep <= totalSteps) {
            setCurrentStep(newStep);
          }
          if (newTime >= video.duration * 60) {
            setIsPlaying(false);
            return 0;
          }
          return newTime;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, video, stepDuration, currentStep]);

  if (!video) {
    return <div>Video not found</div>;
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const progress = (currentTime / (video.duration * 60)) * 100;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="container py-8">
        <Link to={`/video/${video.id}`}>
          <Button variant="ghost" size="sm" className="mb-6">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Details
          </Button>
        </Link>

        <div className="max-w-5xl mx-auto space-y-6">
          {/* Video Player */}
          <Card className="overflow-hidden border-none shadow-2xl">
            <div className="relative aspect-video bg-black">
              <img
                src={video.thumbnail}
                alt={video.title}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-black/40" />
              
              {/* Overlay Info */}
              <div className="absolute top-6 left-6 right-6">
                <Badge className="bg-black/60 text-white border-none backdrop-blur text-lg px-4 py-2">
                  {video.title}
                </Badge>
              </div>

              {/* Play/Pause Overlay */}
              {!isPlaying && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <Button 
                    size="lg" 
                    className="h-24 w-24 rounded-full"
                    onClick={() => setIsPlaying(true)}
                  >
                    <Play className="h-12 w-12 fill-white" />
                  </Button>
                </div>
              )}
            </div>

            {/* Player Controls */}
            <div className="bg-card p-6 space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <span>Step {currentStep}/{totalSteps}: {video.tags[0] || "Yoga Pose"}</span>
                  <span>{formatTime(currentTime)} / {formatTime(video.duration * 60)}</span>
                </div>
                <Progress value={progress} className="h-2" />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <Button 
                    variant="outline" 
                    size="icon"
                    onClick={() => {
                      setCurrentTime(Math.max(0, currentTime - 10));
                      setCurrentStep(Math.max(1, Math.floor(Math.max(0, currentTime - 10) / stepDuration) + 1));
                    }}
                  >
                    <SkipBack className="h-5 w-5" />
                  </Button>

                  <Button 
                    size="icon" 
                    className="h-14 w-14"
                    onClick={() => setIsPlaying(!isPlaying)}
                  >
                    {isPlaying ? (
                      <Pause className="h-6 w-6" />
                    ) : (
                      <Play className="h-6 w-6 fill-white" />
                    )}
                  </Button>

                  <Button 
                    variant="outline" 
                    size="icon"
                    onClick={() => {
                      const newTime = Math.min(video.duration * 60, currentTime + 10);
                      setCurrentTime(newTime);
                      setCurrentStep(Math.min(totalSteps, Math.floor(newTime / stepDuration) + 1));
                    }}
                  >
                    <SkipForward className="h-5 w-5" />
                  </Button>
                </div>

                <Button variant="outline" size="icon">
                  <Volume2 className="h-5 w-5" />
                </Button>
              </div>
            </div>
          </Card>

          {/* Workout Info */}
          <Card className="p-6 border-none shadow-lg">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">Current Step</p>
                <p className="text-2xl font-bold">{currentStep} / {totalSteps}</p>
              </div>
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">Time Remaining</p>
                <p className="text-2xl font-bold">{formatTime((video.duration * 60) - currentTime)}</p>
              </div>
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">Calories Burned</p>
                <p className="text-2xl font-bold text-wellness-orange">
                  {Math.round((currentTime / (video.duration * 60)) * video.calories)}
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">Difficulty</p>
                <Badge variant="secondary" className="text-base font-semibold">
                  {video.difficulty}
                </Badge>
              </div>
            </div>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default Player;
