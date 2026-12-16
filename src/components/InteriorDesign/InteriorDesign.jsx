import React from 'react';
import { useState, useEffect, useRef, useCallback } from "react";
import InteriorHero from "./InteriorHero";
import InteriorIntroduction from './InteriorIntroduction';
import InteriorGallery from "./InteriorGallery";
import InteriorContactForm from './InteriorContactForm';

const InteriorDesign = () => {
    const contactRef = useRef(null);
    const galleryRef = useRef(null);
      
    
  return (
    <main>
      <InteriorHero galleryRef={galleryRef} contactRef={contactRef} />
      <InteriorIntroduction />
      <InteriorGallery galleryRef={galleryRef} />
      <InteriorContactForm contactRef={contactRef} />
    </main>
  );
}

export default InteriorDesign;
