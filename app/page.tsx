import Link from "next/link";
import { Button } from "@/components/ui/button";
import { MovieCard } from "@/components/movie-card";
import { db } from "@/lib/db";
import { Play, Calendar, Ticket } from "lucide-react";
import { format } from "date-fns";
import { id } from "date-fns/locale";

async function getMovies() {
  const movies = await db.movie.findMany({
    take: 6,
    orderBy: {
      createdAt: "desc",
    },
  });
  return movies;
}

async function getUpcomingSchedules() {
  const schedules = await db.schedule.findMany({
    include: {
      movie: true,
      studio: true,
    },
    where: {
      startTime: {
        gte: new Date(),
      },
    },
    take: 4,
    orderBy: {
      startTime: "asc",
    },
  });
  return schedules;
}

export default async function HomePage() {
  const [movies, upcomingSchedules] = await Promise.all([
    getMovies(),
    getUpcomingSchedules(),
  ]);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[600px] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://image.tmdb.org/t/p/original/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg')",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
        </div>
        <div className="relative container flex h-full items-center">
          <div className="max-w-2xl space-y-4">
            <h1 className="text-5xl font-bold tracking-tight text-white">
              Experience Cinema Like Never Before
            </h1>
            <p className="text-xl text-gray-200">
              Book your tickets for the latest blockbusters at CINEAYR
            </p>
            <div className="flex gap-4">
              <Button asChild size="lg">
                <Link href="/movies">Browse Movies</Link>
              </Button>
              <Button variant="outline" size="lg">
                <Play className="mr-2 h-4 w-4" />
                Watch Trailer
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Now Playing Section */}
      <section className="container py-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold">Now Playing</h2>
          <Button asChild variant="outline">
            <Link href="/movies">View All</Link>
          </Button>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </section>

      {/* Upcoming Schedules */}
      <section className="container py-16">
        <h2 className="text-3xl font-bold mb-8">Today's Schedule</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {upcomingSchedules.map((schedule) => (
            <div
              key={schedule.id}
              className="rounded-lg border bg-card p-4 space-y-3"
            >
              <div className="aspect-video overflow-hidden rounded-md">
                <img
                  src={schedule.movie.posterUrl}
                  alt={schedule.movie.title}
                  className="h-full w-full object-cover"
                />
              </div>
              <div>
                <h3 className="font-semibold">{schedule.movie.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {schedule.studio.name} • {schedule.studio.type}
                </p>
                <div className="flex items-center justify-between mt-2">
                  <div className="flex items-center text-sm">
                    <Calendar className="mr-1 h-4 w-4" />
                    {format(schedule.startTime, "HH:mm", { locale: id })}
                  </div>
                  <Button asChild size="sm">
                    <Link href={`/booking/${schedule.id}`}>
                      <Ticket className="mr-1 h-4 w-4" />
                      Book
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
