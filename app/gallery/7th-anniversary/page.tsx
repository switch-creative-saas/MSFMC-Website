import Image from "next/image"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import Breadcrumb from "@/app/components/Breadcrumb"
import ClientAdminButton from "@/app/components/ClientAdminButton"

export default function AnniversaryGalleryPage() {
  // Hardcoded gallery images
  const images = [
    {
      url: "https://scontent-los2-1.xx.fbcdn.net/v/t39.30808-6/487937711_973530718279711_5252807468330984734_n.jpg?_nc_cat=106&ccb=1-7&_nc_sid=833d8c&_nc_ohc=2ZuIrKXb2p0Q7kNvwGseEK5&_nc_oc=Adn3tyIBUyh55u0sc8XqF1CVNuh_j2wKIcPz97BV-cC-z10I-MQ0ryHAVQLE448iSKFfnQCGRHkgVbHM4tOLTyOH&_nc_zt=23&_nc_ht=scontent-los2-1.xx&_nc_gid=5C13PlGKqg1tsOABGWGvCg&oh=00_AfElcQe9SKNrZAuzqMxo3iTIMiinOjM_e5-7AOms3gGFSQ&oe=6807E885",
      caption: "7th Anniversary Celebration Service",
    },
    {
      url: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/slide%201.jpg-E1mOUFPZ895QG1vxRxSMSWBzf4X7z0.jpeg",
      caption: "Worship Session",
    },
    {
      url: "https://scontent.fabv2-2.fna.fbcdn.net/v/t39.30808-6/488609173_973504714948978_4899782587788292451_n.jpg?_nc_cat=111&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeFz4A07LxvfJ7e36pAxYMJ68twN4ywNV3jy3A3jLA1XeAsbzfAYwpPBgbtJGirEDaTBvJxK17Y0R29N6gzsqkNe&_nc_ohc=5gIwEyAaj0QQ7kNvwESk_xp&_nc_oc=AdkM4Mm4zCAZMbvPK1N8BeY1iZRHWIJg-XAOppedhCm8Zckr5a_2sEH5v6NrVlCIaoM&_nc_zt=23&_nc_ht=scontent.fabv2-2.fna&_nc_gid=yLfmbcwnpZ_reLkX6joDOw&oh=00_AfHCUOJnn5kseLt8bMj-vAkQ2f5qlS59DokSzq3cDlWhHg&oe=6809A0B9",
      caption: "Ministeration",
    },
    {
      url: "https://scontent-los2-1.xx.fbcdn.net/v/t39.30808-6/486868895_1233932408100307_5530152816441771046_n.jpg?_nc_cat=108&ccb=1-7&_nc_sid=833d8c&_nc_ohc=6_E3DmOqrKYQ7kNvwGSeego&_nc_oc=Adke5QoqafHdRXNl75jjmLgclm2Gq77eEponTDUvgs_rtJ973rV63yFkNiFRrjPa83DlH2Bpedg8a345YuUpjZqw&_nc_zt=23&_nc_ht=scontent-los2-1.xx&_nc_gid=6TjnPk7rIiLSXVH-rJF4AQ&oh=00_AfE4rQN1Sxi6x2hlvLsbdMe3K4YIbKogM3kQ6VYP4IG8ww&oe=680801F8",
      caption: "Special Guests",
    },
    {
      url: "https://scontent-los2-1.xx.fbcdn.net/v/t39.30808-6/488642782_973567774942672_7815396067392339523_n.jpg?_nc_cat=106&ccb=1-7&_nc_sid=833d8c&_nc_ohc=MmsVhK1WDYUQ7kNvwE_dVgh&_nc_oc=Admolej7vaMEsG5dDlXuKPrhdXWu8BRfRdngATYz4R44UmLx63dRufoCLuL31WG2BhFd5QyHxdI2Brh-gmiNrnRx&_nc_zt=23&_nc_ht=scontent-los2-1.xx&_nc_gid=grbZpvGvCVfUDx7RtTxQXQ&oh=00_AfEj3_LZKSTAlgIu90EYtkqUk2q_BhsgmeyO9o0QwDRfqA&oe=6807E128",
      caption: "Special Guests",
    },
    {
      url: "https://scontent-los2-1.xx.fbcdn.net/v/t39.30808-6/488457217_973567498276033_2508594856404613852_n.jpg?_nc_cat=104&ccb=1-7&_nc_sid=833d8c&_nc_ohc=tyoP1YYVhDYQ7kNvwH7I7Ch&_nc_oc=AdlIFrCh347aZId5Dv8LBNMSVf81zLvA36NxxXJo6T1jK6mmcT6u-3l66f1M_U1wnYInltL4PKH-N4wQDPrrEXja&_nc_zt=23&_nc_ht=scontent-los2-1.xx&_nc_gid=og4wcOhIgsLmmVwXMaOTrQ&oh=00_AfFbGTV4_-rXhr-nlndQP7-kda4Aupi803lCEeVZLq56Xw&oe=68081810",
      caption: "Church Gathering",
    },
    {
      url: "https://scontent-los2-1.xx.fbcdn.net/v/t39.30808-6/488648834_973567258276057_6112494333580828905_n.jpg?_nc_cat=106&ccb=1-7&_nc_sid=833d8c&_nc_ohc=J9mejRYZ1rUQ7kNvwErW0dT&_nc_oc=Admz481G2Iy9AdRqP7DoDgOoeiCau3MXIjFJHc01YcGiFmHASdAuuRkVWQC8vew6N5K1K0D-OosmP52n4EYhrqu5&_nc_zt=23&_nc_ht=scontent-los2-1.xx&_nc_gid=agUDksM5cEEmSv3zoDtdiw&oh=00_AfF406BB4Tqcg97r2Dq8dZIPGFX86Ix9spGQHBzLXoCdVQ&oe=680802C2",
      caption: "Lady Evang. Lilian Nneji's Performance",
    },
    {
      url: "https://scontent.fabv2-1.fna.fbcdn.net/v/t39.30808-6/486898483_1233931541433727_1277160129543270876_n.jpg?_nc_cat=106&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeG_Ukg0h3Ng5odZPYbqMSMAgqjk41U5fQqCqOTjVTl9CpIOm0zYskbP7BBd-0kd_Kn-iqak8vw9TOohbdBgt9xr&_nc_ohc=nqJKmimVbfQQ7kNvwHMZroQ&_nc_oc=AdkMY4rVPU7ymTU4Vibf6q6705SVWAXvfwtllV38UwIL5I4txz1rHdfw1KU7N39ar5Y&_nc_zt=23&_nc_ht=scontent.fabv2-1.fna&_nc_gid=XUkyOnglXNaY96EFSpRYnQ&oh=00_AfGTIjm59ox11gIzVkIT7dGnQ5Alw9pz3v1ZnYfnA1e74Q&oe=68097BD1",
      caption: "Mega99's Performance",
    },
  ]

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6 py-12">
      <Breadcrumb
        items={[
          { label: "Home", href: "/" },
          { label: "Gallery", href: "/gallery" },
          { label: "7th Anniversary", href: "/gallery/7th-anniversary" },
        ]}
      />

      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">7th Anniversary Celebration Gallery</h1>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
          Relive the moments from our 7th Anniversary Celebration where we commemorated God's faithfulness and grace
          over the years. The theme was "Hour of Acceptance."
        </p>
      </div>

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {images.map((image, index) => (
          <Card key={index} className="overflow-hidden group cursor-pointer">
            <Link href={`/gallery/7th-anniversary/image/${index}`}>
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={image.url || "/placeholder.svg"}
                  alt={image.caption || `7th Anniversary Celebration - Image ${index + 1}`}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <CardContent className="p-3">
                <p className="text-sm text-muted-foreground">{image.caption || `Celebration Moment ${index + 1}`}</p>
              </CardContent>
            </Link>
          </Card>
        ))}
      </div>

      {/* Admin button (only visible when authenticated) */}
      <ClientAdminButton />
    </div>
  )
}
