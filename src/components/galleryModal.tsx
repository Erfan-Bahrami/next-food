"use client"
import React, { useState } from 'react'
import type { Gallery } from '../../type/products'
  type Prop = {
        selectedIndex: number | null;
         gallery: Gallery[];
        onClose: () => void
 onNext: () => void;
  onPrev: () => void;

    }
function galleryModal({ gallery, selectedIndex, onClose, onNext, onPrev }: Prop) {
  if (selectedIndex === null || !gallery[selectedIndex]) return null;

const selectedPicture = gallery[selectedIndex];

  return (
    <div id="galPop" className="open">
      <div className="gpbox">
        <button className="gpclose" type="button" onClick={onClose}>
          <i className="fas fa-times"></i>
        </button>

        <img src={selectedPicture.img} alt={selectedPicture.title} />

        <div className="gpcap">
          <h5>{selectedPicture.title}</h5>
          <p>{selectedPicture.discription}</p>
        </div>

        <div className="gpnav">
          <button type="button" id="gpPrev" onClick={onPrev}>
            <i className="fas fa-chevron-left me-1"></i>Prev
          </button>

          <button type="button" id="gpNext" onClick={onNext}>
            Next <i className="fas fa-chevron-right ms-1"></i>
          </button>
        </div>
      </div>
    </div>
  );
}

export default galleryModal