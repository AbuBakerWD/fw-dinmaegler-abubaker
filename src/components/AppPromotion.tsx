import Image from "next/image";
import { Smartphone, Apple } from "lucide-react";

export default function AppPromotion() {
  return (
    <section className="overflow-hidden bg-[#17283e] text-white">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pt-16 md:grid-cols-2">

        {/* Left content */}
        <div className="pb-10 md:pb-16">
          <h2 className="mb-6 text-3xl font-bold leading-tight md:text-4xl">
            Hold dig opdateret på
            boligmarkedet med vores app
          </h2>

          <p className="mb-8 max-w-lg leading-7 text-slate-200">
            Find din drømmebolig, gem dine favoritter og
            hold dig opdateret på de nyeste boliger.
            Med Din Mæglers app har du boligmarkedet
            lige ved hånden.
          </p>

          {/* App store placeholders */}
          <div className="flex flex-wrap gap-4">

            <div className="flex items-center gap-3 bg-white px-5 py-3 text-[#17283e]">
              <Apple size={25} />

              <div>
                <span className="block text-xs">
                  Kommer snart
                </span>

                <span className="font-semibold">
                  App Store
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3 border border-white px-5 py-3">
              <Smartphone size={25} />

              <div>
                <span className="block text-xs">
                  Kommer snart
                </span>

                <span className="font-semibold">
                  Google Play
                </span>
              </div>
            </div>

          </div>
        </div>

        {/* Right mobile images */}
        <div className="relative flex min-h-[320px] items-end justify-center gap-4">

          <Image
            src="/images/app-screen-1-small.png"
            alt="Din Mægler app boligoversigt"
            width={220}
            height={440}
            className="h-auto w-[42%] max-w-[220px] object-contain"
          />

          <Image
            src="/images/app-screen-2-large.png"
            alt="Din Mægler app boligdetaljer"
            width={260}
            height={520}
            className="h-auto w-[48%] max-w-[260px] object-contain"
          />

        </div>

      </div>
    </section>
  );
}