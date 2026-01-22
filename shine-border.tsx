import React from 'react'

interface ShineBorderProps {
  shineColor: string[]
}

export const ShineBorder: React.FC<ShineBorderProps> = ({ shineColor }) => {
  return (
    <div
      className="absolute inset-0 rounded-lg pointer-events-none overflow-hidden"
      style={{
        background: `conic-gradient(from 0deg, ${shineColor.join(', ')}, ${shineColor[0]})`,
        mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
        maskComposite: 'exclude',
        padding: '2px',
        animation: 'spin 3s linear infinite',
      }}
    />
  )
}