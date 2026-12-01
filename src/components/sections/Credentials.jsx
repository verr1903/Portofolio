import MaskedText from "../ui/MaskedText"
import ModalCards from "../ui/ModalCards"
import credentials from "../../data/credentials"

/**
 * Credentials — Section kredensial & sertifikasi di halaman utama.
 */
export default function Credentials() {
  return (
    <section
      id="kredensial"
      aria-label="Kredensial dan Sertifikasi"
      className="relative bg-bg-primary py-24 md:py-32 px-6 md:px-12"
    >
      <div className="mx-auto max-w-[1200px]">
        {/* Section heading */}
        <MaskedText
          as="h2"
          className="text-3xl md:text-5xl font-heading font-bold mb-4 text-center"
        >
          Kredensial
        </MaskedText>

        <p className="text-text-secondary text-sm md:text-base text-center max-w-2xl mx-auto mb-14">
          Sertifikasi dan kredensial profesional di bidang jaringan, keamanan siber, dan kecerdasan buatan. Klik kartu untuk melihat detail lengkap.
        </p>

        {/* Modal Cards */}
        <ModalCards items={credentials} />
      </div>
    </section>
  )
}
