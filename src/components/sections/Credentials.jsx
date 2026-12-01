import MaskedText from "../ui/MaskedText"
import ModalCards from "../ui/ModalCards"
import credentials from "../../data/credentials"

/**
 * Credentials — Section kredensial & sertifikasi di halaman utama.
 * Menampilkan 3 card per tampilan dalam carousel infinite loop.
 */
export default function Credentials() {
  return (
    <section
      id="kredensial"
      aria-label="Kredensial dan Sertifikasi"
      className="relative bg-bg-primary pt-16 pb-20 md:pt-1 md:pb-36 px-5 md:px-12"
    >
      <div className="mx-auto max-w-[1200px]">
        {/* Section heading */}
        <MaskedText
          as="h2"
          className="text-3xl md:text-5xl font-heading font-bold mb-4 text-center"
        >
          Kredensial
        </MaskedText>

        <p className="text-text-secondary text-sm md:text-base text-center max-w-2xl mx-auto mb-8 md:mb-12">
          Sertifikasi dan dokumen akademik terverifikasi. Klik kartu untuk melihat deskripsi, lalu klik gambar untuk memperbesar &amp; zoom.
        </p>

        {/* Modal Cards Carousel */}
        <ModalCards items={credentials} />
      </div>
    </section>
  )
}
