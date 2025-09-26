"use client";

import Link from "next/link";
import Image from "next/image";
export default function Hero() {
  return (
  <section className="hero relative flex flex-col items-center justify-center text-center px-6 py-20 md:py-28 letter-spacing">
  {/* Left cube */}
  <Image
    src="/hollow-cube.png"
    alt="Decorative cube"
    width={200}
    height={200}
    className="absolute top-1/2 left-3 -translate-y-1/2"
  />

  {/* Right cube */}
  <Image
    src="/hollow-cube.png"
    alt="Decorative cube"
    width={200}
    height={200}
    className="absolute top-2/3 right-10 -translate-y-1/2"
  />
      <h1 className="text-3xl md:text-5xl font-bold text-gray-900 max-w-3xl leading-tight">
        Rayonnez en portant les couleurs faites pour vous
      </h1>

      <p className="mt-6 max-w-2xl text-gray-600 text-sm md:text-base">
        La colorimétrie est un indispensable et c’est pour ça j’ai décidé de la rendre accessible à toutes :
        test gratuit 12 saisons en ligne avec photo en quelques clics ou analyse professionnelle sous 72h
        avec palette complète, nuanciers, suivi WhatsApp et explications de A à Z.
      </p>

      <div className="mt-8 flex flex-col md gap-4 items-center">
        <Link
          href="#"
          className="inline-block border-2 border-[#3B252C] bg-[#3B252C] text-white hover:bg-[#3B252C]/90 text-white rounded-md px-3 py-2  text-sm md:text-base  transition"
        >
          Commencer le test gratuit
        </Link>

        <Link
          href="#"
          className="inline-block border-2 border-[#3B252C] rounded-md px-3 py-2 text-sm md:text-base bg-white text-[#3B252C] hover:bg-[#3B252C] hover:text-white transition "
        >
          Demander votre analyse professionnelle 12 saisons
        </Link>
      </div>
    </section>
  );
}
