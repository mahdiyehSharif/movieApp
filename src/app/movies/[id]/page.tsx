import { Movie } from "@/src/types/type";

export default async function ShowMovie({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const data = await fetch(`https://moviesapi.ir/api/v1/movies/${id}`);
  const movie: Movie = await data.json();
  return (
    <>
      {movie.images && movie.images.length > 0 && (
        <div>
          {movie.images.map((img, index) => (
            <img key={index} src={img} />
          ))}
        </div>
      )}
      <p> {movie.plot} </p>
    </>
  );
}
