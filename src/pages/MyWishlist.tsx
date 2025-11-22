import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Clock, Flame, Star, Heart, Trash2 } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { WishlistItem, fetchWishlist, removeFromWishlist } from "@/data/userVideoData";
import { toast } from "sonner";
import { format } from "date-fns";

const MyWishlist = () => {
  const [wishlist, setWishlist] = useState<WishlistItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [removingId, setRemovingId] = useState<string | null>(null);

  useEffect(() => {
    const loadWishlist = async () => {
      try {
        const data = await fetchWishlist();
        setWishlist(data);
      } catch (error) {
        console.error("Error fetching wishlist:", error);
      } finally {
        setLoading(false);
      }
    };

    loadWishlist();
  }, []);

  const handleRemove = async (videoId: string, title: string) => {
    setRemovingId(videoId);
    try {
      await removeFromWishlist(videoId);
      setWishlist(wishlist.filter((item) => item.videoId !== videoId));
      toast.success(`Removed "${title}" from wishlist`);
    } catch (error) {
      console.error("Error removing from wishlist:", error);
      toast.error("Failed to remove from wishlist");
    } finally {
      setRemovingId(null);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="container py-8 space-y-8">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold">My Wishlist</h1>
          <p className="text-muted-foreground">
            Your saved yoga classes for later
          </p>
        </div>

        {loading ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <Card key={i} className="overflow-hidden border-none shadow-md">
                <Skeleton className="aspect-video w-full" />
                <div className="p-4 space-y-3">
                  <Skeleton className="h-6 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                  <Skeleton className="h-4 w-full" />
                </div>
              </Card>
            ))}
          </div>
        ) : wishlist.length === 0 ? (
          <Card className="p-12 text-center border-none shadow-lg">
            <div className="max-w-md mx-auto space-y-4">
              <Heart className="h-16 w-16 text-muted-foreground mx-auto" />
              <h3 className="text-xl font-semibold">Your wishlist is empty</h3>
              <p className="text-muted-foreground">
                Save your favorite yoga classes to watch later
              </p>
              <Link to="/classes">
                <Button size="lg">
                  <Heart className="mr-2 h-5 w-5" />
                  Browse Classes
                </Button>
              </Link>
            </div>
          </Card>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {wishlist.map((item) => (
              <Card
                key={item.videoId}
                className="group overflow-hidden border-none shadow-md hover:shadow-xl transition-all duration-300"
              >
                <Link to={`/video/${item.videoId}`}>
                  <div className="relative aspect-video overflow-hidden">
                    <img
                      src={item.thumbnail}
                      alt={item.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    
                    <Badge className="absolute top-3 right-3 bg-black/50 text-white border-none backdrop-blur">
                      {item.difficulty}
                    </Badge>

                    <Button
                      size="icon"
                      variant="ghost"
                      className="absolute top-3 left-3 h-8 w-8 bg-white/90 hover:bg-white"
                      onClick={(e) => {
                        e.preventDefault();
                        handleRemove(item.videoId, item.title);
                      }}
                      disabled={removingId === item.videoId}
                    >
                      {removingId === item.videoId ? (
                        <div className="h-4 w-4 animate-spin rounded-full border-2 border-primary border-t-transparent" />
                      ) : (
                        <Trash2 className="h-4 w-4 text-destructive" />
                      )}
                    </Button>
                  </div>
                </Link>

                <div className="p-4 space-y-3">
                  <Link to={`/video/${item.videoId}`}>
                    <div className="space-y-1">
                      <h3 className="font-semibold text-lg line-clamp-1 group-hover:text-primary transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-sm text-muted-foreground">{item.instructor}</p>
                    </div>
                  </Link>

                  <div className="flex items-center gap-3 text-sm text-muted-foreground flex-wrap">
                    <div className="flex items-center gap-1">
                      <Flame className="h-4 w-4 text-wellness-orange" />
                      {item.calories} kcal
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {item.duration} min
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                      {item.rating}
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <Badge variant="secondary" className="text-xs">
                      {item.category}
                    </Badge>
                    <span>Added {format(new Date(item.addedAt), 'MMM d')}</span>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}

        {!loading && wishlist.length > 0 && (
          <div className="text-center">
            <p className="text-sm text-muted-foreground mb-4">
              {wishlist.length} video{wishlist.length !== 1 ? 's' : ''} in your wishlist
            </p>
            <Link to="/classes">
              <Button variant="outline" size="lg">
                Discover More Classes
              </Button>
            </Link>
          </div>
        )}
      </main>
    </div>
  );
};

export default MyWishlist;
