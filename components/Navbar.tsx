// "use client";

// import React, { useState } from 'react';
// import Link from 'next/link';

// const Navbar = () => {
//   const [isOpen, setIsOpen] = useState(false);

//   return (
//     // Background full width-la irukkum
//     <nav className="w-full bg-white border-b border-gray-100 sticky top-0 z-50">
      
//       {/* Centered Container: Max width 1440px, Middle-la nikkum */}
//       <div className="max-w-[1900px] mx-auto px-[20px] md:px-[32px] py-[15px] md:py-[20px] flex justify-between items-center">
        
//         {/* 1. LOGO SECTION (Left side of 1440px) */}
//         <div className="flex items-center gap-2">
//           <div className="w-[45px] h-[48px] md:w-[67.5px] md:h-[72px]">
//              <img src="/logo.png" alt="Logo" className="w-full h-full object-contain" />
//           </div>
//           <div className="w-[80px] h-[32px] md:w-[121px] md:h-[48px]">
//              <img src="/faava.png" alt="FAAVA" className="w-full h-full object-contain" />
//           </div>
//         </div>

//         {/* 2. RIGHT SIDE GROUP (Links + Search - Right side of 1440px) */}
//         <div className="hidden md:flex items-center gap-[48px]">
          
//           {/* NAVIGATION LINKS */}
//           <div className="flex items-center gap-[32px]">
//             {/* Home with Underline */}
//             <div className="relative flex flex-col items-center">
//               <Link href="/" className="text-[16px] font-[600] home-gradient-text uppercase pb-1">
//                 Home
//               </Link>
//               {/* Underline Line from Figma */}
//               <div className="absolute -bottom-1 w-full h-[2.5px] bg-gradient-to-r from-[#D4AF37] to-[#F5E0A3]"></div>
//             </div>

//             {['About Us', 'Products', 'Services', 'Popular Area', 'Contact'].map((item) => (
//               <Link 
//                 key={item} 
//                 href={`/${item.toLowerCase().replace(/\s+/g, '-')}`}
//                 className="text-[#0E2824] text-[16px] font-[600] leading-normal whitespace-nowrap hover:opacity-70 transition-all"
//               >
//                 {item}
//               </Link>
//             ))}
//           </div>

//           {/* SEARCH BAR ICON BOX */}
//           <div className="flex w-[56px] h-[56px] justify-center items-center rounded-[12px] bg-[#061210] cursor-pointer hover:bg-black transition-all">
//             <img src="/search-normal (1).svg" alt="Search" className="w-[24px] h-[24px]" />
//           </div>

//         </div>

//         {/* MOBILE HAMBURGER ICON (Visible ONLY on Mobile) */}
//         <div className="flex md:hidden cursor-pointer" onClick={() => setIsOpen(!isOpen)}>
//           <img src="/menu (1).svg" alt="Menu" className="w-[32px] h-[32px]" />
//         </div>
//       </div>

//       {/* MOBILE DROPDOWN MENU */}
//       {isOpen && (
//         <div className="absolute top-full left-0 w-full bg-white shadow-xl border-t border-gray-100 p-6 flex flex-col gap-6 md:hidden z-[100]">
//           <Link href="/" className="text-[18px] font-[600] home-gradient-text" onClick={() => setIsOpen(false)}>
//             Home
//           </Link>
//           {['About Us', 'Products', 'Services', 'Popular Area', 'Contact'].map((item) => (
//             <Link 
//               key={item} 
//               href={`/${item.toLowerCase().replace(/\s+/g, '-')}`}
//               className="text-[#0E2824] text-[18px] font-[600]"
//               onClick={() => setIsOpen(false)}
//             >
//               {item}
//             </Link>
//           ))}
//           <div className="flex items-center gap-2 p-4 bg-[#061210] rounded-xl justify-center text-white">
//              <img src="/search-normal (1).svg" alt="Search icon" className="w-5 h-5 invert" />
//              <span>Search</span>
//           </div>
//         </div>
//       )}
//     </nav>
//   );
// };

// export default Navbar;



// "use client";

// import React, { useState } from 'react';
// import Link from 'next/link';

// const Navbar = () => {
//   const [isOpen, setIsOpen] = useState(false);

//   return (
//     // Background full width
//     <nav className="w-full bg-white border-b border-gray-100 sticky top-0 z-50">
      
//       {/* Container: Max width 1900px */}
//       <div className="max-w-[1900px] mx-auto px-[20px] lg:px-[32px] py-[15px] lg:py-[20px] flex justify-between items-center">
        
//         {/* 1. LOGO SECTION */}
//         <div className="flex items-center gap-2">
//           {/* Logo sizes adjusted: remains small until 'lg' (desktop) */}
//           <div className="w-[45px] h-[48px] lg:w-[67.5px] lg:h-[72px]">
//              <img src="/logo.png" alt="Logo" className="w-full h-full object-contain" />
//           </div>
//           <div className="w-[80px] h-[32px] lg:w-[121px] lg:h-[48px]">
//              <img src="/faava.png" alt="FAAVA" className="w-full h-full object-contain" />
//           </div>
//         </div>

//         {/* 2. RIGHT SIDE GROUP (Hidden on Mobile & iPad - visible only on Large screens) */}
//         {/* Changed 'md:flex' to 'lg:flex' to hide this on iPads */}
//         <div className="hidden lg:flex items-center gap-[48px]">
          
//           {/* NAVIGATION LINKS */}
//           <div className="flex items-center gap-[32px]">
//             {/* Home with Underline */}
//             <div className="relative flex flex-col items-center">
//               <Link href="/" className="text-[16px] font-[600] home-gradient-text uppercase pb-1">
//                 Home
//               </Link>
//               <div className="absolute -bottom-1 w-full h-[2.5px] bg-gradient-to-r from-[#D4AF37] to-[#F5E0A3]"></div>
//             </div>

//             {['About Us', 'Products', 'Services', 'Popular Area', 'Contact'].map((item) => (
//               <Link 
//                 key={item} 
//                 href={`/${item.toLowerCase().replace(/\s+/g, '-')}`}
//                 className="text-[#0E2824] text-[16px] font-[600] leading-normal whitespace-nowrap hover:opacity-70 transition-all"
//               >
//                 {item}
//               </Link>
//             ))}
//           </div>

//           {/* SEARCH BAR ICON BOX */}
//           <div className="flex w-[56px] h-[56px] justify-center items-center rounded-[12px] bg-[#061210] cursor-pointer hover:bg-black transition-all">
//             <img src="/search-normal (1).svg" alt="Search" className="w-[24px] h-[24px]" />
//           </div>
//         </div>

//         {/* MOBILE & IPAD HAMBURGER ICON */}
//         {/* Changed 'md:hidden' to 'lg:hidden' so it shows on iPad */}
//         <div className="flex lg:hidden cursor-pointer" onClick={() => setIsOpen(!isOpen)}>
//           <img src="/menu (1).svg" alt="Menu" className="w-[32px] h-[32px]" />
//         </div>
//       </div>

//       {/* MOBILE & IPAD DROPDOWN MENU */}
//       {/* Changed 'md:hidden' to 'lg:hidden' */}
//       {isOpen && (
//         <div className="absolute top-full left-0 w-full bg-white shadow-xl border-t border-gray-100 p-6 flex flex-col gap-6 lg:hidden z-[100]">
//           <Link href="/" className="text-[18px] font-[600] home-gradient-text" onClick={() => setIsOpen(false)}>
//             Home
//           </Link>
//           {['About Us', 'Products', 'Services', 'Popular Area', 'Contact'].map((item) => (
//             <Link 
//               key={item} 
//               href={`/${item.toLowerCase().replace(/\s+/g, '-')}`}
//               className="text-[#0E2824] text-[18px] font-[600]"
//               onClick={() => setIsOpen(false)}
//             >
//               {item}
//             </Link>
//           ))}
//           <div className="flex items-center gap-2 p-4 bg-[#061210] rounded-xl justify-center text-white">
//              <img src="/search-normal (1).svg" alt="Search icon" className="w-5 h-5 invert" />
//              <span>Search</span>
//           </div>
//         </div>
//       )}
//     </nav>
//   );
// };

// export default Navbar;  



"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import siteData from '../data/siteData.json'; 

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  
  const { logos, navLinks, icons } = siteData.navbar;

  return (
    <nav className="w-full bg-white border-b border-gray-100 sticky top-0 z-50">
      
      <div className="max-w-[1900px] mx-auto px-[20px] lg:px-[32px] py-[15px] lg:py-[20px] flex justify-between items-center">
        
        {/* 1. LOGO SECTION */}
        <div className="flex items-center gap-2">
          <div className="w-[45px] h-[48px] lg:w-[67.5px] lg:h-[72px]">
             <img src={logos.emblem} alt="Logo" className="w-full h-full object-contain" />
          </div>
          <div className="w-[80px] h-[32px] lg:w-[121px] lg:h-[48px]">
             <img src={logos.brandName} alt="FAAVA" className="w-full h-full object-contain" />
          </div>
        </div>

        {/* 2. RIGHT SIDE GROUP (Desktop & Large Screen) */}
        <div className="hidden lg:flex items-center gap-[48px]">
          
          <div className="flex items-center gap-[32px]">
            {/* Home Link - Static (Optional: can also move to JSON) */}
            <div className="relative flex flex-col items-center">
              <Link href="/" className="text-[16px] font-[600] home-gradient-text uppercase pb-1">
                Home
              </Link>
              <div className="absolute -bottom-1 w-full h-[2.5px] bg-gradient-to-r from-[#D4AF37] to-[#F5E0A3]"></div>
            </div>

            {/* Other links from JSON mapping */}
            {navLinks.map((item, index) => (
              <Link 
                key={index} 
                href={item.path}
                className="text-[#0E2824] text-[16px] font-[600] leading-normal whitespace-nowrap hover:opacity-70 transition-all"
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* SEARCH BAR */}
          <div className="flex w-[56px] h-[56px] justify-center items-center rounded-[12px] bg-[#061210] cursor-pointer hover:bg-black transition-all">
            <img src={icons.search} alt="Search" className="w-[24px] h-[24px]" />
          </div>
        </div>

        {/* MOBILE & IPAD MENU ICON (Visible on iPad) */}
        <div className="flex lg:hidden cursor-pointer" onClick={() => setIsOpen(!isOpen)}>
          <img src={icons.menu} alt="Menu" className="w-[32px] h-[32px]" />
        </div>
      </div>

      {/* MOBILE & IPAD DROPDOWN */}
      {isOpen && (
        <div className="absolute top-full left-0 w-full bg-white shadow-xl border-t border-gray-100 p-6 flex flex-col gap-6 lg:hidden z-[100]">
          <Link href="/" className="text-[18px] font-[600] home-gradient-text" onClick={() => setIsOpen(false)}>
            Home
          </Link>
          {navLinks.map((item, index) => (
            <Link 
              key={index} 
              href={item.path}
              className="text-[#0E2824] text-[18px] font-[600]"
              onClick={() => setIsOpen(false)}
            >
              {item.name}
            </Link>
          ))}
          <div className="flex items-center gap-2 p-4 bg-[#061210] rounded-xl justify-center text-white">
             <img src={icons.search} alt="Search icon" className="w-5 h-5 invert" />
             <span>Search</span>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;