/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      ...["", "/zh", "/es"].flatMap((prefix) =>
        ["/login", "/user-center"].map((path) => ({
          source: prefix + path,
          destination: prefix || "/",
          permanent: false,
        })),
      ),
      { source: "/pricing", destination: "/sudoku-practice", permanent: false },
      { source: "/privacy-policy", destination: "/privacy", permanent: true },
      { source: "/terms-of-service", destination: "/terms", permanent: true },
      {
        source: "/how-to-play",
        destination: "/how-to-play-sudoku",
        permanent: true,
      },
      {
        source: "/articles/beginner-guide",
        destination: "/how-to-play-sudoku",
        permanent: true,
      },
      {
        source: "/articles/beginner-sudoku-guide",
        destination: "/how-to-play-sudoku",
        permanent: true,
      },
      {
        source: "/articles/printable-puzzles",
        destination: "/printable-sudoku/with-answers",
        permanent: true,
      },
      {
        source: "/articles/printable-sudoku-with-answers",
        destination: "/printable-sudoku/with-answers",
        permanent: true,
      },
      {
        source: "/articles/advanced-techniques",
        destination: "/articles/basic-sudoku-strategies",
        permanent: true,
      },
      {
        source: "/articles/teaching-sudoku",
        destination: "/articles/teaching-sudoku-to-kids",
        permanent: true,
      },
      {
        source: "/articles/sudoku-variants-guide",
        destination: "/variants",
        permanent: true,
      },
    ]
  },
  images: {
    unoptimized: true,
  },
 
  eslint: {
    ignoreDuringBuilds: true,
  },
}

export default nextConfig
