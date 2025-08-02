import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Play } from "lucide-react";

interface MovieCardProps {
  movie: {
    id: string;
    title: string;
    genre: string[];
    posterUrl: string;
    rating: string;
  };
}

export function MovieCard({ movie }: MovieCardProps) {
  return (
    <Card className="overflow-hidden">
      <div className="aspect-[2/3] overflow-hidden">
        <img
          src={movie.posterUrl}
          alt={movie.title}
          className="h-full w-full object-cover transition-transform hover:scale-105"
        />
      </div>
      <CardContent className="p-4">
        <div className="space-y-2">
          <h3 className="font-semibold line-clamp-1">{movie.title}</h3>
          <div className="flex flex-wrap gap-1">
            {movie.genre.slice(0, 2).map((g) => (
              <Badge key={g} variant="secondary" className="text-xs">
                {g}
              </Badge>
            ))}
          </div>
          <div className="flex items-center justify-between">
            <Badge variant="outline">{movie.rating}</Badge>
            <Button asChild size="sm">
              <Link href={`/movies/${movie.id}`}>
                <Play className="mr-1 h-4 w-4" />
                Details
              </Link>
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
