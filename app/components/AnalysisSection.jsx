// components/AnalysisSection.tsx
import { Check, X } from "lucide-react";

export default function AnalysisSection() {
  return (
    <section className="bg-[#EDEBEC] py-16 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-12">
          L’analyse professionnelle 12 saisons est-elle faite pour vous?
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* NON SI */}
          <div className="bg-[#EAD7DD] rounded-2xl shadow-md p-12 flex flex-col items-center ">
            <div  className="flex flex-col flex-row items-center w-full">
              <div className="w-18 h-18 bg-white rounded-full flex items-center justify-center mb-4 mr-4">
                <X className="w-10 h-10 text-gray-800" />
              </div>
              <h3 className="text-2xl font-semibold text-gray-800 mb-3">
                NON SI...
              </h3>
            </div>
           
            <ul className="space-y-2 text-gray-700">
              <li>Le test gratuit vous déjà donné une réponse claire.</li>
              <li>Vous appliquez facilement vos couleurs seule.</li>
              <li>Vous n’avez pas besoin d’accompagnement personnalisé.</li>
            </ul>
          </div>

          {/* OUI SI */}
          <div className="bg-[#DBB9C4] rounded-2xl shadow-md p-12 flex flex-col items-center text-center">
             <div  className="flex flex-col flex-row items-center w-full">
                <div className="w-18 h-18 bg-white rounded-full flex items-center justify-center mb-4 mr-4">
                  <Check className="w-12 h-12 text-gray-800" />
                </div>
                <h3 className="text-2xl font-semibold text-gray-800 mb-3">
                  OUI SI...
                </h3>
             </div>
          
            <ul className="space-y-2 text-gray-700">
              <li>Vous voulez un regard professionnel pour confirmer votre diagnostic.</li>
              <li>Vous souhaitez une analyse 12 saisons en ligne, fiable et détaillée.</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
