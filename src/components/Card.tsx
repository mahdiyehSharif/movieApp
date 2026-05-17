import Link from "next/link"

type Props = {
        country: string
        genres: string[]
        id: number
        images: string[]
        imdb_rating: string
        poster: string
        title: string
        year: string
}

export default function Card({country, genres, id, images, imdb_rating, poster, title, year}: Props) {
    return (
        <Link href={'/movies/'+ id} className="p-2 bg-neutral-900 rounded-xl"> 
        <img src={poster} alt="poster" /> 
        <h3> {title} </h3>
        <p> {year} </p>
        </Link>
    )
}