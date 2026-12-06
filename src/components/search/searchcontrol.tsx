"use client";

import { useState } from "react";
import SearchOverlay from "./searchoverly";

export default function SearchControl() {
  const [isOpen, setIsOpen] = useState(false);

  const openSearch = () => setIsOpen(true);
  const closeSearch = () => setIsOpen(false);

  return (
    <>
      <button
        type="button"
        className="navSearchBtn"
        onClick={openSearch}
        aria-label="Open search"
        id="navSearchBtn"
      >
        <i className="fas fa-search"></i>
      </button>

      <SearchOverlay
        isOpen={isOpen}
        onClose={closeSearch}
      />
    </>
  );
}