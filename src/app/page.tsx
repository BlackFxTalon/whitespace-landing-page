import { Apps } from "@/sections/Apps/Apps";
import { Cta } from "@/sections/Cta/Cta";
import { Customize } from "@/sections/Customize/Customize";
import { Footer } from "@/sections/Footer/Footer";
import { Header } from "@/sections/Header/Header";
import { Hero } from "@/sections/Hero/Hero";
import { Pricing } from "@/sections/Pricing/Pricing";
import { Sponsors } from "@/sections/Sponsors/Sponsors";
import { Testimonials } from "@/sections/Testimonials/Testimonials";
import { UseAsExtension } from "@/sections/UseAsExtension/UseAsExtension";
import { WorkManagement } from "@/sections/WorkManagement/WorkManagement";
import { YourData } from "@/sections/YourData/YourData";
import { YourWork } from "@/sections/YourWork/YourWork";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <WorkManagement />
        <UseAsExtension />
        <Customize />
        <Pricing />
        <YourWork />
        <YourData />
        <Sponsors />
        <Apps />
        <Testimonials />
        <Cta />
      </main>
      <Footer />
    </>
  );
}
