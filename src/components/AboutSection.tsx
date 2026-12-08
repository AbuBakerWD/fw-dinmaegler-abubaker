import Image from "next/image";
import {
  House,
  UsersRound,
  KeyRound,
} from "lucide-react";

export default function AboutSection() {
  return (
    <section className="bg-white px-5 py-20">

      <div className="mx-auto max-w-6xl">

        <div className="grid items-center gap-12 md:grid-cols-2">

          <div className="relative min-h-[350px] overflow-hidden">

            <Image
              src="/images/family-large.jpg"
              alt="Familie i deres nye hjem"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />

          </div>

          <div>

            <h2 className="mb-6 text-3xl font-bold leading-tight text-[#162a41] md:text-4xl">
              Vi har fulgt danskerne hjem
            </h2>

            <h3 className="mb-5 text-lg font-semibold">
              Din bolig. Din fremtid. Din Mægler.
            </h3>

            <p className="mb-5 leading-8 text-gray-600">
              Hos Din Mægler hjælper vi dig med at
              finde den bolig, der passer til dine
              behov og ønsker.
            </p>

            <p className="leading-8 text-gray-600">
              Vores ejendomsmæglere står klar til
              at rådgive dig gennem hele processen,
              uanset om du skal købe eller sælge
              din bolig.
            </p>

          </div>

        </div>

        <div className="mt-16 grid gap-8 border-t border-gray-200 pt-12 md:grid-cols-3">

          <div className="flex gap-4">

            <House
              size={42}
              className="shrink-0 text-[#162a41]"
            />

            <div>
              <h3 className="mb-2 font-bold">
                Boliger til salg
              </h3>

              <p className="text-sm leading-6 text-gray-600">
                Find din næste drømmebolig blandt
                vores mange boliger.
              </p>
            </div>

          </div>

          <div className="flex gap-4">

            <UsersRound
              size={42}
              className="shrink-0 text-[#162a41]"
            />

            <div>
              <h3 className="mb-2 font-bold">
                Engagerede mæglere
              </h3>

              <p className="text-sm leading-6 text-gray-600">
                Få professionel rådgivning fra
                vores medarbejdere.
              </p>
            </div>

          </div>

          <div className="flex gap-4">

            <KeyRound
              size={42}
              className="shrink-0 text-[#162a41]"
            />

            <div>
              <h3 className="mb-2 font-bold">
                Tryg bolighandel
              </h3>

              <p className="text-sm leading-6 text-gray-600">
                Vi hjælper dig gennem hele
                din bolighandel.
              </p>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}