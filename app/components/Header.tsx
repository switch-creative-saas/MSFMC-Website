"use client"
import Link from "next/link"
import Image from "next/image"
import { useState, useEffect } from "react"
import { Menu, X } from "lucide-react"
import LiveStreamButton from "./LiveStreamButton"
import { usePathname } from "next/navigation"

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const pathname = usePathname()
  const isHomePage = pathname === "/"

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY > 100
      setIsScrolled(scrolled)
    }

    // Only add scroll listener on homepage
    if (isHomePage) {
      window.addEventListener("scroll", handleScroll)
      return () => window.removeEventListener("scroll", handleScroll)
    } else {
      // Reset scroll state for non-homepage
      setIsScrolled(true)
    }
  }, [isHomePage])

  // Close mobile menu when clicking a link
  const handleLinkClick = () => {
    setIsMenuOpen(false)
  }

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement
      if (isMenuOpen && !target.closest("nav")) {
        setIsMenuOpen(false)
      }
    }

    if (isMenuOpen) {
      document.addEventListener("click", handleClickOutside)
      return () => document.removeEventListener("click", handleClickOutside)
    }
  }, [isMenuOpen])

  return (
    <header
      className={`transition-all duration-500 ${
        isHomePage
          ? `fixed top-0 left-0 right-0 z-50 ${isScrolled ? "bg-red-700 shadow-lg" : "bg-transparent"}`
          : "bg-red-700 shadow-lg relative"
      } text-white`}
    >
      <nav className="max-w-6xl mx-auto px-4 md:px-6 py-4">
        <div className="flex justify-between items-center">
          <Link href="/" className="flex items-center" onClick={handleLinkClick}>
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/church-X6W7ZEoSWHNG4vPIo4rvBzmuHRtfl7.png"
              alt="Mountain of Solution Faith and Miracle Center Logo"
              width={180}
              height={120}
              className={`transition-all duration-300 ${isHomePage && !isScrolled ? "max-h-20" : "max-h-16"} w-auto`}
              priority
            />
          </Link>
          <div className="hidden md:flex items-center space-x-6">
            <ul className="flex space-x-6 text-lg">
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
                <Link href="/resources" className="hover:text-yellow-400 transition duration-300">
                  Resources
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-yellow-400 transition duration-300">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/give" className="hover:text-yellow-400 transition duration-300">
                  Give
                </Link>
              </li>
            </ul>
            <LiveStreamButton variant="secondary" />
          </div>
          <button
            className="md:hidden z-50 relative"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu with improved styling and functionality */}
        <div
          className={`md:hidden transition-all duration-300 ease-in-out ${
            isMenuOpen ? "max-h-96 opacity-100 mt-4" : "max-h-0 opacity-0 overflow-hidden"
          }`}
        >
          <div className="bg-red-800/95 backdrop-blur-sm rounded-lg p-4 shadow-lg">
            <ul className="flex flex-col space-y-3 text-lg">
              <li>
                <Link
                  href="/"
                  className="block hover:text-yellow-400 transition duration-300 py-2 px-3 rounded hover:bg-red-700/50"
                  onClick={handleLinkClick}
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="block hover:text-yellow-400 transition duration-300 py-2 px-3 rounded hover:bg-red-700/50"
                  onClick={handleLinkClick}
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/sermons"
                  className="block hover:text-yellow-400 transition duration-300 py-2 px-3 rounded hover:bg-red-700/50"
                  onClick={handleLinkClick}
                >
                  Sermons
                </Link>
              </li>
              <li>
                <Link
                  href="/resources"
                  className="block hover:text-yellow-400 transition duration-300 py-2 px-3 rounded hover:bg-red-700/50"
                  onClick={handleLinkClick}
                >
                  Resources
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="block hover:text-yellow-400 transition duration-300 py-2 px-3 rounded hover:bg-red-700/50"
                  onClick={handleLinkClick}
                >
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  href="/give"
                  className="block hover:text-yellow-400 transition duration-300 py-2 px-3 rounded hover:bg-red-700/50"
                  onClick={handleLinkClick}
                >
                  Give
                </Link>
              </li>
            </ul>
            <div className="mt-4 pt-3 border-t border-red-600/30">
              <div onClick={handleLinkClick}>
                <LiveStreamButton variant="secondary" />
              </div>
            </div>
          </div>
        </div>
      </nav>
    </header>
  )
}
