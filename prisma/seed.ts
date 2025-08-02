import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  // Hapus semua data lama
  await prisma.booking.deleteMany();
  await prisma.schedule.deleteMany();
  await prisma.movie.deleteMany();
  await prisma.studio.deleteMany();
  await prisma.user.deleteMany();

  // 1. Create users
  const admin = await prisma.user.create({
    data: {
      email: "admin@cineayr.com",
      name: "Admin CINEAYR",
      password: await bcrypt.hash("admin123", 10),
      role: "ADMIN",
    },
  });

  const user = await prisma.user.create({
    data: {
      email: "user@cineayr.com",
      name: "John Doe",
      password: await bcrypt.hash("user123", 10),
      role: "USER",
    },
  });

  // 2. Create studios
  const studios = await Promise.all([
    prisma.studio.create({
      data: { name: "Studio 1", capacity: 120, type: "REGULAR" },
    }),
    prisma.studio.create({
      data: { name: "Studio 2", capacity: 80, type: "IMAX" },
    }),
    prisma.studio.create({
      data: { name: "Studio 3", capacity: 50, type: "PREMIUM" },
    }),
  ]);

  // 3. Create movies
  const movies = await Promise.all([
    prisma.movie.create({
      data: {
        title: "Oppenheimer",
        description:
          "The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb.",
        duration: 180,
        genre: ["Biography", "Drama", "History"],
        posterUrl:
          "https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg",
        trailerUrl: "https://www.youtube.com/watch?v=uYPbbksJxIg",
        rating: "R",
      },
    }),
    prisma.movie.create({
      data: {
        title: "Barbie",
        description:
          "Barbie suffers a crisis that leads her to question her world and her existence.",
        duration: 114,
        genre: ["Adventure", "Comedy", "Fantasy"],
        posterUrl:
          "https://image.tmdb.org/t/p/w500/iuFNMS8UN5ibOLG6kQr2LqWFpJ9.jpg",
        trailerUrl: "https://www.youtube.com/watch?v=pBk4NYhWNMM",
        rating: "PG-13",
      },
    }),
    prisma.movie.create({
      data: {
        title: "Mission: Impossible - Dead Reckoning",
        description:
          "Ethan Hunt and his IMF team must track down a terrifying new weapon.",
        duration: 163,
        genre: ["Action", "Adventure", "Thriller"],
        posterUrl:
          "https://image.tmdb.org/t/p/w500/NNxYkU70HPurnNCSiCjYAmacwm.jpg",
        trailerUrl: "https://www.youtube.com/watch?v=avz06PDqDbM",
        rating: "PG-13",
      },
    }),
  ]);

  // 4. Create schedules
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  tomorrow.setHours(10, 0, 0, 0);

  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      const startTime = new Date(tomorrow);
      startTime.setHours(10 + i * 4, 0, 0, 0);

      const endTime = new Date(startTime);
      endTime.setMinutes(endTime.getMinutes() + movies[j].duration + 15);

      await prisma.schedule.create({
        data: {
          movieId: movies[j].id,
          studioId: studios[i % 3].id,
          startTime,
          endTime,
          price:
            studios[i % 3].type === "PREMIUM"
              ? 100000
              : studios[i % 3].type === "IMAX"
              ? 80000
              : 50000,
        },
      });
    }
  }

  console.log("✅ Database seeded successfully!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
