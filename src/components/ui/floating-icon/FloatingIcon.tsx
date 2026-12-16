// Next
import Image from 'next/image'

// Framer
import * as m from 'motion/react-m'

// Modules
import FloatingIconEntity from '@src/modules/features/pages/home/domain/FloatingIconEntity'

export interface IFloatingIconProps {
  icon: FloatingIconEntity
  delayOffset: number
}

const FloatingIcon = ({ icon, delayOffset }: IFloatingIconProps) => {
  const { name, iconPath, durationAnimation } = icon

  return (
    <m.div
      className="opacity-0"
      initial={{ opacity: 0 }}
      animate={{
        opacity: 1,
        y: [32, 48, 32]
      }}
      transition={{
        opacity: {
          delay: 0.3 + delayOffset / 100,
          ease: 'easeInOut'
        },
        y: {
          duration: durationAnimation,
          ease: 'easeInOut',
          repeat: Infinity,
          repeatDelay: 1
        }
      }}
    >
      <Image src={iconPath} alt={name} width={55} height={55} preload />
    </m.div>
  )
}

export default FloatingIcon
