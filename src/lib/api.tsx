export default async function moviesList() {
    const data = await fetch("https://moviesapi.ir/api/v1/movies?q={name}&page={page}");
    const movies = await data.json();

    return movies;
}