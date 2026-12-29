import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
export default function Preloader() {
  const [show, setShow] = useState(true)
  useEffect(() => { const t = setTimeout(() => setShow(false), 900); return () => clearTimeout(t) }, [])
  return (
    <AnimatePresence>
      {show && (
        <motion.div exit={{ opacity: 0, y: -24 }} transition={{ duration: 0.45 }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-powder" aria-hidden="true">
          <motion.span initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
            className="font-serif text-6xl italic">SV</motion.span>
          <motion.span initial={{ width: 0 }} animate={{ width: 120 }} transition={{ duration: 0.7 }}
            className="mt-4 block h-[3px] rounded bg-powderblue" />
          <p className="mt-4 text-xs uppercase tracking-[0.3em] text-muted">Shreyash Vidhate</p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
