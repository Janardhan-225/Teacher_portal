import { Card, CardContent } from "@/components/ui/card";
import { 
  Calculator, 
  Globe, 
  Palette, 
  Code, 
  Music, 
  Beaker,
  BookOpen,
  Languages,
  TrendingUp
} from "lucide-react";

const categories = [
  {
    id: 1,
    name: "Mathematics",
    icon: Calculator,
    teachers: 1250,
    color: "from-blue-500 to-purple-600",
    description: "Algebra, Calculus, Statistics"
  },
  {
    id: 2,
    name: "Computer Science",
    icon: Code,
    teachers: 980,
    color: "from-green-500 to-teal-600",
    description: "Programming, Web Dev, AI"
  },
  {
    id: 3,
    name: "Languages",
    icon: Languages,
    teachers: 2100,
    color: "from-orange-500 to-red-600",
    description: "English, Spanish, French"
  },
  {
    id: 4,
    name: "Science",
    icon: Beaker,
    teachers: 850,
    color: "from-purple-500 to-pink-600",
    description: "Physics, Chemistry, Biology"
  },
  {
    id: 5,
    name: "Arts & Design",
    icon: Palette,
    teachers: 650,
    color: "from-pink-500 to-rose-600",
    description: "Drawing, UI/UX, Photography"
  },
  {
    id: 6,
    name: "Music",
    icon: Music,
    teachers: 420,
    color: "from-indigo-500 to-blue-600",
    description: "Piano, Guitar, Vocals"
  },
  {
    id: 7,
    name: "Business",
    icon: TrendingUp,
    teachers: 780,
    color: "from-emerald-500 to-cyan-600",
    description: "Marketing, Finance, Strategy"
  },
  {
    id: 8,
    name: "Literature",
    icon: BookOpen,
    teachers: 540,
    color: "from-amber-500 to-orange-600",
    description: "Writing, Poetry, Analysis"
  }
];

const PopularCategories = () => {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold">
            Popular <span className="text-primary">Categories</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore our most sought-after subjects with expert teachers ready to guide your learning journey.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => {
            const Icon = category.icon;
            return (
              <Card 
                key={category.id} 
                className="category-card cursor-pointer border-0 h-full"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-6 text-center space-y-4">
                  <div className={`w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br ${category.color} flex items-center justify-center shadow-lg`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  
                  <div className="space-y-2">
                    <h3 className="text-xl font-semibold text-foreground">
                      {category.name}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {category.description}
                    </p>
                  </div>

                  <div className="pt-2">
                    <div className="text-sm text-muted-foreground">
                      <span className="font-medium text-primary">{category.teachers.toLocaleString()}</span> teachers available
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <button className="btn-secondary px-8 py-3 rounded-lg font-medium transition-all hover:shadow-lg">
            View All Categories
          </button>
        </div>
      </div>
    </section>
  );
};

export default PopularCategories;