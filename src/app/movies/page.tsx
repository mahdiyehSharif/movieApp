import Card from "@/src/components/Card";
import { Movies } from "@/src/types/type";
import Link from "next/link";

export default async function ShowMovies({
  searchParams,
}: {
  searchParams: Promise<{ page: string }>;
}) {
  const { page } = await searchParams;

  const data = await fetch(`https://moviesapi.ir/api/v1/movies?page=${page}`);
  const movies: Movies = await data.json();

  const pages : number[]=[]

  for (let index = 1; index <= movies.metadata.page_count; index++) {
    pages.push(index);
  }

  return (
    <>
      <div className="grid grid-cols-1 gap-2 md:grid-cols-4">
        {movies.data.map((movie) => (
          <Card key={movie.id} {...movie} />
        ))}
      </div>

      <div className="flex gap-2">{pages.map(page => (
        <Link href={`?page=${page}`} className="p-2 bg-neutral-800 rounded" key={page}> {page} </Link>
      ))}</div>
    </>
  );
}
