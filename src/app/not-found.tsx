import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-[550px] items-center justify-center bg-[#f5f5f7] px-5 py-20">

      <div className="max-w-xl text-center">

        <h1 className="text-[100px] font-bold leading-none text-[#17283e] md:text-[150px]">
          404
        </h1>

        <h2 className="mt-6 text-3xl font-bold text-[#17283e]">
          Hov! Siden blev ikke fundet
        </h2>

        <p className="mt-5 leading-7 text-slate-600">
          Den side, du leder efter, findes desværre ikke.
          Du kan gå tilbage til forsiden og finde din
          næste drømmebolig.
        </p>

        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-3 bg-[#17283e] px-8 py-4 text-white transition hover:bg-[#263d55]"
        >
          <ArrowLeft size={20} />
          Tilbage til forsiden
        </Link>

      </div>

    </main>
  );
}