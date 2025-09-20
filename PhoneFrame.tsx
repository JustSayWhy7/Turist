'use client'

import { ReactNode } from 'react'

interface PhoneFrameProps {
  children: ReactNode
}

export default function PhoneFrame({ children }: PhoneFrameProps) {
  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4">
      <div className="relative">
        {/* iPhone çerçevesi */}
        <div className="relative w-[375px] h-[812px] bg-black rounded-[40px] p-2 shadow-2xl">
          {/* Notch */}
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-[150px] h-[30px] bg-black rounded-b-[20px] z-10"></div>
          
          {/* Ekran */}
          <div className="w-full h-full bg-white rounded-[32px] overflow-hidden relative">
            {/* Status bar */}
            <div className="absolute top-0 left-0 right-0 h-11 bg-white flex items-center justify-between px-6 pt-2 z-20">
              <div className="text-black text-sm font-semibold">9:41</div>
              <div className="flex items-center space-x-1">
                <div className="flex space-x-1">
                  <div className="w-1 h-1 bg-black rounded-full"></div>
                  <div className="w-1 h-1 bg-black rounded-full"></div>
                  <div className="w-1 h-1 bg-black rounded-full"></div>
                  <div className="w-1 h-1 bg-black rounded-full"></div>
                </div>
                <div className="w-6 h-3 border border-black rounded-sm">
                  <div className="w-4 h-2 bg-black rounded-sm m-0.5"></div>
                </div>
              </div>
            </div>
            
            {/* Ana içerik */}
            <div className="pt-11 h-full overflow-hidden">
              {children}
            </div>
            
            {/* Home indicator */}
            <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-black rounded-full opacity-30"></div>
          </div>
        </div>
        
        {/* Çerçeve gölgesi */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-900 rounded-[40px] -z-10 scale-105"></div>
      </div>
    </div>
  )
}
