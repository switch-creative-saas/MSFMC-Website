"use client"

import { Card } from "@/components/ui/card"
import Breadcrumb from "../../components/Breadcrumb"
import Image from "next/image"
import dynamic from "next/dynamic"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { client, hasSanityConfig } from "@/sanity/lib/client"

type TimelineEvent = {
  year: string
  title: string
  description: string
  image?: string
}

type HistoryGallerySection = {
  _id: string
  title: string
  description?: string
  photos?: { caption?: string; asset?: { url?: string } }[]
}

// Dynamically import react-slick with SSR disabled
const Slider = dynamic(() => import("react-slick"), { ssr: false })

// Import CSS files for slick only on client side
const SlickStyles = () => {
  useEffect(() => {
    import("slick-carousel/slick/slick.css")
    import("slick-carousel/slick/slick-theme.css")
  }, [])

  return null
}

const timelineEvents = [
  {
    year: "2019",
    title: "Humble Beginnings",
    description: "Started with 20 members in a small room",
    image: "/timeline/2010.jpg",
  },
  {
    year: "2020",
    title: "Growing Community",
    description: "Reached over 500 members",
    image: "/timeline/2015.jpg",
  },
  {
    year: "2021",
    title: "Current Location",
    description: "Established in Dawaki Hill-side Estate",
    image: "/timeline/2018.jpg",
  },
  {
    year: "2022",
    title: "Online Ministry",
    description: "Launched digital outreach during global pandemic",
    image: "/timeline/2020.jpg",
  },
  {
    year: "2023",
    title: "Community Impact",
    description: "Expanded community outreach programs",
    image: "/timeline/2022.jpg",
  },
  {
    year: "2024",
    title: "Global Impact",
    description: "International branches and online ministry",
    image: "/timeline/2023.jpg",
  },
]

function SampleNextArrow(props: any) {
  const { onClick } = props
  return (
    <button
      onClick={onClick}
      className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-white p-2 rounded-full shadow-lg"
      aria-label="Next slide"
    >
      <ChevronRight className="h-6 w-6 text-primary" />
    </button>
  )
}

function SamplePrevArrow(props: any) {
  const { onClick } = props
  return (
    <button
      onClick={onClick}
      className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-white p-2 rounded-full shadow-lg"
      aria-label="Previous slide"
    >
      <ChevronLeft className="h-6 w-6 text-primary" />
    </button>
  )
}

// Fallback component for when slider is not available
const TimelineGrid = ({ events }: { events: TimelineEvent[] }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
    {events.map((event) => (
      <div key={event.year} className="bg-white rounded-xl p-6 shadow-lg">
        <div className="relative aspect-[4/3] rounded-lg overflow-hidden mb-4">
          <Image
            src={event.image || "/placeholder.svg"}
            alt={`Church in ${event.year}`}
            fill
            className="object-cover"
          />
        </div>
        <div className="space-y-4">
          <div className="inline-block bg-primary text-white px-4 py-2 rounded-full text-lg font-semibold">
            {event.year}
          </div>
          <h3 className="text-2xl font-bold">{event.title}</h3>
          <p className="text-lg text-muted-foreground">{event.description}</p>
        </div>
      </div>
    ))}
  </div>
)

export default function HistoryPage() {
  const [isSliderReady, setIsSliderReady] = useState(false)
  const [journeyEvents, setJourneyEvents] = useState<TimelineEvent[]>(timelineEvents)
  const [historyGallery, setHistoryGallery] = useState<HistoryGallerySection[]>([])

  useEffect(() => {
    setIsSliderReady(true)

    if (!hasSanityConfig) {
      return
    }

    client
      .fetch<{
        journeyYears?: {
          year?: number
          milestoneTitle?: string
          description?: string
          photos?: { caption?: string; asset?: { url?: string } }[]
        }[]
        historyImages?: { caption?: string; asset?: { url?: string } }[]
      } | null>(`*[_type == "aboutPage" && _id == "aboutPage"][0] {
        journeyYears[] {
          year,
          milestoneTitle,
          description,
          photos[] { caption, asset->{ url } }
        },
        historyImages[] { caption, asset->{ url } }
      }`)
      .then((aboutPage) => {
        const journey = aboutPage?.journeyYears || []
        if (journey.length) {
          setJourneyEvents(
            journey.map((item) => ({
              year: String(item.year || ""),
              title: item.milestoneTitle || "",
              description: item.description || "",
              image: item.photos?.[0]?.asset?.url || "/placeholder.jpg",
            })),
          )
        }

        if (aboutPage?.historyImages?.length) {
          setHistoryGallery([
            {
              _id: "aboutPage-historyImages",
              title: "History Section Images",
              photos: aboutPage.historyImages,
            },
          ])
        }
      })
      .catch((error) => {
        console.warn("Sanity history fetch failed, using fallback content:", error)
      })
  }, [])

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    nextArrow: <SampleNextArrow />,
    prevArrow: <SamplePrevArrow />,
    autoplay: true,
    autoplaySpeed: 5000,
    pauseOnHover: true,
    responsive: [
      {
        breakpoint: 768,
        settings: {
          arrows: false,
        },
      },
    ],
  }

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6">
      <SlickStyles />
      <Breadcrumb
        items={[
          { label: "About", href: "/about" },
          { label: "History", href: "/about/history" },
        ]}
      />

      <div className="py-12">
        <h1 className="text-4xl font-bold mb-8 text-center">Our History</h1>

        <Card className="p-6 space-y-6 mb-12">
          <div>
            <h2 className="text-2xl font-semibold mb-4 text-center">
              Comprehensive History of Mountain of Solution, Faith and Miracle Centre
            </h2>
            <div className="prose max-w-none">
              <p className="mb-4">
                The <em>Mountain of Solution, Faith and Miracle Centre</em> is a ministry born out of divine revelation,
                obedience to God's instructions, and a profound spiritual journey led by the{" "}
                <em>Prophets Adenuga Twins</em>. The church's history is marked by a series of supernatural encounters,
                divine instructions, and a clear vision from God, which has shaped its mission, growth, and impact on
                its members and the broader community.
              </p>

              <h3 className="text-xl font-semibold mt-6 mb-3">The Divine Beginnings (2009–2018)</h3>
              <p className="mb-4">
                The story of the Mountain of Solution, Faith and Miracle Centre begins with the{" "}
                <em>Prophets Adenuga Twins</em>, who, between 2009 and 2018, experienced several divine encounters and
                revelations from God. These encounters revealed God's plan and purpose for their lives, though the
                specifics were not immediately clear. Initially, they attempted to establish a school as career
                teachers, but this was a distraction from God's ultimate plan for them.
              </p>
              <p className="mb-4">
                On <em>June 13, 2011</em>, following God's instructions, the Adenuga Twins relocated from Lagos to
                Abuja. Despite the move, they were still uncertain about the specific mission God had for them. It
                wasn't until <strong>January 15, 2018</strong>, during their search for a suitable place for ministry,
                that a woman led them to the location that would become the{" "}
                <strong>Mountain of Solution, Faith and Miracle Centre</strong>. Initially, they were hesitant about the
                location because the mountain was on fire and seemed unsuitable. However, on{" "}
                <strong>January 28, 2018</strong>, the Holy Spirit instructed them to accept the location, and they
                obeyed.
              </p>

              <h3 className="text-xl font-semibold mt-6 mb-3">The Sanctification and Revelation (2018)</h3>
              <p className="mb-4">
                The Prophets Adenuga Twins embarked on a <em>7-day sanctification process</em> for the mountain. During
                this period, God revealed the name of the ministry, <em>Mountain of Solution</em>, and provided detailed
                instructions regarding the vision, mode of dressing, service days, and order of service. The name
                "Mountain of Solution" was chosen because it would be a place where people would gather to seek
                solutions to their problems through prayer and worship.
              </p>
              <p className="mb-4">
                When the church attempted to register their name officially, they were informed that there were other
                churches already using the same name, "Mountain of Solution," and thus they could not use it. The
                registration authorities encouraged them to change the name, but God did not permit that change. The
                Prophets Adenuga Twins left the registration office, telling the officials not to worry about it. It was
                later that God revealed to them the rest of the name: "Faith and Miracle Centre," completing the full
                name "Mountain of Solution, Faith and Miracle Centre." This divine completion of the name confirmed
                God's purpose and direction for the ministry.
              </p>
              <p className="mb-4">
                On the <em>third day of the sanctification prayer</em>, the Holy Spirit revealed{" "}
                <strong>Psalms 89 and 65</strong> to the Adenuga Twins, which became the foundation for the ministry's
                activities and programs. Later, <em>Psalm 33</em> was also revealed, further solidifying the spiritual
                direction of the ministry. These scriptures emphasized God's covenant with His people, His faithfulness,
                and the importance of praise and worship.
              </p>
              <p className="mb-4">
                The first service on the mountain took place on <em>February 7, 2018</em>, with{" "}
                <strong>less than 20 worshippers</strong> in attendance. This marked the official beginning of the
                Mountain of Solution, Faith and Miracle Centre as a place of worship, prayer, and divine encounters.
              </p>

              <h3 className="text-xl font-semibold mt-6 mb-3">
                The Growth and Establishment of the Ministry (2018–2019)
              </h3>
              <p className="mb-4">
                As the ministry grew, the Prophets Adenuga Twins continued to follow God's instructions. On{" "}
                <em>May 12, 2019</em>, God ordered the establishment of a <strong>Sunday Service</strong> dedicated to
                constant praise and worship. This service became a cornerstone of the ministry, emphasizing the
                importance of thanksgiving and praise as a way to honor God for His blessings and answered prayers.
              </p>
              <p className="mb-4">
                On <em>August 29, 2018</em>, God instructed the ministry to hold a{" "}
                <strong>monthly thanksgiving service</strong> on the first Wednesday of every month. This service,
                rooted in <em>Psalm 65:1-5</em>, is dedicated to praising God for His power, goodness, and answered
                prayers. It has become a divine ritual where offerings, donations, and tithes are collected to support
                the orphanage homes.
              </p>
              <p className="mb-4">
                The ministry also established a <em>yearly gathering of praise and thanksgiving</em> to be celebrated
                within the first quarter of every year. This event, inspired by <em>Psalm 65:11</em>, is a time for
                members to come together and thank God for His faithfulness and provision throughout the year. It is
                celebrated annualy on the last saturday of March.
              </p>

              <h3 className="text-xl font-semibold mt-6 mb-3">The Covenant and Mission of the Ministry</h3>
              <p className="mb-4">
                The revelation of <em>Psalm 89</em> was particularly significant for the ministry, as it symbolizes
                God's covenant with the Mountain of Solution, Faith and Miracle Centre, similar to His covenant with
                David. This covenant guaranteed blessings, protection, and invincibility in the face of challenges. The
                ministry's mission is to <em>win souls for Christ</em>, ensure their spiritual growth, and actively
                engage in the service of humanity. The vision is to become one of the largest and most spiritually
                vibrant churches in the world.
              </p>
              <p className="mb-4">The ministry's objectives include:</p>
              <ol className="list-decimal pl-6 mb-4">
                <li>Feeding God's people with sound biblical teachings.</li>
                <li>Organizing conferences, crusades, and seminars.</li>
                <li>Raising spirit-filled Christians.</li>
                <li>Training and ordaining ministers of the Gospel.</li>
                <li>Establishing worship centers globally.</li>
                <li>Promoting unity and love among members and society.</li>
                <li>Engaging in mass soul-winning outreach programs.</li>
                <li>
                  Ministering to the material needs of members and the less privileged, including orphans, widows, and
                  the needy.
                </li>
              </ol>

              <h3 className="text-xl font-semibold mt-6 mb-3">The Impact and Outreach of the Ministry</h3>
              <p className="mb-4">
                The Mountain of Solution, Faith and Miracle Centre has grown significantly since its inception,
                impacting lives spiritually, socially, and materially. The ministry is committed to spreading the Gospel
                of Jesus Christ and ensuring that every soul won is established in the faith, heavenly-bound, and
                actively committed to the service of humanity.
              </p>
              <p className="mb-4">The ministry has also been involved in various outreach programs, including:</p>
              <ul className="list-disc pl-6 mb-4">
                <li>
                  <em>Soul-winning campaigns</em>: Mass outreach programs aimed at winning souls for Christ.
                </li>
                <li>
                  <em>Welfare programs</em>: Ministering to the material needs of members and the larger society,
                  including orphans, widows, the needy, and prisoners.
                </li>
                <li>
                  <em>Conferences and seminars</em>: Organizing spiritual events to edify and equip believers for
                  effective Christian living.
                </li>
              </ul>

              <h3 className="text-xl font-semibold mt-6 mb-3">The Leadership of the Prophets Adenuga Twins</h3>
              <p className="mb-4">
                The Prophets Adenuga Twins have been instrumental in the growth and success of the Mountain of Solution,
                Faith and Miracle Centre. Their leadership is marked by humility, faithfulness, and a deep reliance on
                God's guidance. They never set out to establish a church but were obedient to God's call, which led to
                the birth of this impactful ministry.
              </p>
              <p className="mb-4">
                Through their obedience to God's voice and their commitment to the vision, they have built a ministry
                that not only worships God in spirit and truth but also reaches out to the lost, the needy, and the
                broken, fulfilling God's covenant and purpose for their lives.
              </p>

              <h3 className="text-xl font-semibold mt-6 mb-3">Conclusion</h3>
              <p>
                The history of the <em>Mountain of Solution, Faith and Miracle Centre</em> is a testament to the power
                of divine revelation, obedience, and faith. From its humble beginnings with less than 20 worshippers to
                its current status as a vibrant and growing ministry, the church continues to fulfill its mission of
                winning souls, nurturing believers, and impacting the world for Christ. Under the leadership of the
                Prophets Adenuga Twins, the ministry remains committed to its vision of becoming one of the largest and
                most spiritually vibrant churches in the world, all for the glory of God.
              </p>
            </div>
          </div>

          <div className="mb-16">
            <h2 className="text-2xl font-semibold mb-4 text-center">Our Core Values</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  title: "Faith",
                  description: "Unwavering belief in God's power to perform miracles and provide solutions",
                },
                {
                  title: "Prayer",
                  description: "Maintaining constant communion with God through fervent prayer and intercession",
                },
                {
                  title: "Prophecy",
                  description: "Operating in the prophetic to provide divine guidance and direction",
                },
              ].map((value) => (
                <div key={value.title} className="text-center p-6 bg-accent rounded-lg">
                  <h3 className="text-xl font-semibold mb-2">{value.title}</h3>
                  <p>{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* Photo/Video Timeline Slideshow */}
        <div className="space-y-8">
          <h2 className="text-3xl font-bold text-center mb-12">Our Journey Through the Years</h2>
          <div className="max-w-5xl mx-auto relative">
            {isSliderReady ? (
              <Slider {...settings}>
                {journeyEvents.map((event, index) => (
                  <div key={event.year} className="outline-none">
                    <div className="px-4">
                      <div className="grid md:grid-cols-2 gap-8 items-center bg-white rounded-xl p-6 shadow-lg">
                        <div className="relative aspect-[4/3] rounded-lg overflow-hidden">
                          <Image
                            src={event.image || "/placeholder.svg"}
                            alt={`Church in ${event.year}`}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div className="space-y-4">
                          <div className="inline-block bg-primary text-white px-4 py-2 rounded-full text-lg font-semibold">
                            {event.year}
                          </div>
                          <h3 className="text-2xl font-bold">{event.title}</h3>
                          <p className="text-lg text-muted-foreground">{event.description}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </Slider>
            ) : (
              <TimelineGrid events={journeyEvents} />
            )}
          </div>
        </div>

        {historyGallery.length > 0 && (
          <div className="space-y-8 mt-12">
            {historyGallery.map((section) => (
              <section key={section._id}>
                <h2 className="text-3xl font-bold text-center mb-4">{section.title}</h2>
                {section.description && (
                  <p className="text-lg text-muted-foreground text-center max-w-3xl mx-auto mb-8">
                    {section.description}
                  </p>
                )}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {section.photos?.map((photo, index) => (
                    <Card key={`${section._id}-${index}`} className="overflow-hidden">
                      <div className="relative aspect-[4/3]">
                        <Image
                          src={photo.asset?.url || "/placeholder.svg"}
                          alt={photo.caption || `${section.title} ${index + 1}`}
                          fill
                          className="object-cover"
                        />
                      </div>
                      {photo.caption && (
                        <div className="p-3">
                          <p className="text-sm text-muted-foreground">{photo.caption}</p>
                        </div>
                      )}
                    </Card>
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}

        {/* Featured Video */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold text-center mb-8">Church Growth Documentary</h2>
          <div className="aspect-video rounded-lg overflow-hidden">
            <iframe
              src="https://www.youtube.com/embed/YOUR_VIDEO_ID"
              title="Mountain of Solution, Faith and Miracle Centre Growth Documentary"
              className="w-full h-full"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </div>

        {/* 7th Anniversary Milestone */}
        <section className="py-12 bg-red-50">
          <div className="max-w-6xl mx-auto px-4 md:px-6">
            <h2 className="text-3xl font-bold mb-8 text-red-600">Celebrating Our Milestone</h2>
            <div className="flex flex-col md:flex-row gap-8 items-center">
              <div className="md:w-1/2">
                <Image
                  src="https://scontent-los2-1.xx.fbcdn.net/v/t39.30808-6/487937711_973530718279711_5252807468330984734_n.jpg?_nc_cat=106&ccb=1-7&_nc_sid=833d8c&_nc_ohc=2ZuIrKXb2p0Q7kNvwGseEK5&_nc_oc=Adn3tyIBUyh55u0sc8XqF1CVNuh_j2wKIcPz97BV-cC-z10I-MQ0ryHAVQLE448iSKFfnQCGRHkgVbHM4tOLTyOH&_nc_zt=23&_nc_ht=scontent-los2-1.xx&_nc_gid=5C13PlGKqg1tsOABGWGvCg&oh=00_AfElcQe9SKNrZAuzqMxo3iTIMiinOjM_e5-7AOms3gGFSQ&oe=6807E885"
                  alt="7th Anniversary Celebration"
                  width={600}
                  height={400}
                  className="rounded-lg shadow-lg object-cover"
                />
              </div>
              <div className="md:w-1/2">
                <h3 className="text-2xl font-semibold mb-4">Our 7th Anniversary Celebration</h3>
                <p className="mb-4">
                  We give thanks to God for a successful 7th Anniversary Celebration. This milestone marks seven years
                  of God's faithfulness, miracles, and transformations in the lives of our members and community.
                </p>
                <p className="mb-6">
                  The celebration was a time of reflection on our journey, gratitude for God's provision, and renewed
                  vision for the future of our ministry.
                </p>
                <Button asChild variant="destructive">
                  <Link href="/gallery/7th-anniversary">View Anniversary Gallery</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
