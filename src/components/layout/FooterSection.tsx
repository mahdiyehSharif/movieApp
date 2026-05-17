type FooterSectionProp = {
    title: string;
    items: {lable: string}[]
};

export default function FooterSection({title, items} : FooterSectionProp) {
    return (
        <section className="footer-section text-center">
            <h2 className=" text-zinc-50"> {title} </h2>
            <ul className="text-stone-500">
                {
                    items.map((item, index) => <li key={index}> {item.lable} </li>)
                }
            </ul>
        </section>
    )
};