"use client"

import type React from "react"
import Image from "next/image"
import Link from "next/link"
import useEmblaCarousel from "embla-carousel-react"
import Autoplay from "embla-carousel-autoplay"
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import YouTubeEmbed from "@/components/YouTubeEmbed"
import ScrollReveal from "@/components/ScrollReveal"
import {
  CalendarDays,
  MapPin,
  Clock,
  Users,
  Music,
  ChevronLeft,
  ChevronRight,
  Play,
  Star,
  Heart,
  ArrowRight,
} from "lucide-react"
import { useState, useEffect, useRef } from "react"

export type HomeWeeklyActivity = {
  day: string
  activityName: string
  time: string
  frequency?: string
  description?: string
  isOnline?: boolean
}

export type HomeTestimony = {
  name: string
  title: string
  story: string
  rating?: number
}

export type HomeSermon = {
  title?: string
  preacher?: string
  date?: string
  description?: string
  youtubeUrl?: string
}

export type HomeHeroSlider = {
  slides?: {
    image?: { asset?: { url?: string } }
    heading?: string
    subheading?: string
    buttonText?: string
    buttonLink?: string
  }[]
}

type WeeklyActivityItem = {
  time: string
  name: string
  frequency?: string
}

type WeeklyActivityGroup = {
  day: string
  gradient: string
  activities: WeeklyActivityItem[]
}

const ministries = [
  {
    title: "Youth Fellowship",
    icon: Users,
    description: "Empowering the next generation with faith and purpose",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Youth%20Fellowship.jpg-x9AjOE40f7YhDooboL2O2CRk1h2fzb.jpeg",
    link: "/ministries/youth-fellowship",
    color: "from-blue-500 to-blue-600",
  },
  {
    title: "Men Fellowship",
    icon: Users,
    description: "Bringing Men closer to God",
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/men%20fellowship.jpg-2KEhwiJvTZbab8j4KUzuoYsqP0stsH.jpeg",
    link: "/ministries/men-fellowship",
    color: "from-green-500 to-green-600",
  },
  {
    title: "Virtuous Women Fellowship",
    icon: Users,
    description: "Empowering women through faith and fellowship",
    image: "/placeholder.jpg",
    link: "/ministries/women-fellowship",
    color: "from-pink-500 to-pink-600",
  },
  {
    title: "Children's Church",
    icon: Users,
    description: "Nurturing young hearts in faith and love",
    image: "/placeholder.jpg",
    link: "/ministries/childrens-church",
    color: "from-yellow-500 to-yellow-600",
  },
  {
    title: "Solution Gospel Choir",
    icon: Music,
    description: "Lifting hearts through spirit-filled worship",
    image: "/placeholder.jpg",
    link: "/ministries/solution-gospel-choir",
    color: "from-purple-500 to-purple-600",
  },
]

const defaultWeeklyActivities: WeeklyActivityGroup[] = [
  {
    day: "Sunday",
    gradient: "from-blue-500 to-blue-600",
    activities: [
      { time: "9:00 AM", name: "Holy Communion Service", frequency: "1st Sunday" },
      { time: "9:00 AM", name: "Sunday Worship Service" },
    ],
  },
  {
    day: "Monday",
    gradient: "from-purple-500 to-purple-600",
    activities: [{ time: "3:50 PM - 5:00PM", name: "Double Anointing Online Program" }],
  },
  {
    day: "Wednesday",
    gradient: "from-green-500 to-green-600",
    activities: [
      { time: "9:00 AM", name: "Covenant Thanksgiving Service", frequency: "1st Wednesday" },
      { time: "9:00 AM", name: "Deliverance and Testimony Service" },
    ],
  },
  {
    day: "Friday",
    gradient: "from-orange-500 to-orange-600",
    activities: [{ time: "9:00 AM", name: "Prophetic and Counselling Service" }],
  },
]

const defaultTestimonials = [
  {
    name: "Elder & Mrs. O. Erewa",
    title: "The Miracle of New Life",
    story:
      "After years of waiting for the fruit of the womb, we received a prophetic word from Prophets Adenuga Twins that God would visit us within three years. Despite our age, we held onto this promise with unwavering faith. In 2019, the impossible happened—my wife became pregnant! Today, we are blessed with a beautiful daughter, living proof that with God, all things are possible.",
    rating: 5,
  },
  {
    name: "Bayo D.",
    title: "Freedom Against All Odds",
    story:
      "I was unjustly arrested, detained and imprisoned shortly after arriving in Texas, USA. When all human efforts failed, a friend connected me to Prophets Adenuga Twins. After they prayed for me and gave me specific prayer assignments, what seemed impossible happened—I was miraculously released from prison! Today, I'm not only free but thriving in America.",
    rating: 5,
  },
  {
    name: "Sister E. Oboh",
    title: "From Heartbreak to Divine Connection",
    story:
      "After multiple failed relationships left me broken and depressed, I found Mountain of Solution, Faith and Miracle Centre. The Prophets Adenuga Twins prophesied that my God-ordained husband would come from America by October 2020. I followed their prayer instructions faithfully, and right on time, God connected me with my husband from the USA!",
    rating: 5,
  },
]

const dayGradients: Record<string, string> = {
  Sunday: "from-blue-500 to-blue-600",
  Monday: "from-purple-500 to-purple-600",
  Tuesday: "from-sky-500 to-sky-600",
  Wednesday: "from-green-500 to-green-600",
  Thursday: "from-teal-500 to-teal-600",
  Friday: "from-orange-500 to-orange-600",
  Saturday: "from-pink-500 to-pink-600",
}

const dayOrderMap: Record<string, number> = {
  Sunday: 0,
  Monday: 1,
  Tuesday: 2,
  Wednesday: 3,
  Thursday: 4,
  Friday: 5,
  Saturday: 6,
}

const groupWeeklyActivities = (activities?: HomeWeeklyActivity[]): WeeklyActivityGroup[] => {
  if (!activities?.length) {
    return defaultWeeklyActivities
  }

  const grouped = activities.reduce<Record<string, WeeklyActivityItem[]>>((acc, activity) => {
    if (!activity.day || !activity.activityName) {
      return acc
    }

    acc[activity.day] ||= []
    acc[activity.day].push({
      time: activity.time,
      name: activity.activityName,
      frequency: activity.frequency,
    })
    return acc
  }, {})

  return Object.keys(grouped)
    .sort((a, b) => (dayOrderMap[a] ?? 99) - (dayOrderMap[b] ?? 99))
    .map((day) => ({
      day,
      gradient: dayGradients[day] || "from-red-500 to-red-600",
      activities: grouped[day].sort((a, b) => {
        const timeCompare = a.time.localeCompare(b.time)
        if (timeCompare !== 0) {
          return timeCompare
        }

        if (a.frequency && !b.frequency) {
          return -1
        }

        if (!a.frequency && b.frequency) {
          return 1
        }

        return a.name.localeCompare(b.name)
      }),
    }))
}

const getYouTubeEmbedUrl = (url?: string) => {
  if (!url) {
    return "https://www.youtube.com/embed/Ov5c67EuBoc?si=fwLOfz1I1dlGhkJy"
  }

  const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&?/]+)/)
  return match ? `https://www.youtube.com/embed/${match[1]}` : url
}

const getHeroSlides = (heroSlider?: HomeHeroSlider | null) => {
  if (!heroSlider?.slides?.length) {
    return heroSlides
  }

  const slides = heroSlider.slides
    .filter((slide) => slide.image?.asset?.url && slide.heading)
    .map((slide) => ({
      image: slide.image?.asset?.url || "/placeholder.jpg",
      title: slide.heading || "",
      subtitle: slide.subheading || "",
      cta: {
        text: slide.buttonText || "Discover Our Story",
        link: slide.buttonLink || "/about",
      },
    }))

  return slides.length ? slides : heroSlides
}

// Modern animated slider with progressive design
const ModernSlider = ({ slides }: { slides: any[] }) => {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isLoaded, setIsLoaded] = useState(false)
  const ref = useRef<HTMLElement>(null)
  const shouldReduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  })
  const imageY = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? ["0%", "0%"] : ["0%", "15%"])
  const textOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  const textY = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? ["0%", "0%"] : ["0%", "30%"])

  useEffect(() => {
    setIsLoaded(true)
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1))
    }, 6000)
    return () => clearInterval(interval)
  }, [slides.length])

  const goToNextSlide = () => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1))
  }

  const goToPrevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1))
  }

  return (
    <section ref={ref} className="relative h-screen w-full overflow-hidden" aria-label="Church Hero Slideshow">
      {/* Light red overlay for better text readability */}
      <div className="absolute inset-0 bg-gradient-to-br from-red-900/30 via-red-800/25 to-red-700/20 z-10" />

      {/* Slides with modern transitions - Full screen */}
      <motion.div style={{ y: imageY }} className="absolute inset-0">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-all duration-1000 ease-out ${
              index === currentSlide ? "opacity-100 scale-100 z-5" : "opacity-0 scale-105 z-0"
            }`}
          >
            <Image
              src={slide.image || "/placeholder.svg"}
              alt={`${slide.title} - Mountain of Solution Faith and Miracle Centre`}
              fill
              className="object-cover"
              priority={index === 0}
              sizes="100vw"
              quality={85}
            />
          </div>
        ))}
      </motion.div>

      {/* Modern content overlay - Responsive centered content */}
      <motion.div
        style={{ opacity: textOpacity, y: textY }}
        className="absolute inset-0 z-20 flex items-center justify-center pt-16 sm:pt-20"
      >
        <div
          className={`text-center text-white w-full max-w-6xl mx-auto px-4 md:px-6 ${
            isLoaded ? "animate-fade-in" : "opacity-0"
          }`}
        >
          <div className="mb-6 sm:mb-8 lg:mb-10">
            {/* Responsive heading with optimized font sizes */}
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-4 sm:mb-6 lg:mb-8 leading-tight px-2">
              <span className="bg-gradient-to-r from-white via-yellow-100 to-white bg-clip-text text-transparent drop-shadow-2xl">
                {slides[currentSlide]?.title}
              </span>
            </h1>
            {/* Responsive subtitle */}
            <p className="text-sm sm:text-base md:text-lg lg:text-xl mb-6 sm:mb-8 lg:mb-10 text-white max-w-5xl mx-auto leading-relaxed drop-shadow-lg px-4">
              {slides[currentSlide]?.subtitle}
            </p>
            {slides[currentSlide]?.eventDate && (
              <div className="glass rounded-2xl sm:rounded-3xl p-3 sm:p-4 lg:p-6 mb-6 sm:mb-8 lg:mb-10 inline-block mx-4">
                <p className="text-lg sm:text-xl font-semibold text-yellow-300">
                  📅 {slides[currentSlide].eventDate}
                </p>
              </div>
            )}
          </div>

          {/* Responsive buttons */}
          <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4 lg:gap-6 items-center px-4">
            <Link
              href={slides[currentSlide]?.cta.link || "/about"}
              className="group btn-modern bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white px-6 sm:px-8 lg:px-12 py-3 sm:py-4 lg:py-6 rounded-xl sm:rounded-2xl text-sm sm:text-base lg:text-xl font-semibold shadow-modern hover:shadow-glow transition-all duration-300 flex items-center gap-2 lg:gap-3 w-full sm:w-auto"
              aria-label={`${slides[currentSlide]?.cta.text} - Learn more about our church`}
            >
              {slides[currentSlide]?.cta.text}
              <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/contact"
              className="group glass text-white px-6 sm:px-8 lg:px-12 py-3 sm:py-4 lg:py-6 rounded-xl sm:rounded-2xl text-sm sm:text-base lg:text-xl font-semibold hover:bg-white/20 transition-all duration-300 flex items-center gap-2 lg:gap-3 w-full sm:w-auto"
              aria-label="Contact Mountain of Solution Faith and Miracle Centre"
            >
              Contact Us
              <Heart className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 group-hover:scale-110 transition-transform" />
            </Link>
          </div>
        </div>
      </motion.div>

      {/* Responsive navigation buttons */}
      <button
        onClick={goToPrevSlide}
        className="absolute left-2 sm:left-4 lg:left-8 top-1/2 -translate-y-1/2 z-30 glass hover:bg-white/20 p-2 sm:p-3 lg:p-4 rounded-full transition-all duration-300 hover:scale-110"
        aria-label="Previous slide"
      >
        <ChevronLeft className="h-4 w-4 sm:h-6 sm:w-6 lg:h-8 lg:w-8 text-white" />
      </button>
      <button
        onClick={goToNextSlide}
        className="absolute right-2 sm:right-4 lg:right-8 top-1/2 -translate-y-1/2 z-30 glass hover:bg-white/20 p-2 sm:p-3 lg:p-4 rounded-full transition-all duration-300 hover:scale-110"
        aria-label="Next slide"
      >
        <ChevronRight className="h-4 w-4 sm:h-6 sm:w-6 lg:h-8 lg:w-8 text-white" />
      </button>

      {/* Responsive dots indicator */}
      <div className="absolute bottom-6 sm:bottom-8 lg:bottom-12 left-0 right-0 z-30 flex justify-center gap-2 sm:gap-3 lg:gap-4">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-2 h-2 sm:w-3 sm:h-3 lg:w-4 lg:h-4 rounded-full transition-all duration-300 ${
              index === currentSlide ? "bg-white scale-125 shadow-glow" : "bg-white/50 hover:bg-white/75"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Responsive floating elements */}
      <div className="absolute top-20 sm:top-24 lg:top-32 left-4 sm:left-8 lg:left-16 w-12 h-12 sm:w-16 sm:h-16 lg:w-24 lg:h-24 bg-yellow-400/20 rounded-full animate-float z-15" />
      <div
        className="absolute bottom-24 sm:bottom-32 lg:bottom-40 right-6 sm:right-12 lg:right-20 w-10 h-10 sm:w-14 sm:h-14 lg:w-20 lg:h-20 bg-white/10 rounded-full animate-float"
        style={{ animationDelay: "1s" }}
      />
      <div
        className="absolute top-1/3 right-8 sm:right-16 lg:right-32 w-8 h-8 sm:w-12 sm:h-12 lg:w-16 lg:h-16 bg-red-300/20 rounded-full animate-float"
        style={{ animationDelay: "2s" }}
      />

      {/* Responsive scroll indicator */}
      <div className="absolute bottom-4 sm:bottom-6 lg:bottom-8 left-1/2 -translate-x-1/2 z-30 animate-bounce">
        <div className="w-4 h-6 sm:w-5 sm:h-8 lg:w-6 lg:h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-0.5 h-2 sm:w-1 sm:h-2 lg:w-1 lg:h-3 bg-white/70 rounded-full mt-1 sm:mt-1.5 lg:mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  )
}

// Scroll reveal hook
const useScrollReveal = () => {
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [])

  return [ref, isVisible] as const
}

// Modern animated card component
const AnimatedCard = ({
  children,
  delay = 0,
  className = "",
}: { children: React.ReactNode; delay?: number; className?: string }) => {
  const [ref, isVisible] = useScrollReveal()

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}

const MinistriesCarousel = () => {
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([])
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start" }, [Autoplay({ delay: 3000 })])

  useEffect(() => {
    if (!emblaApi) {
      return
    }

    const updateSelection = () => {
      setSelectedIndex(emblaApi.selectedScrollSnap())
    }

    setScrollSnaps(emblaApi.scrollSnapList())
    updateSelection()
    emblaApi.on("select", updateSelection)
    emblaApi.on("reInit", updateSelection)

    return () => {
      emblaApi.off("select", updateSelection)
      emblaApi.off("reInit", updateSelection)
    }
  }, [emblaApi])

  const scrollPrev = () => emblaApi?.scrollPrev()
  const scrollNext = () => emblaApi?.scrollNext()
  const scrollTo = (index: number) => emblaApi?.scrollTo(index)

  return (
    <div className="relative">
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex gap-6">
          {ministries.map((ministry, index) => (
            <div key={ministry.title} className="w-72 md:w-80 flex-shrink-0">
              <ScrollReveal delay={index * 0.1}>
                <Link href={ministry.link}>
                  <Card className="overflow-hidden h-full card-hover shadow-modern hover:shadow-glow transition-all duration-500 group border-0">
                    <div className="relative h-40 sm:h-48 overflow-hidden">
                      <Image
                        src={ministry.image || "/placeholder.svg"}
                        alt={`${ministry.title} - Mountain of Solution Faith and Miracle Centre Ministry`}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-700"
                        sizes="(max-width: 768px) 18rem, 20rem"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 right-3 sm:right-4">
                        <div
                          className={`inline-flex items-center gap-2 bg-gradient-to-r ${ministry.color} text-white px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-medium`}
                        >
                          <ministry.icon className="w-3 h-3 sm:w-4 sm:h-4" aria-hidden="true" />
                          Ministry
                        </div>
                      </div>
                    </div>
                    <CardHeader className="pb-2 p-4">
                      <CardTitle className="text-lg font-semibold text-gray-800 group-hover:text-red-600 transition-colors">
                        {ministry.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-4 pt-0">
                      <CardDescription className="text-gray-600 leading-relaxed text-sm">
                        {ministry.description}
                      </CardDescription>
                      <div className="mt-3 sm:mt-4 flex items-center text-red-600 font-medium group-hover:gap-2 transition-all text-sm">
                        Learn More
                        <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              </ScrollReveal>
            </div>
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={scrollPrev}
        className="absolute left-0 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/90 p-3 shadow-modern hover:shadow-glow transition-all"
        aria-label="Previous ministry"
      >
        <ChevronLeft className="h-5 w-5 text-red-600" aria-hidden="true" />
      </button>
      <button
        type="button"
        onClick={scrollNext}
        className="absolute right-0 top-1/2 z-10 translate-x-1/2 -translate-y-1/2 rounded-full bg-white/90 p-3 shadow-modern hover:shadow-glow transition-all"
        aria-label="Next ministry"
      >
        <ChevronRight className="h-5 w-5 text-red-600" aria-hidden="true" />
      </button>

      <div className="mt-6 flex justify-center gap-2">
        {scrollSnaps.map((_, index) => (
          <button
            key={index}
            type="button"
            onClick={() => scrollTo(index)}
            className={`h-2.5 w-2.5 rounded-full transition-all ${
              index === selectedIndex ? "bg-red-600 scale-125" : "bg-red-200 hover:bg-red-300"
            }`}
            aria-label={`Go to ministry slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  )
}

const heroSlides = [
  {
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/slide%201.jpg-E1mOUFPZ895QG1vxRxSMSWBzf4X7z0.jpeg",
    title: "Welcome to Mountain of Solution Faith and Miracle Centre",
    subtitle: "City of Refuge Headquarters, Worldwide - Where Miracles Happen Daily",
    cta: { text: "Discover Our Story", link: "/about" },
  },
  {
    image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/slide%202.jpg-NDRzAmCfFSynWM4lg2eFkdpPCEK7Q2.jpeg",
    title: "Experience God's Transforming Power",
    subtitle:
      '"For I know the plans I have for you," declares the LORD, "plans to prosper you and not to harm you, plans to give you hope and a future." - Jeremiah 29:11',
    cta: { text: "Join Our Community", link: "/contact" },
  },
  {
    image:
      "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/monday%20profram-ksIy2pe4r0CwdF1ADD7ceHRyOwvqDf.png",
    title: "Monday Double Anointing",
    subtitle: "Join us every Monday from 3:50 PM - 5:00 PM for our special online service with Prophets Adenuga Twins",
    cta: { text: "Join Live Stream", link: "/livestream" },
  },
]

export default function HomeContent({
  weeklyActivities,
  testimonies,
  featuredSermon,
  heroSlider,
}: {
  weeklyActivities?: HomeWeeklyActivity[]
  testimonies?: HomeTestimony[]
  featuredSermon?: HomeSermon | null
  heroSlider?: HomeHeroSlider | null
}) {
  const groupedActivities = groupWeeklyActivities(weeklyActivities)
  const displayTestimonials = testimonies?.length ? testimonies : defaultTestimonials
  const displayHeroSlides = getHeroSlides(heroSlider)

  return (
    <main className="overflow-hidden">
      {/* Hero Section with Full-Screen Slideshow */}
      <ModernSlider slides={displayHeroSlides} />

      {/* Quick Info Section with Responsive Design */}
      <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-red-700 via-red-600 to-red-800 relative overflow-hidden">
        <h2 className="sr-only">Church Service Information</h2>
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[length:60px_60px]" />
        </div>

        <div className="max-w-6xl mx-auto px-4 md:px-6 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatedCard delay={0}>
              <ScrollReveal direction="up">
                <Card className="glass border-white/20 shadow-modern hover:shadow-glow transition-all duration-500 card-hover group">
                  <CardHeader className="bg-gradient-to-r from-red-600 to-red-700 text-white relative overflow-hidden p-4 sm:p-6">
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                      <CardTitle className="flex items-center relative z-10 text-lg font-semibold">
                      <CalendarDays className="mr-2 sm:mr-3 w-5 h-5 sm:w-6 sm:h-6 animate-pulse" aria-hidden="true" />
                      Service Times
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="bg-white/95 backdrop-blur-sm p-4 sm:p-6">
                    <div className="space-y-3 pt-2 sm:pt-4">
                      <div className="flex justify-between items-center p-2 rounded-lg hover:bg-red-50 transition-colors">
                        <span className="text-sm font-semibold">Sundays</span>
                        <time className="text-red-600 font-medium text-sm">9:00 AM - 12:00 PM</time>
                      </div>
                      <div className="flex justify-between items-center p-2 rounded-lg hover:bg-red-50 transition-colors">
                        <span className="text-sm font-semibold">Mondays</span>
                        <time className="text-red-600 font-medium text-sm">3:50 PM - 5:00 PM</time>
                      </div>
                      <div className="flex justify-between items-center p-2 rounded-lg hover:bg-red-50 transition-colors">
                        <span className="text-sm font-semibold">Wednesdays</span>
                        <time className="text-red-600 font-medium text-sm">9:00 AM - 12:00 PM</time>
                      </div>
                      <div className="flex justify-between items-center p-2 rounded-lg hover:bg-red-50 transition-colors">
                        <span className="text-sm font-semibold">Fridays</span>
                        <time className="text-red-600 font-medium text-sm">9:00 AM - 12:30 PM</time>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </ScrollReveal>
            </AnimatedCard>

            <AnimatedCard delay={200}>
              <Card className="glass border-white/20 shadow-modern hover:shadow-glow transition-all duration-500 card-hover group">
                <CardHeader className="bg-gradient-to-r from-red-600 to-red-700 text-white relative overflow-hidden p-4 sm:p-6">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                    <CardTitle className="flex items-center relative z-10 text-lg font-semibold">
                    <MapPin className="mr-2 sm:mr-3 w-5 h-5 sm:w-6 sm:h-6 animate-pulse" aria-hidden="true" />
                    Our Location
                  </CardTitle>
                </CardHeader>
                <CardContent className="bg-white/95 backdrop-blur-sm p-4 sm:p-6">
                  <div className="pt-2 sm:pt-4">
                    <address className="font-medium text-gray-800 mb-2 text-sm not-italic">
                      📍 Plot A50L, Dawaki Hill-Side Estate
                    </address>
                    <p className="text-gray-600 mb-4 text-sm">
                      Opposite Gwarimpa Bus-Stop, Abuja, Nigeria
                    </p>
                    <Button
                      asChild
                      variant="outline"
                      size="sm"
                      className="w-full border-red-200 text-red-600 hover:bg-red-50 text-sm sm:text-base"
                    >
                      <Link
                        href="/contact"
                        aria-label="Get directions to Mountain of Solution Faith and Miracle Centre"
                      >
                        Get Directions
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </AnimatedCard>

            <AnimatedCard delay={400}>
              <Card className="glass border-white/20 shadow-modern hover:shadow-glow transition-all duration-500 card-hover group md:col-span-2 lg:col-span-1">
                <CardHeader className="bg-gradient-to-r from-red-600 to-red-700 text-white relative overflow-hidden p-4 sm:p-6">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                    <CardTitle className="flex items-center relative z-10 text-lg font-semibold">
                    <Clock className="mr-2 sm:mr-3 w-5 h-5 sm:w-6 sm:h-6 animate-pulse" aria-hidden="true" />
                    Next Event
                  </CardTitle>
                </CardHeader>
                <CardContent className="bg-white/95 backdrop-blur-sm p-4 sm:p-6">
                  <div className="pt-2 sm:pt-4">
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">
                      🙏 Deliverance & Testimony Service
                    </h3>
                    <time className="text-gray-600 mb-4 text-sm block">Wednesday, 9:00 AM - 12:00 PM</time>
                    <Button
                      asChild
                      size="sm"
                      className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-sm sm:text-base"
                    >
                      <Link href="/events" aria-label="View all church events">
                        View All Events
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </AnimatedCard>
          </div>
        </div>
      </section>

      {/* Weekly Activities with Responsive Grid */}
      <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-gray-50 to-white relative">
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          <AnimatedCard>
            <header className="text-center mb-12 sm:mb-16">
              <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-red-600 to-red-800 bg-clip-text text-transparent mb-4">
                Weekly Activities
              </h2>
              <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto px-4">
                Join us throughout the week for transformative worship experiences
              </p>
            </header>
          </AnimatedCard>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 justify-items-center">
            {groupedActivities.map((day, index) => (
              <AnimatedCard key={day.day} delay={index * 100}>
                <Card className="h-full w-full max-w-xs shadow-modern hover:shadow-glow transition-all duration-500 card-hover group border-0 overflow-hidden">
                  <CardHeader className={`bg-gradient-to-r ${day.gradient} text-white relative p-4`}>
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                    <CardTitle className="text-lg font-semibold relative z-10">{day.day}</CardTitle>
                  </CardHeader>
                  <CardContent className="p-4 bg-white">
                    <ul className="space-y-3">
                      {day.activities.map((activity, actIndex) => (
                        <li key={actIndex} className="group/item">
                          <div className="p-2 rounded-lg hover:bg-gray-50 transition-colors">
                            <h3 className="text-sm font-semibold text-gray-800 mb-1 leading-snug">
                              <span>{activity.name}</span>
                              {activity.frequency && (
                                <span className="inline-flex align-middle text-xs bg-yellow-100 text-yellow-800 px-1.5 py-0.5 rounded-full ml-1.5 whitespace-nowrap">
                                  {activity.frequency}
                                </span>
                              )}
                            </h3>
                            <time className="text-xs text-gray-600 font-medium">⏰ {activity.time}</time>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Message with Responsive Video */}
      <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-red-50 to-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_25%,rgba(220,38,38,0.05)_0%,transparent_50%),radial-gradient(circle_at_75%_75%,rgba(220,38,38,0.03)_0%,transparent_50%)]" />

        <div className="max-w-6xl mx-auto px-4 md:px-6 relative z-10">
          <AnimatedCard>
            <header className="text-center mb-12 sm:mb-16">
              <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-red-600 to-red-800 bg-clip-text text-transparent mb-4">
                Featured Message
              </h2>
              <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto px-4">
                Experience the transforming power of God's word through our latest sermon
              </p>
            </header>
          </AnimatedCard>

          <AnimatedCard delay={200}>
            <div className="max-w-5xl mx-auto">
              <div className="relative group">
                <div className="aspect-video mb-6 sm:mb-8 rounded-2xl sm:rounded-3xl overflow-hidden shadow-modern hover:shadow-glow transition-all duration-500 bg-gradient-to-br from-gray-900 to-gray-800">
                  {featuredSermon?.youtubeUrl && (
                    <YouTubeEmbed
                      youtubeUrl={featuredSermon.youtubeUrl}
                      title={featuredSermon.title || "Featured Sermon - Mountain of Solution Faith and Miracle Centre"}
                    />
                  )}
                </div>
              </div>

              {(featuredSermon?.title || featuredSermon?.preacher) && (
                <div className="text-center mb-6 sm:mb-8">
                  {featuredSermon?.title && <h3 className="text-xl font-semibold mt-4">{featuredSermon.title}</h3>}
                  {featuredSermon?.preacher && <p className="text-gray-600">{featuredSermon.preacher}</p>}
                </div>
              )}

              <div className="text-center">
                <Button
                  asChild
                  size="lg"
                  className="btn-modern bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 px-8 sm:px-12 py-4 sm:py-6 text-lg sm:text-xl shadow-modern hover:shadow-glow"
                >
                  <Link
                    href="/sermons"
                    className="flex items-center gap-2"
                    aria-label="View all sermons from Mountain of Solution"
                  >
                    View All Sermons
                    <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
                  </Link>
                </Button>
              </div>
            </div>
          </AnimatedCard>
        </div>
      </section>

      {/* Ministries Section with Responsive Cards */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white relative">
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          <AnimatedCard>
            <header className="text-center mb-12 sm:mb-16">
              <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-red-600 to-red-800 bg-clip-text text-transparent mb-4">
                Our Ministries
              </h2>
              <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto px-4">
                Discover the various ways you can grow in faith and serve in our community
              </p>
            </header>
          </AnimatedCard>

          <MinistriesCarousel />
        </div>
      </section>

      {/* Testimonials with Responsive Design */}
      <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-red-50 to-orange-50 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(220,38,38,0.03)_0%,transparent_50%),radial-gradient(circle_at_70%_80%,rgba(251,146,60,0.03)_0%,transparent_50%)]" />

        <div className="max-w-6xl mx-auto px-4 md:px-6 relative z-10">
          <AnimatedCard>
            <header className="text-center mb-12 sm:mb-16">
              <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-red-600 to-red-800 bg-clip-text text-transparent mb-4">
                Life-Changing Testimonies
              </h2>
              <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto px-4">
                Real stories of God's miraculous power transforming lives in our community
              </p>
            </header>
          </AnimatedCard>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayTestimonials.map((testimonial, index) => (
              <AnimatedCard key={index} delay={index * 150}>
                <ScrollReveal direction={index % 2 === 0 ? "left" : "right"} delay={index * 0.1}>
                  <Card className="h-full shadow-modern hover:shadow-glow transition-all duration-500 card-hover group border-0 bg-white/80 backdrop-blur-sm">
                    <CardHeader className="bg-gradient-to-r from-red-600 to-red-700 text-white relative overflow-hidden p-4">
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                      <div className="relative z-10">
                        <CardTitle className="text-base sm:text-lg font-bold mb-2">{testimonial.name}</CardTitle>
                        <div className="flex items-center gap-1 mb-2" aria-label={`${testimonial.rating || 5} star rating`}>
                          {[...Array(testimonial.rating || 5)].map((_, i) => (
                            <Star
                              key={i}
                              className="w-3 h-3 sm:w-4 sm:h-4 fill-yellow-400 text-yellow-400"
                              aria-hidden="true"
                            />
                          ))}
                        </div>
                        <h3 className="text-xs sm:text-sm text-yellow-100 font-medium">{testimonial.title}</h3>
                      </div>
                    </CardHeader>
                    <CardContent className="pt-4 p-4">
                      <blockquote className="text-gray-700 leading-relaxed italic text-sm">
                        "{testimonial.story}"
                      </blockquote>
                    </CardContent>
                  </Card>
                </ScrollReveal>
              </AnimatedCard>
            ))}
          </div>

          <AnimatedCard delay={500}>
            <div className="text-center mt-8 sm:mt-12">
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-red-600 text-red-600 hover:bg-red-50 px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg shadow-modern"
              >
                <Link
                  href="/testimonies"
                  className="flex items-center gap-2"
                  aria-label="Share your testimony with Mountain of Solution"
                >
                  <Heart className="w-4 h-4 sm:w-5 sm:h-5" />
                  Share Your Testimony
                </Link>
              </Button>
            </div>
          </AnimatedCard>
        </div>
      </section>

      {/* Call to Action with Responsive Design */}
      <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-r from-red-700 via-red-600 to-red-800 text-white relative overflow-hidden">
        <h2 className="sr-only">Join Our Church Community</h2>
        {/* Responsive animated background elements */}
        <div className="absolute inset-0">
          <div className="absolute top-6 sm:top-10 left-6 sm:left-10 w-20 h-20 sm:w-32 sm:h-32 bg-white/10 rounded-full animate-float" />
          <div
            className="absolute bottom-12 sm:bottom-20 right-12 sm:right-20 w-16 h-16 sm:w-24 sm:h-24 bg-yellow-400/20 rounded-full animate-float"
            style={{ animationDelay: "1s" }}
          />
          <div
            className="absolute top-1/2 left-1/4 w-10 h-10 sm:w-16 sm:h-16 bg-white/5 rounded-full animate-float"
            style={{ animationDelay: "2s" }}
          />
        </div>

        <div className="max-w-6xl mx-auto px-4 md:px-6 text-center relative z-10">
          <AnimatedCard>
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 leading-tight">
                Join Us This Sunday
              </h2>
              <p className="mb-8 sm:mb-12 text-lg sm:text-xl text-red-100 leading-relaxed px-4">
                Experience the power of God and receive your miracle at Mountain of Solution
              </p>
              <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center">
                <Button
                  asChild
                  variant="secondary"
                  size="lg"
                  className="btn-modern px-8 sm:px-12 py-4 sm:py-6 text-lg sm:text-xl font-bold shadow-modern hover:shadow-glow bg-white text-red-600 hover:bg-gray-100 w-full sm:w-auto"
                >
                  <Link
                    href="/contact"
                    className="flex items-center gap-2 justify-center"
                    aria-label="Contact Mountain of Solution Faith and Miracle Centre"
                  >
                    <Heart className="w-5 h-5 sm:w-6 sm:h-6" />
                    Get in Touch
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="btn-modern px-8 sm:px-12 py-4 sm:py-6 text-lg sm:text-xl font-bold border-white text-white hover:bg-white hover:text-red-600 w-full sm:w-auto"
                >
                  <Link
                    href="/livestream"
                    className="flex items-center gap-2 justify-center"
                    aria-label="Watch live service from Mountain of Solution"
                  >
                    <Play className="w-5 h-5 sm:w-6 sm:h-6" />
                    Watch Live
                  </Link>
                </Button>
              </div>
            </div>
          </AnimatedCard>
        </div>
      </section>
    </main>
  )
}
