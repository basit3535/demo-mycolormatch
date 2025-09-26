import { Montserrat } from 'next/font/google'

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['400','500','600','700'], // choose the weights you need
  variable: '--font-montserrat'     // CSS variable for Tailwind
})

export default function Footer() {
  return (
    <footer className={`${montserrat.variable} font-montserrat bg-white text-black`}>
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
        {/* Contact & Confidence */}
        <div>
          <h3 className="font-semibold mb-4 text-lg">Contact & Confidence</h3>
          <ul className="space-y-2">
            <li>
              <a href="#" className="hover:underline underline">Me Contacter</a>
            </li>
            <li>
              <a href="#" className="hover:underline underline">Avis Clients</a>
            </li>
          </ul>
        </div>

        {/* Outils Gratuits */}
        <div>
          <h3 className="font-semibold mb-4 text-lg">Outils Gratuits</h3>
          <ul className="space-y-2">
            <li>
              <a href="#" className="hover:underline underline">Test colorimétrie gratuit</a>
            </li>
            <li>
              <a href="#" className="hover:underline underline">Cabine d’essayage des 12 saisons</a>
            </li>
          </ul>
        </div>

        {/* Analyses Professionnelles */}
        <div>
          <h3 className="font-semibold mb-4 text-lg">Analyses Professionnelles</h3>
          <ul className="space-y-2">
            <li>
              <a href="#" className="hover:underline underline">Colorimétrie en ligne (12 saisons)</a>
            </li>
            <li>
              <a href="#" className="hover:underline underline">Colorimétrie à Paris</a>
            </li>
          </ul>
        </div>

        {/* Nuanciers Colorimétrie */}
        <div>
          <h3 className="font-semibold mb-4 text-lg">Nuanciers Colorimetrie</h3>
          <ul className="space-y-2">
            <li>
              <a href="#" className="hover:underline underline">Nuanciers 12 saisons: Automne doux</a>
            </li>
            <li>
              <a href="#" className="hover:underline underline">12 lignes</a>
            </li>
            <li className="pt-2 font-semibold">Nuanciers 4 saisons:</li>
            <li>
              <a href="#" className="hover:underline underline block">été</a>
              <a href="#" className="hover:underline underline block">hiver</a>
              <a href="#" className="hover:underline underline block">printemps</a>
              <a href="#" className="hover:underline underline block">automne</a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-[#231F20] text-gray-300">
        <div className="max-w-7xl mx-auto px-6 py-4 text-sm">
            <div className="flex flex-col md:flex-row items-center justify-between text-lg">
                <div className="flex space-x-4 mb-2 md:mb-0">
                    <a href="#" className="hover:underline underline">CGV</a>
                    <a href="#" className="hover:underline underline">Politique de confidentialité</a>
                    <a href="#" className="hover:underline underline">Mentions Légales</a>
                </div>

                <div className="flex items-center space-x-4">
                    <a href="#" aria-label="LinkedIn">
                    <svg
                        className="w-5 h-5 fill-gray-300 hover:fill-white"
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                    >
                        <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8h4V24h-4V8zM8 8h3.6v2.1h.05c.5-.95 1.7-2.1 3.5-2.1 3.7 0 4.4 2.4 4.4 5.5V24h-4v-7.8c0-1.9-.03-4.3-2.6-4.3-2.6 0-3 2-3 4.1V24h-4V8z" />
                    </svg>
                    </a>
                </div>
            </div>
          
            <div className="mt-4">
                <p>© 2024-2025 My Color Match. Tous droits réservés.</p>
            </div>
        </div>
        
      </div>
    </footer>
  );
}
