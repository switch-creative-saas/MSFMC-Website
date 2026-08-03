import Link from "next/link"
import { Facebook, Twitter, Instagram, Youtube } from "lucide-react"

export default function Footer() {
  // Variable for the agency website link
  const agencyWebsite = "https://alienagency.dev"

  return (
    <footer className="bg-red-800 text-white py-12">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <h3 className="text-2xl font-bold mb-6">Mountain of Solution Faith and Miracle Centre</h3>
            <p className="text-lg">City of Refuge Headquarters, Worldwide</p>
          </div>
          <div>
            <h4 className="text-xl font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li>
                <Link href="/" className="hover:text-yellow-400 transition duration-300">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-yellow-400 transition duration-300">
                  About
                </Link>
              </li>
              <li>
                <Link href="/sermons" className="hover:text-yellow-400 transition duration-300">
                  Sermons
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-yellow-400 transition duration-300">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-xl font-semibold mb-6">Contact Us</h4>
            <p className="mb-2">Plot A50L, Dawaki Hill-Side Estate, Opposite Gwarimpa Bus-Stop, Abuja, Nigeria.</p>
            <p className="mb-2">Phone: (+234) 808 457 0486</p>
            <p>Email: mosmiraclecenter@gmail.com</p>
          </div>
        </div>
        <div className="mt-12 flex flex-col md:flex-row justify-between items-center border-t border-red-700 pt-8">
          <p className="mb-4 md:mb-0 text-sm">
            &copy; 2026 Mountain of Solution Faith and Miracle Centre. All rights reserved. <br />
            <span className="text-yellow-200">
              Created by{" "}
              <a
                href="https://fredrickakojuru.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-yellow-400"
              >
                AlienAgency.dev
              </a>
            </span>
          </p>
          <div className="flex space-x-6">
            <a
              href="https://www.facebook.com/share/1JsS1GcJFR/?mibextid=wwXIfr"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
            >
              <Facebook className="w-6 h-6 hover:text-yellow-400 transition duration-300" />
            </a>
            <a href="https://x.com/mount_solution?s=21" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
              <Twitter className="w-6 h-6 hover:text-yellow-400 transition duration-300" />
            </a>
            <a
              href="https://www.instagram.com/mountain_solution?igsh=MTFvYWJ1Mmp1b3liaQ%3D%3D&utm_source=qr"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <Instagram className="w-6 h-6 hover:text-yellow-400 transition duration-300" />
            </a>
            <a
              href="https://youtube.com/@solution_tv?si=YxgDvmre-GqnfMIo"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
            >
              <Youtube className="w-6 h-6 hover:text-yellow-400 transition duration-300" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
