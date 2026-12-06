"use client"
import React from 'react'
import { Gallery } from '../../type/products'
import { useState } from 'react'
 import GalleryModal from '@/components/galleryModal'
type Prop = {
  gallery : Gallery[]
}
function gallery({gallery}: Prop) {
   const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  return (
   <>
    <div className="ggrid" data-aos="fade-up">
           
           {
            gallery.map((galerry , index) => (
               <div
               key={galerry.id}
              className="gitem"
              data-gi="0"
              data-gimg={galerry.img}
              data-gtitle={galerry.title}
              data-gdesc={galerry.discription}
              onClick={() => setSelectedIndex(index)}
            >
              <img src={galerry.img} alt="Burgers" />
              <div className="gover">
                <span>
                  <i className="fas fa-expand-alt"></i> {galerry.title}
                </span>
              </div>
            </div>
            ))
           }
          </div>
           <GalleryModal gallery={gallery} onClose={() =>setSelectedIndex(null)}  selectedIndex={selectedIndex}
              onNext={() =>
    setSelectedIndex(prev =>
      prev === null ? null : (prev + 1) % gallery.length
    )
  }
  onPrev={() =>
    setSelectedIndex(prev =>
      prev === null
        ? null
        : (prev - 1 + gallery.length) % gallery.length
    )
  }
            />
   </>
  )
}

export default gallery