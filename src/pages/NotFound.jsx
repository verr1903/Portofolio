import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import Button from "../components/ui/Button"

/**
 * NotFound — Halaman 404 bergaya sama.
 */
export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-6 text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <h1 className="text-8xl md:text-9xl font-heading font-bold text-accent">
          404
        </h1>
        <p className="text-xl md:text-2xl font-heading font-semibold mt-4">
          Halaman Tidak Ditemukan
        </p>
        <p className="text-text-secondary mt-3 max-w-md mx-auto">
          Maaf, halaman yang Anda cari tidak ada atau sudah dipindahkan.
        </p>
        <div className="mt-8">
          <Button variant="primary" icon href="/" as={Link} to="/">
            Kembali ke Beranda
          </Button>
        </div>
      </motion.div>
    </main>
  )
}
