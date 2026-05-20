import { AnimatePresence, motion } from 'framer-motion'

type LoadingScreenProps = { show: boolean }

export default function LoadingScreen({ show }: LoadingScreenProps) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="space-y-4 text-center">
            <p className="text-xs uppercase tracking-[0.5em] text-neon/80">Federal Initialization</p>
            <div className="h-1 w-72 overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full bg-neon"
                initial={{ x: '-100%' }}
                animate={{ x: '100%' }}
                transition={{ duration: 1.2, repeat: Number.POSITIVE_INFINITY, ease: 'linear' }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
