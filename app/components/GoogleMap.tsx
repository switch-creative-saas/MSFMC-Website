"use client"

interface GoogleMapProps {
  address: string
}

export default function GoogleMap({ address }: GoogleMapProps) {
  return (
    <div className="w-full h-[400px] rounded-lg overflow-hidden">
      <iframe
        width="100%"
        height="100%"
        style={{ border: 0 }}
        loading="lazy"
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
        src={`https://www.google.com/maps/embed?pb=!1m23!1m12!1m3!1d800.8345042135178!2d7.406219000866213!3d9.125270036036618!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m8!3e6!4m5!1s0x104ddf2f163b7bd3%3A0xf895f50979654da4!2sMountain%20Of%20Solution%20Miracle%20Center%2C%20Estate%2C%20Dutse%20Alhaji!3m2!1d9.1255401!2d7.406460699999999!4m0!5e1!3m2!1sen!2sng!4v1743094007029!5m2!1sen!2sng`}
      ></iframe>
    </div>
  )
}
