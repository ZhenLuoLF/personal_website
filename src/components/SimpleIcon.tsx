import React from 'react'
import { SiX, SiSinaweibo, SiGithub, SiInstagram } from '@icons-pack/react-simple-icons'
import { Linkedin } from 'lucide-react'

interface SimpleIconProps {
  iconName: 'linkedin' | 'x' | 'sinaweibo' | 'github' | 'instagram'
  size?: number
  className?: string
  color?: string
}

export const SimpleIcon: React.FC<SimpleIconProps> = ({ 
  iconName, 
  size = 24, 
  className = '', 
  color = 'currentColor'
}) => {
  const iconProps = {
    size,
    color,
    className
  }

  switch (iconName) {
    case 'linkedin':
      return <Linkedin {...iconProps} />
    case 'x':
      return <SiX {...iconProps} />
    case 'sinaweibo':
      return <SiSinaweibo {...iconProps} />
    case 'github':
        return <SiGithub {...iconProps} />
    case 'instagram':
        return <SiInstagram {...iconProps} />
    default:
      console.warn(`Icon "${iconName}" not found`)
      return null
  }
}

export default SimpleIcon