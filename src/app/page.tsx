import { Suspense } from "react";
import Newsletter from "../components/Newsletter";

import Hero from "../components/Hero";
import AboutSection from "../components/AboutSection";
import FeaturedProperties from "../components/FeaturedProperties";
import FeaturedAgents from "../components/FeaturedAgents";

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
        <Newsletter />
      </Suspense>

      <Suspense
        fallback={
          <div className="py-20 text-center">
            Indlæser medarbejdere...
          </div>
        }
      >
        <FeaturedAgents />
      </Suspense>

    </main>
  );
}