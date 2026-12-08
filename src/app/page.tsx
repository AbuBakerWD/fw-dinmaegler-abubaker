import { Suspense } from "react";

import Hero from "../components/Hero";
import AboutSection from "../components/AboutSection";
import FeaturedProperties from "../components/FeaturedProperties";

export default function Home() {
  return (
    <main>

      <Hero />

      <AboutSection />

      <Suspense
        fallback={
          <div className="bg-[#f5f5f7] py-20 text-center">
            Indlæser udvalgte boliger...
          </div>
        }
      >
        <FeaturedProperties />
      </Suspense>

    </main>
  );
}