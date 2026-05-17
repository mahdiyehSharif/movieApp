import BaseButton from "@/src/components/ui/button";
import { Movies } from "@/src/types/type";
// import moviesList from "@/src/lib/api"

type movieOpt = {
  title: string;
  description: string;
  buttonTitle: string;
};

export default async function movieOption({
  title,
  description,
  buttonTitle,
}: movieOpt) {
 
  return (
    <section className="w-100 h-50 m-top-100 m-auto border-red-900">
      <h1> {title} </h1>
      <p> {description} </p>

      <BaseButton myTitle={buttonTitle}></BaseButton>
    </section>
  );
}
