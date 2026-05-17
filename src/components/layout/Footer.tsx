import FooterSection from "./FooterSection"; 


export default function Footer() {
  return (
    <footer className="flex flex-col md:flex-row gap-8 w-full p-4 bg-neutral-950 m-0 justify-between items-center  flex-wrap ">
      <FooterSection
        title="Home"
        items={[
          { lable: "Categories" },
          { lable: "Devices" },
          { lable: "Pricing" },
          { lable: "FAQ" },
        ]}
      ></FooterSection>

      <FooterSection
        title="Movies"
        items={[{ lable: "Genrs" }, { lable: "Populars" }]}
      ></FooterSection>

      <FooterSection
        title="Support"
        items={[
          { lable: "Contact Us" }
        ]}
      ></FooterSection>
      
      <FooterSection
      title="Connect with Us"
        items={[
          { lable: "Connect with Us" }
        ]}
      ></FooterSection>
    </footer>
  );
}
