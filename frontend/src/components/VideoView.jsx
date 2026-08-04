import { Cross, X } from 'lucide-react'
import React from 'react'

export default function VideoView({ tkey, onClose }) {
    if (!tkey) return null;
  return (
    <div
    onClick={onClose} 
    className='fixed inset-0 z-50 flex items-center justify-center bg-black/80'>
        <div className='relative w-[90%] max-w-5xl'>
            <h1>Video</h1>
            <button onClick={onClose} className='absolute -top-12 right-0 text-3xl text-white'>
                <X/>
            </button>
            <iframe
                className="aspect-video w-full rounded-xl"
                src={`https://www.youtube.com/embed/${tkey}?autoplay=1`}
                allow="autoplay; encrypted-media"
                allowFullScreen
            />

        </div>
    </div>
  )
}
