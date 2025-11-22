import { Link } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Clock, Flame, Play, ArrowRight, Star, MapPin, Calendar, Sparkles, Users, Mountain, Music, Heart, ChefHat } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { continueWatching, yogaCategories, mockVideos } from "@/data/mockData";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { useState } from "react";
import heroBeachImg from "@/assets/retreat-hero-beach.jpg";
import instructorImg from "@/assets/retreat-instructor.jpg";
import activitiesImg from "@/assets/retreat-activities.jpg";
import amenitiesImg from "@/assets/retreat-amenities.jpg";
import accommodationImg from "@/assets/retreat-accommodation.jpg";

const Home = () => {
  const [email, setEmail] = useState("");

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-secondary">
      <Navbar />

      <main className="container py-8 space-y-12">
        {/* Hero Carousel Section */}
        <section className="relative overflow-hidden rounded-3xl">
          <Carousel className="w-full" opts={{ loop: true }}>
            <CarouselContent>
              {/* Slide 1: Main Hero */}
              <CarouselItem>
                <div 
                  className="relative overflow-hidden rounded-3xl p-8 md:p-16 text-foreground min-h-[600px] flex items-center bg-cover bg-center"
                  style={{ backgroundImage: `url(${heroBeachImg})` }}
                >
                  <div className="absolute inset-0 bg-black/40" />
                  <div className="relative z-10 max-w-3xl mx-auto text-center space-y-6">
                    <Badge className="bg-gold/90 text-background border-none backdrop-blur text-lg px-6 py-2">
                      🌅 TROPICAL EDGE: MALAYSIA RETREAT 🏝️
                    </Badge>
                    <h1 className="text-5xl md:text-6xl font-bold leading-tight text-white drop-shadow-lg">
                      Where the South China Sea Meets the Rainforest Canopy
                    </h1>
                    <div className="bg-gold/90 backdrop-blur-sm rounded-2xl p-6 space-y-4">
                      <p className="text-2xl font-bold text-background">
                        CLAIM YOUR EARLY BIRD PRICING - SAVE $200
                      </p>
                      <p className="text-xl text-background/90">
                        Only 12 Spots Left for January 2026
                      </p>
                    </div>
                    <div className="flex flex-col md:flex-row gap-4 items-center justify-center text-white text-lg">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-5 w-5" />
                        <span>January 23-27, 2026 | 5 Days / 4 Nights</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="h-5 w-5" />
                        <span>Cherating Beach, Pahang, Malaysia</span>
                      </div>
                    </div>
                    <p className="text-xl text-white font-semibold drop-shadow">
                      5 Days of Transformation: Yoga • Adventure • Healing
                    </p>
                    <p className="text-lg text-white/90 drop-shadow">
                      Ashtanga • Sound Healing • Flying Trapeze • Rock Climbing
                    </p>
                    <div className="max-w-md mx-auto space-y-3">
                      <Input 
                        type="email" 
                        placeholder="Enter Your Email Address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="bg-background/90 border-gold text-foreground h-12 text-base"
                      />
                      <p className="text-sm text-white/70 drop-shadow">(We respect your privacy)</p>
                      <Button size="lg" className="w-full bg-gold text-background hover:bg-gold/90 h-12">
                        SHOW ME THE FULL EXPERIENCE
                        <ArrowRight className="ml-2 h-5 w-5" />
                      </Button>
                    </div>
                    <div className="flex flex-wrap gap-6 justify-center text-sm">
                      <p className="text-white drop-shadow">⚡ Early Bird Ends July 31st | From $1,499</p>
                      <p className="text-white drop-shadow">🔒 Secure Your Spot with $499 Deposit</p>
                    </div>
                  </div>
                </div>
              </CarouselItem>

              {/* Slide 2: What Makes It Special */}
              <CarouselItem>
                <div 
                  className="relative overflow-hidden rounded-3xl p-8 md:p-16 min-h-[600px] flex items-center bg-cover bg-center"
                  style={{ backgroundImage: `url(${instructorImg})` }}
                >
                  <div className="absolute inset-0 bg-black/50" />
                  <div className="relative z-10 max-w-4xl mx-auto space-y-8">
                    <div className="text-center space-y-4">
                      <Sparkles className="h-12 w-12 text-gold mx-auto" />
                      <h2 className="text-4xl md:text-5xl font-bold text-white drop-shadow-lg">
                        What Makes This Retreat Special
                      </h2>
                    </div>
                    
                    <div className="bg-background/90 backdrop-blur-sm rounded-2xl p-8 space-y-6">
                      <div className="text-center space-y-3">
                        <Users className="h-10 w-10 text-gold mx-auto" />
                        <h3 className="text-2xl font-bold text-foreground">LED BY BHAVIKA CHORADIA</h3>
                        <div className="space-y-2 text-muted-foreground">
                          <p className="font-semibold">E-RYT®️ 200, RYT®️ 500 | 600+ Hours Certified</p>
                          <p>Clinical Nutritionist & Sound Healing Facilitator</p>
                          <p>Founder of Playyoga Wellness</p>
                        </div>
                      </div>

                      <div className="grid md:grid-cols-3 gap-4 pt-6">
                        <div className="text-center p-4 bg-gold/10 rounded-xl">
                          <Mountain className="h-8 w-8 text-gold mx-auto mb-2" />
                          <p className="font-semibold text-foreground">Daily Yoga & Meditation</p>
                        </div>
                        <div className="text-center p-4 bg-gold/10 rounded-xl">
                          <Heart className="h-8 w-8 text-gold mx-auto mb-2" />
                          <p className="font-semibold text-foreground">Adventure Activities Included</p>
                        </div>
                        <div className="text-center p-4 bg-gold/10 rounded-xl">
                          <ChefHat className="h-8 w-8 text-gold mx-auto mb-2" />
                          <p className="font-semibold text-foreground">All Meals & Accommodation</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CarouselItem>

              {/* Slide 3: 5-Day Journey */}
              <CarouselItem>
                <div 
                  className="relative overflow-hidden rounded-3xl p-8 md:p-16 min-h-[600px] flex items-center bg-cover bg-center"
                  style={{ backgroundImage: `url(${activitiesImg})` }}
                >
                  <div className="absolute inset-0 bg-black/50" />
                  <div className="relative z-10 max-w-4xl mx-auto space-y-6">
                    <h2 className="text-4xl md:text-5xl font-bold text-white drop-shadow-lg text-center">
                      Your 5-Day Transformation Journey
                    </h2>
                    
                    <div className="bg-background/90 backdrop-blur-sm rounded-2xl p-6 space-y-4 max-h-[450px] overflow-y-auto">
                      <div className="space-y-4">
                        <div className="border-l-4 border-gold pl-4">
                          <h3 className="text-xl font-bold text-foreground mb-2">Day 1: SEA, SUN & ADVENTURE</h3>
                          <ul className="text-sm text-muted-foreground space-y-1">
                            <li>• Beach Yoga at Sunrise</li>
                            <li>• Water Sports in South China Sea</li>
                            <li>• Rock Climbing & Flying Trapeze</li>
                            <li>• Beach Therapy & Relaxation</li>
                          </ul>
                        </div>
                        
                        <div className="border-l-4 border-gold pl-4">
                          <h3 className="text-xl font-bold text-foreground mb-2">Day 2: FLOW, HEALING & DEEP REST</h3>
                          <ul className="text-sm text-muted-foreground space-y-1">
                            <li>• Sunrise Ashtanga & Breathwork</li>
                            <li>• Jungle Walk</li>
                            <li>• Aqua Healing & Yin Yang Movements</li>
                            <li>• Sound Healing Session</li>
                            <li>• Sundowner Meditation & Deep Sleep (Yoganidra)</li>
                          </ul>
                        </div>
                        
                        <div className="border-l-4 border-gold pl-4">
                          <h3 className="text-xl font-bold text-foreground mb-2">Day 3: CLEANSING, ART & CELEBRATION</h3>
                          <ul className="text-sm text-muted-foreground space-y-1">
                            <li>• Kriyas: Jal Neti & Kapal Bhati</li>
                            <li>• Oceanic Movements & Pranayama</li>
                            <li>• Mandala Art Healing Therapy</li>
                            <li>• Nada Yoga & Cell Rejuvenation</li>
                            <li>• Drum Circle & Spiritual Karaoke Night</li>
                          </ul>
                        </div>
                        
                        <div className="border-l-4 border-gold pl-4">
                          <h3 className="text-xl font-bold text-foreground mb-2">Day 4: INTEGRATION & REFLECTION</h3>
                          <ul className="text-sm text-muted-foreground space-y-1">
                            <li>• Hatha Yoga with Bandhas</li>
                            <li>• Annapanna Meditation</li>
                            <li>• Yoga & Nutrition Counseling</li>
                            <li>• Malaysian Cooking Demonstration</li>
                            <li>• Sunset Breathwork</li>
                          </ul>
                        </div>
                        
                        <div className="border-l-4 border-gold pl-4">
                          <h3 className="text-xl font-bold text-foreground mb-2">Day 5: RECREATION & DEPARTURE</h3>
                          <ul className="text-sm text-muted-foreground space-y-1">
                            <li>• Morning Yoga & Beach Sports</li>
                            <li>• Kuantan City Tour</li>
                            <li>• Check Out with Full Hearts</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CarouselItem>

              {/* Slide 4: Inclusions */}
              <CarouselItem>
                <div 
                  className="relative overflow-hidden rounded-3xl p-8 md:p-16 min-h-[600px] flex items-center bg-cover bg-center"
                  style={{ backgroundImage: `url(${amenitiesImg})` }}
                >
                  <div className="absolute inset-0 bg-black/50" />
                  <div className="relative z-10 max-w-4xl mx-auto space-y-6">
                    <h2 className="text-4xl md:text-5xl font-bold text-white drop-shadow-lg text-center">
                      Everything Included in Your Package
                    </h2>
                    
                    <div className="bg-background/90 backdrop-blur-sm rounded-2xl p-8">
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="flex items-start gap-3">
                          <span className="text-2xl">🏨</span>
                          <p className="text-foreground">4 Nights Luxury Accommodation</p>
                        </div>
                        <div className="flex items-start gap-3">
                          <span className="text-2xl">🧘</span>
                          <p className="text-foreground">Daily Sunrise & Sunset Yoga (Ashtanga, Hatha, Yin)</p>
                        </div>
                        <div className="flex items-start gap-3">
                          <span className="text-2xl">🎯</span>
                          <p className="text-foreground">All Adventure Activities: Water Sports, Rock Climbing, Trapeze</p>
                        </div>
                        <div className="flex items-start gap-3">
                          <span className="text-2xl">🎨</span>
                          <p className="text-foreground">Workshops: Sound Healing, Mandala Art, Nada Yoga</p>
                        </div>
                        <div className="flex items-start gap-3">
                          <span className="text-2xl">🍽️</span>
                          <p className="text-foreground">Full-Board Plant-Based Meals (Breakfast, Lunch, Dinner, Snacks)</p>
                        </div>
                        <div className="flex items-start gap-3">
                          <span className="text-2xl">💆</span>
                          <p className="text-foreground">Guided Kriya Practices & Pranayama</p>
                        </div>
                        <div className="flex items-start gap-3">
                          <span className="text-2xl">📋</span>
                          <p className="text-foreground">Yoga & Nutrition Therapy with Personal Counseling</p>
                        </div>
                        <div className="flex items-start gap-3">
                          <span className="text-2xl">💵</span>
                          <p className="text-foreground">All Local Taxes & Tourism Fees</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CarouselItem>

              {/* Slide 5: Pricing */}
              <CarouselItem>
                <div 
                  className="relative overflow-hidden rounded-3xl p-8 md:p-16 min-h-[600px] flex items-center bg-cover bg-center"
                  style={{ backgroundImage: `url(${accommodationImg})` }}
                >
                  <div className="absolute inset-0 bg-black/50" />
                  <div className="relative z-10 max-w-3xl mx-auto space-y-8">
                    <h2 className="text-4xl md:text-5xl font-bold text-white drop-shadow-lg text-center">
                      Transparent Pricing
                    </h2>
                    
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="bg-background/90 backdrop-blur-sm rounded-2xl p-8 space-y-4">
                        <h3 className="text-2xl font-bold text-foreground text-center">Twin Sharing</h3>
                        <p className="text-sm text-muted-foreground text-center">(King/Twin Beds)</p>
                        <div className="text-center space-y-2">
                          <div className="space-y-1">
                            <p className="text-3xl font-bold text-gold">$1,499</p>
                            <p className="text-sm text-muted-foreground">Early Bird (Book by July 31)</p>
                            <Badge className="bg-gold text-background">SAVE $200</Badge>
                          </div>
                          <div className="pt-2 border-t border-border">
                            <p className="text-xl text-muted-foreground line-through">$1,699</p>
                            <p className="text-xs text-muted-foreground">Regular Price</p>
                          </div>
                        </div>
                      </div>
                      
                      <div className="bg-background/90 backdrop-blur-sm rounded-2xl p-8 space-y-4">
                        <h3 className="text-2xl font-bold text-foreground text-center">Single Occupancy</h3>
                        <p className="text-sm text-muted-foreground text-center">(Private Room)</p>
                        <div className="text-center space-y-2">
                          <div className="space-y-1">
                            <p className="text-3xl font-bold text-gold">$1,899</p>
                            <p className="text-sm text-muted-foreground">Early Bird (Book by July 31)</p>
                            <Badge className="bg-gold text-background">SAVE $200</Badge>
                          </div>
                          <div className="pt-2 border-t border-border">
                            <p className="text-xl text-muted-foreground line-through">$2,099</p>
                            <p className="text-xs text-muted-foreground">Regular Price</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <p className="text-center text-sm text-white/90 drop-shadow">*Prices per person, flights not included</p>
                    
                    <div className="text-center space-y-3">
                      <Button size="lg" className="bg-gold text-background hover:bg-gold/90 w-full md:w-auto px-12">
                        Reserve Your Spot Now
                      </Button>
                      <p className="text-xs text-white drop-shadow">🔒 Secure Your Spot with $499 Deposit</p>
                    </div>
                  </div>
                </div>
              </CarouselItem>
            </CarouselContent>
            <CarouselPrevious className="left-4 bg-background/80 border-gold hover:bg-background" />
            <CarouselNext className="right-4 bg-background/80 border-gold hover:bg-background" />
          </Carousel>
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
