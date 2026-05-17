import moviesList from "@/src/lib/api";

export default function searchMovie() {
    const myMovies = moviesList()
    console.log(myMovies)
    // return myMovies
}