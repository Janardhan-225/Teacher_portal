import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Play, Star, Users, BookOpen } from "lucide-react";
import heroImage from "@/assets/hero-image.jpg";

const HeroSection = () => {
  return (
    <section className="hero-bg min-h-screen flex items-center justify-center pt-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8 animate-fade-in">
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
                Find the Perfect{" "}
                <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  Teacher
                </span>{" "}
                for Every Learning Journey
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl">
                Connect with expert teachers for online and offline sessions. Whether you're a student seeking knowledge 
                or an institute looking for talent, TeachHub makes learning accessible and hiring seamless.
              </p>
            </div>

            {/* Quick Stats */}
            <div className="flex items-center space-x-6 text-sm text-muted-foreground">
              <div className="flex items-center space-x-2">
                <Users className="w-4 h-4 text-primary" />
                <span>10K+ Teachers</span>
              </div>
              <div className="flex items-center space-x-2">
                <BookOpen className="w-4 h-4 text-secondary" />
                <span>50+ Subjects</span>
              </div>
              <div className="flex items-center space-x-2">
                <Star className="w-4 h-4 text-accent" />
                <span>4.9 Rating</span>
              </div>
            </div>

            {/* Search Bar */}
            <div className="bg-white/80 backdrop-blur-lg rounded-2xl p-2 shadow-xl border border-white/20">
              <div className="flex items-center space-x-2">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    placeholder="Search for teachers, subjects, or institutes..."
                    className="search-input pl-10 border-0 bg-transparent text-base h-12"
                  />
                </div>
                <Button className="btn-hero h-12 px-8">
                  <Search className="w-4 h-4 mr-2" />
                  Search
                </Button>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="btn-hero text-base px-8 h-14">
                <Play className="w-5 h-5 mr-2" />
                Start Learning
              </Button>
              <Button size="lg" variant="outline" className="text-base px-8 h-14 border-2 hover:bg-primary-soft">
                For Institutes
              </Button>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative animate-slide-in-right">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src={heroImage}
                alt="Teachers and students learning together"
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
            </div>
            
            {/* Floating Cards */}
            <div className="absolute -top-4 -left-4 glass-card p-4 rounded-2xl animate-float">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-success rounded-full"></div>
                <span className="text-sm font-medium">Live Sessions</span>
              </div>
            </div>
            
            <div className="absolute -bottom-4 -right-4 glass-card p-4 rounded-2xl animate-float" style={{ animationDelay: "1s" }}>
              <div className="flex items-center space-x-2">
                <Star className="w-4 h-4 text-accent" />
                <span className="text-sm font-medium">Top Rated</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;