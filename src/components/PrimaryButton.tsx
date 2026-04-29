import type { PropsWithChildren } from 'react'
import { motion } from 'framer-motion'

type Props = PropsWithChildren<{
  onClick?: () => void
  type?: 'button' | 'submit'
  className?: string
}>

export function PrimaryButton({
  children,
  onClick,
  type = 'button',
  className = '',
}: Props) {
  return (
    <motion.button
      type={type}
      onClick={onClick}
      whileTap={{ scale: 0.96 }}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.2, ease: 'easeInOut' }}
      className={
        'inline-flex w-full items-center justify-center rounded-3xl bg-primary px-5 py-4 font-display text-[15px] font-semibold tracking-[0.01em] text-white shadow-[0_0_20px_rgba(230,57,70,0.4)] transition-shadow duration-300 hover:shadow-[0_0_30px_rgba(230,57,70,0.6)] ' +
        'focus:outline-none focus:ring-2 focus:ring-primary/30 active:shadow-none ' +
        className
      }
    >
      {children}
    </motion.button>
  )
}
