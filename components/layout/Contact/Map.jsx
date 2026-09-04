import Image from 'next/image'
import React from 'react'

export const Map = () => {
    return (
        <div className="mx-auto w-full  rounded-lg">
            <Image
                src="/images/map.png"
                alt="map"
                width={1000}
                height={1000}
                className="w-full h-[70vh] object-cover rounded-lg"
            /> 
        </div>
    )
}
