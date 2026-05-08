// "use client";

// import React from 'react';
// import Image from 'next/image';

// const Hero = () => {
//   return (
//     <section className="w-full max-w-[1600px] mx-auto px-[16px] md:px-[32px] mt-[60px] md:mt-[100px] mb-[100px] relative font-lexend md:overflow-visible overflow-x-clip">
      
//       {/* 1. MAIN HERO BOX */}
//       <div 
//         className="w-full h-auto min-h-[500px] md:h-[480px] rounded-[32px] relative flex flex-col md:flex-row items-center p-4 md:px-[32px] gap-8 md:gap-0 md:overflow-visible"
//         style={{
//           background: `linear-gradient(90deg, rgba(94, 111, 108, 0.95) 19.79%, rgba(251, 205, 97, 0.95) 100%)`,
//         }}
//       >

//         {/* 2. LEFT SIDE CONTENT */}
//         <div className="relative z-20 w-full md:w-[50%] flex flex-col justify-start h-full pt-[40px] md:pt-[60px] md:pl-[32px] items-start">
//           <h1 className="text-white text-[30px] md:text-[50px] font-[700] leading-normal md:leading-[1.3] tracking-[-0.8px] md:tracking-[-1px] mb-[24px] self-stretch">
//             Masters of <br />
//             Consistency and <br />
//             <span className="text-[#FAC03A]">Quality.</span>
//             <span className="ml-2 inline-block">🤩</span>
//           </h1>

//           <div className="flex flex-col md:flex-row items-start md:items-center gap-8 md:gap-[40px] mb-[40px] self-stretch">
//             <div className="flex flex-row items-center gap-3">
//               <span className="text-white text-[24px] md:text-[32px] font-[600] md:font-[700]">500k+</span>
//               <p className="text-white text-[14px] opacity-90 max-w-[80px]">Users use this app</p>
//             </div>
//             <div className="flex flex-row items-center gap-3">
//               <span className="text-white text-[24px] md:text-[32px] font-[600] md:font-[700]">20k+</span>
//               <p className="text-white text-[14px] opacity-90 max-w-[100px]">Users review this app</p>
//             </div>
//           </div>
//         </div>

//         {/* 3. HERO HOUSE IMAGE */}
//         <div 
//           className="absolute z-10 pointer-events-none md:top-1/2 md:-translate-y-1/2 md:right-[-40px] md:bottom-auto"
//           style={{
//             width: '720px', 
//             height: '540px',
//             left: 'var(--m-left, -216px)',
//             bottom: '0',
//           }}
//         >
//           <img 
//             src="/pngegg (2).png" 
//             alt="House" 
//             className="w-full h-full object-contain" 
//             // படத்தின் நிழல் (Drop shadow) நீக்கப்பட்டது
//           />
          
//           <style jsx>{`
//             div { --m-left: -216px; }
//             @media (min-width: 768px) {
//               div { 
//                 width: 950px !important; 
//                 height: 650px !important; 
//                 left: auto !important; 
//               }
//             }
//           `}</style>
//         </div>

//         <div className="relative md:absolute bottom-0 md:bottom-[40px] md:left-[60px] z-30 flex flex-col md:flex-row w-full md:w-auto p-6 md:p-[12px] items-start md:items-center gap-5 md:gap-[12px] rounded-[16px] md:rounded-[20px] bg-white backdrop-blur-[6px] shadow-[0px_10px_30px_rgba(0,0,0,0.15)] mb-4 md:mb-0">
          
//           {/* Small Box 1 */}
//           <div className="flex h-16 md:h-[72px] px-4 items-center gap-4 rounded-[12px] border border-[#FBCD61] bg-white cursor-pointer w-[150px] md:w-auto md:min-w-[130px] flex-shrink-0">
//             <div className="flex flex-col flex-1">
//               <span className="text-[#0E2824] text-[14px]">Buy</span>
//               <span className="text-[#0E2824] text-[16px] font-[600]">Rent</span>
//             </div>
//             <Image src="/arrow-bottom (1).svg" width={24} height={24} alt="icon" />
//           </div>

//           {/* Small Box 2 */}
//           <div className="flex h-16 md:h-[72px] px-4 items-center gap-4 rounded-[12px] border border-[#FBCD61] bg-white cursor-pointer w-[170px] md:w-auto md:min-w-[180px] flex-shrink-0">
//             <div className="flex flex-col flex-1">
//               <span className="text-[#0E2824] text-[14px]">Property Type</span>
//               <span className="text-[#0E2824] text-[16px] font-[600]">Apartment</span>
//             </div>
//             <Image src="/arrow-bottom (1).svg" width={24} height={24} alt="icon" />
//           </div>

//           {/* Small Box 3 */}
//           <div className="flex h-16 md:h-[72px] px-4 items-center gap-4 rounded-[12px] border border-[#FBCD61] bg-white cursor-pointer w-[260px] md:w-auto md:min-w-[200px] flex-shrink-0">
//             <div className="flex flex-col flex-1">
//               <span className="text-[#0E2824] text-[14px]">Price</span>
//               <span className="text-[#0E2824] text-[16px] font-[600]">$2000 - $4000</span>
//             </div>
//             <Image src="/arrow-bottom (1).svg" width={24} height={24} alt="icon" />
//           </div>

//           {/* Search Button */}
//           <button className="flex h-16 md:h-[72px] w-[260px] md:w-auto px-8 md:px-[48px] justify-center items-center rounded-[12px] bg-[#0E2824] flex-shrink-0">
//             <span className="text-white font-montserrat text-[20px] font-[500]">Search</span>
//           </button>
//         </div>

//       </div>
//     </section>
//   );
// };

// export default Hero;



// "use client";

// import React from 'react';
// import Image from 'next/image';

// const Hero = () => {
//   return (
//     // <section className="w-full max-w-[1600px] mx-auto px-[16px] md:px-[32px] mt-[60px] md:mt-[100px] mb-[100px] relative font-lexend md:overflow-visible overflow-x-clip">
// <section className="w-full max-w-[1600px] mx-auto px-[16px] md:px-[32px] mt-[60px] md:mt-[100px] mb-[40px] md:mb-[50px] relative font-lexend md:overflow-visible overflow-x-clip">
//       {/* 1. MAIN HERO BOX */}
//       {/* md:h-auto combined with md:min-h adds safety for iPad */}
//       <div 
//         className="w-full h-auto min-h-[500px] md:h-[480px] rounded-[32px] relative flex flex-col md:flex-row items-center p-4 md:px-[32px] gap-8 md:gap-0 md:overflow-visible"
//         style={{
//           background: `linear-gradient(90deg, rgba(94, 111, 108, 0.95) 19.79%, rgba(251, 205, 97, 0.95) 100%)`,
//         }}
//       >

//         {/* 2. LEFT SIDE CONTENT */}
//         <div className="relative z-20 w-full md:w-[50%] flex flex-col justify-start h-full pt-[40px] md:pt-[60px] md:pl-[32px] items-start">
//           <h1 className="text-white text-[30px] md:text-[45px] lg:text-[50px] font-[700] leading-normal md:leading-[1.2] lg:leading-[1.3] tracking-[-0.8px] md:tracking-[-1px] mb-[24px] self-stretch">
//             Masters of <br />
//             Consistency and <br />
//             <span className="text-[#FAC03A]">Quality.</span>
//             <span className="ml-2 inline-block">🤩</span>
//           </h1>

//           <div className="flex flex-col md:flex-row items-start md:items-center gap-8 md:gap-[30px] lg:gap-[40px] mb-[40px] self-stretch">
//             <div className="flex flex-row items-center gap-3">
//               <span className="text-white text-[24px] md:text-[32px] font-[600] md:font-[700]">500k+</span>
//               <p className="text-white text-[14px] opacity-90 max-w-[80px]">Users use this app</p>
//             </div>
//             <div className="flex flex-row items-center gap-3">
//               <span className="text-white text-[24px] md:text-[32px] font-[600] md:font-[700]">20k+</span>
//               <p className="text-white text-[14px] opacity-90 max-w-[100px]">Users review this app</p>
//             </div>
//           </div>
//         </div>

//         {/* 3. HERO HOUSE IMAGE */}
//         <div 
//           className="absolute z-10 pointer-events-none md:top-1/2 md:-translate-y-1/2 md:right-[-40px] md:bottom-auto"
//           style={{
//             width: '720px', 
//             height: '540px',
//             left: 'var(--m-left, -216px)',
//             bottom: '0',
//           }}
//         >
//           <img 
//             src="/pngegg (2).png" 
//             alt="House" 
//             className="w-full h-full object-contain" 
//           />
          
//           <style jsx>{`
//             div { --m-left: -216px; }
//             @media (min-width: 768px) {
//               div { 
//                 width: 750px !important; /* iPad-க்கு சிறிய அளவு */
//                 height: 550px !important; 
//                 left: auto !important; 
//               }
//             }
//             @media (min-width: 1024px) {
//               div { 
//                 width: 950px !important; /* Desktop-க்கு பழைய அளவு */
//                 height: 650px !important; 
//               }
//             }
//           `}</style>
//         </div>

//         {/* 4. SEARCH BAR SECTION - Fixed for iPad */}
//         <div className="relative md:absolute bottom-0 md:bottom-[30px] lg:bottom-[40px] md:left-[20px] lg:left-[60px] z-30 flex flex-col md:flex-row w-full md:w-auto p-6 md:p-[8px] lg:p-[12px] items-start md:items-center gap-5 md:gap-[8px] lg:gap-[12px] rounded-[16px] md:rounded-[20px] bg-white backdrop-blur-[6px] shadow-[0px_10px_30px_rgba(0,0,0,0.15)] mb-4 md:mb-0">
          
//           {/* Small Box 1 */}
//           <div className="flex h-16 md:h-[65px] lg:h-[72px] px-4 items-center gap-4 rounded-[12px] border border-[#FBCD61] bg-white cursor-pointer w-[150px] md:w-auto md:min-w-[110px] lg:min-w-[130px] flex-shrink-0">
//             <div className="flex flex-col flex-1">
//               <span className="text-[#0E2824] text-[12px] lg:text-[14px]">Buy</span>
//               <span className="text-[#0E2824] text-[14px] lg:text-[16px] font-[600]">Rent</span>
//             </div>
//             <Image src="/arrow-bottom (1).svg" width={20} height={20} alt="icon" />
//           </div>

//           {/* Small Box 2 */}
//           <div className="flex h-16 md:h-[65px] lg:h-[72px] px-4 items-center gap-4 rounded-[12px] border border-[#FBCD61] bg-white cursor-pointer w-[170px] md:w-auto md:min-w-[150px] lg:min-w-[180px] flex-shrink-0">
//             <div className="flex flex-col flex-1">
//               <span className="text-[#0E2824] text-[12px] lg:text-[14px]">Property Type</span>
//               <span className="text-[#0E2824] text-[14px] lg:text-[16px] font-[600]">Apartment</span>
//             </div>
//             <Image src="/arrow-bottom (1).svg" width={20} height={20} alt="icon" />
//           </div>

//           {/* Small Box 3 */}
//           <div className="flex h-16 md:h-[65px] lg:h-[72px] px-4 items-center gap-4 rounded-[12px] border border-[#FBCD61] bg-white cursor-pointer w-[260px] md:w-auto md:min-w-[170px] lg:min-w-[200px] flex-shrink-0">
//             <div className="flex flex-col flex-1">
//               <span className="text-[#0E2824] text-[12px] lg:text-[14px]">Price</span>
//               <span className="text-[#0E2824] text-[14px] lg:text-[16px] font-[600]">$2000 - $4000</span>
//             </div>
//             <Image src="/arrow-bottom (1).svg" width={20} height={20} alt="icon" />
//           </div>

//           {/* Search Button */}
//           <button className="flex h-16 md:h-[65px] lg:h-[72px] w-[260px] md:w-auto px-8 md:px-[30px] lg:px-[48px] justify-center items-center rounded-[12px] bg-[#0E2824] flex-shrink-0">
//             <span className="text-white font-montserrat text-[18px] lg:text-[20px] font-[500]">Search</span>
//           </button>
//         </div>

//       </div>
//     </section>
//   );
// };

// export default Hero;



// "use client";

// import React from 'react';
// import Image from 'next/image';
// import siteData from '../data/siteData.json';

// const Hero = () => {
//   const { title, stats, houseImage, search } = siteData.hero;

//   return (
//     <section className="w-full max-w-[1600px] mx-auto px-[16px] md:px-[32px] mt-[60px] md:mt-[100px] mb-[40px] md:mb-[50px] relative font-lexend md:overflow-visible overflow-x-clip">
      
//       {/* 1. MAIN HERO BOX */}
//       <div 
//         className="w-full h-auto min-h-[500px] md:h-[480px] rounded-[32px] relative flex flex-col md:flex-row items-center p-4 md:px-[32px] gap-8 md:gap-0 md:overflow-visible"
//         style={{
//           background: `linear-gradient(90deg, rgba(94, 111, 108, 0.95) 19.79%, rgba(251, 205, 97, 0.95) 100%)`,
//         }}
//       >

//         {/* 2. LEFT SIDE CONTENT */}
//         <div className="relative z-20 w-full md:w-[50%] flex flex-col justify-start h-full pt-[40px] md:pt-[60px] md:pl-[32px] items-start">
//           <h1 className="text-white text-[30px] md:text-[45px] lg:text-[50px] font-[700] leading-normal md:leading-[1.2] lg:leading-[1.3] tracking-[-0.8px] md:tracking-[-1px] mb-[24px] self-stretch">
//             {title.line1} <br />
//             {title.line2} <br />
//             <span className="text-[#FAC03A]">{title.highlight}</span>
//             <span className="ml-2 inline-block">{title.emoji}</span>
//           </h1>

//           <div className="flex flex-col md:flex-row items-start md:items-center gap-8 md:gap-[30px] lg:gap-[40px] mb-[40px] self-stretch">
//             {stats.map((stat, index) => (
//               <div key={index} className="flex flex-row items-center gap-3">
//                 <span className="text-white text-[24px] md:text-[32px] font-[600] md:font-[700]">{stat.value}</span>
//                 <p className="text-white text-[14px] opacity-90 max-w-[80px]">{stat.label}</p>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* 3. HERO HOUSE IMAGE */}
//         <div 
//           className="absolute z-10 pointer-events-none md:top-1/2 md:-translate-y-1/2 md:right-[-40px] md:bottom-auto"
//           style={{
//             width: '720px', 
//             height: '540px',
//             left: 'var(--m-left, -216px)',
//             bottom: '0',
//           }}
//         >
//           <img 
//             src={houseImage} 
//             alt="House" 
//             className="w-full h-full object-contain" 
//           />
          
//           <style jsx>{`
//             div { --m-left: -216px; }
//             @media (min-width: 768px) {
//               div { 
//                 width: 750px !important; 
//                 height: 550px !important; 
//                 left: auto !important; 
//               }
//             }
//             @media (min-width: 1024px) {
//               div { 
//                 width: 950px !important; 
//                 height: 650px !important; 
//               }
//             }
//           `}</style>
//         </div>

//         {/* 4. SEARCH BAR SECTION */}
//         <div className="relative md:absolute bottom-0 md:bottom-[30px] lg:bottom-[40px] md:left-[20px] lg:left-[60px] z-30 flex flex-col md:flex-row w-full md:w-auto p-6 md:p-[8px] lg:p-[12px] items-start md:items-center gap-5 md:gap-[8px] lg:gap-[12px] rounded-[16px] md:rounded-[20px] bg-white backdrop-blur-[6px] shadow-[0px_10px_30px_rgba(0,0,0,0.15)] mb-4 md:mb-0">
          
//           {/* Box 1 */}
//           <div className="flex h-16 md:h-[65px] lg:h-[72px] px-4 items-center gap-4 rounded-[12px] border border-[#FBCD61] bg-white cursor-pointer w-[150px] md:w-auto md:min-w-[110px] lg:min-w-[130px] flex-shrink-0">
//             <div className="flex flex-col flex-1">
//               <span className="text-[#0E2824] text-[12px] lg:text-[14px]">{search.buyRent.label}</span>
//               <span className="text-[#0E2824] text-[14px] lg:text-[16px] font-[600]">{search.buyRent.value}</span>
//             </div>
//             <Image src="/arrow-bottom (1).svg" width={20} height={20} alt="icon" />
//           </div>

//           {/* Box 2 */}
//           <div className="flex h-16 md:h-[65px] lg:h-[72px] px-4 items-center gap-4 rounded-[12px] border border-[#FBCD61] bg-white cursor-pointer w-[170px] md:w-auto md:min-w-[150px] lg:min-w-[180px] flex-shrink-0">
//             <div className="flex flex-col flex-1">
//               <span className="text-[#0E2824] text-[12px] lg:text-[14px]">{search.propertyType.label}</span>
//               <span className="text-[#0E2824] text-[14px] lg:text-[16px] font-[600]">{search.propertyType.value}</span>
//             </div>
//             <Image src="/arrow-bottom (1).svg" width={20} height={20} alt="icon" />
//           </div>

//           {/* Box 3 */}
//           <div className="flex h-16 md:h-[65px] lg:h-[72px] px-4 items-center gap-4 rounded-[12px] border border-[#FBCD61] bg-white cursor-pointer w-[260px] md:w-auto md:min-w-[170px] lg:min-w-[200px] flex-shrink-0">
//             <div className="flex flex-col flex-1">
//               <span className="text-[#0E2824] text-[12px] lg:text-[14px]">{search.price.label}</span>
//               <span className="text-[#0E2824] text-[14px] lg:text-[16px] font-[600]">{search.price.value}</span>
//             </div>
//             <Image src="/arrow-bottom (1).svg" width={20} height={20} alt="icon" />
//           </div>

//           {/* Search Button */}
//           <button className="flex h-16 md:h-[65px] lg:h-[72px] w-[260px] md:w-auto px-8 md:px-[30px] lg:px-[48px] justify-center items-center rounded-[12px] bg-[#0E2824] flex-shrink-0 transition-colors hover:bg-black">
//             <span className="text-white font-montserrat text-[18px] lg:text-[20px] font-[500]">{search.btnText}</span>
//           </button>
//         </div>

//       </div>
//     </section>
//   );
// };

// export default Hero;



// "use client";

// import React, { useState, useRef, useEffect } from 'react';
// import Image from 'next/image';
// import siteData from '../data/siteData.json';

// const Hero = () => {
//   const { title, stats, houseImage, search } = siteData.hero;

//   // --- Dropdown Logic ---
//   const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
//   const [selectedBuyRent, setSelectedBuyRent] = useState(search.buyRent.value);
//   const [selectedProperty, setSelectedProperty] = useState(search.propertyType.value);
//   const [selectedPrice, setSelectedPrice] = useState(search.price.value);
//   const dropdownRef = useRef<HTMLDivElement>(null);

//   useEffect(() => {
//     const closeMenu = (e: MouseEvent) => {
//       if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
//         setActiveDropdown(null);
//       }
//     };
//     document.addEventListener("mousedown", closeMenu);
//     return () => document.removeEventListener("mousedown", closeMenu);
//   }, []);

//   const options = {
//     buyRent: ["Buy", "Rent", "Sell"],
//     propertyType: ["Apartment", "Villa", "Townhouse"],
//     price: ["$1000 - $2000", "$2000 - $4000", "$4000 - $8000"]
//   };

//   return (
//     <section className="w-full max-w-[1800px] mx-auto px-[16px] md:px-[32px] mt-[60px] md:mt-[100px] mb-[40px] md:mb-[50px] relative font-lexend md:overflow-visible overflow-x-clip">
      
//       <div 
//         className="w-full h-auto min-h-[500px] md:h-[480px] rounded-[32px] relative flex flex-col md:flex-row items-center p-4 md:px-[32px] gap-8 md:gap-0 md:overflow-visible"
//         style={{
//           background: `linear-gradient(90deg, rgba(94, 111, 108, 0.95) 19.79%, rgba(251, 205, 97, 0.95) 100%)`,
//         }}
//       >

//         {/* LEFT CONTENT */}
//         <div className="relative z-20 w-full md:w-[50%] flex flex-col justify-start h-full pt-[40px] md:pt-[60px] md:pl-[32px] items-start">
//           <h1 className="text-white text-[30px] md:text-[45px] lg:text-[50px] font-[700] leading-normal md:leading-[1.2] lg:leading-[1.3] tracking-[-0.8px] md:tracking-[-1px] mb-[24px] self-stretch">
//             {title.line1} <br />
//             {title.line2} <br />
//             <span className="text-[#FAC03A]">{title.highlight}</span>
//             <span className="ml-2 inline-block">{title.emoji}</span>
//           </h1>

//           {/* Stats Container */}
//           <div className="flex flex-row md:flex-row items-start md:items-center gap-8 md:gap-[30px] lg:gap-[40px] mb-[40px] self-stretch">
//             {stats.map((stat: any, index: number) => (
//               /* Fix: iPhone-ல் flex-col (மேல் கீழ்), Desktop-ல் md:flex-row (பக்கவாட்டில்) */
//               <div key={index} className="flex flex-col md:flex-row items-start md:items-center gap-1 md:gap-3">
//                 <span className="text-white text-[24px] md:text-[32px] font-[600] md:font-[700]">{stat.value}</span>
//                 <p className="text-white text-[14px] opacity-90 leading-tight whitespace-nowrap md:whitespace-normal md:max-w-[100px]">
//                   {stat.label}
//                 </p>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* HERO HOUSE IMAGE */}
//         <div 
//           className="absolute z-10 pointer-events-none md:top-1/2 md:-translate-y-1/2 md:right-[-40px] md:bottom-auto"
//           style={{ width: '720px', height: '540px', left: 'var(--m-left, -216px)', bottom: '0' }}
//         >
//           <img src={houseImage} alt="House" className="w-full h-full object-contain" />
//           <style jsx>{`
//             div { --m-left: -216px; }
//             @media (min-width: 768px) { div { width: 750px !important; height: 550px !important; left: auto !important; } }
//             @media (min-width: 1024px) { div { width: 950px !important; height: 650px !important; } }
//           `}</style>
//         </div>

//         {/* SEARCH BAR SECTION */}
//         {/* <div ref={dropdownRef} className="relative md:absolute bottom-0 md:bottom-[30px] lg:bottom-[40px] md:left-[20px] lg:left-[60px] z-30 flex flex-col md:flex-row w-full md:w-auto p-6 md:p-[8px] lg:p-[12px] items-start md:items-center gap-5 md:gap-[8px] lg:gap-[12px] rounded-[16px] md:rounded-[20px] bg-white backdrop-blur-[6px] shadow-[0px_10px_30px_rgba(0,0,0,0.15)] mb-4 md:mb-0"> */}
//         <div 
//   ref={dropdownRef} 
//   className="relative md:absolute bottom-0 md:bottom-[30px] lg:bottom-[40px] md:left-[20px] lg:left-[60px] z-30 flex flex-col md:flex-row w-full lg:w-full lg:max-w-[800px] p-6 md:p-[8px] lg:p-[12px] items-start md:items-center gap-5 md:gap-[8px] lg:gap-[20px] rounded-[16px] md:rounded-[20px] bg-white backdrop-blur-[6px] shadow-[0px_10px_30px_rgba(0,0,0,0.15)] mb-4 md:mb-0"
// >
          
//           {/* Dropdown Boxes (Buy, Property, Price) */}
//           <div className="relative w-full md:w-auto lg:flex-1">
//             <div onClick={() => setActiveDropdown(activeDropdown === '1' ? null : '1')} className="flex h-16 md:h-[65px] lg:h-[72px] px-4 items-center gap-4 rounded-[12px] border border-[#FBCD61] bg-white cursor-pointer w-[150px] md:w-auto md:min-w-[110px] lg:min-w-[130px] flex-shrink-0">
//               <div className="flex flex-col flex-1">
//                 <span className="text-[#0E2824] text-[12px] lg:text-[14px]">{search.buyRent.label}</span>
//                 <span className="text-[#0E2824] text-[14px] lg:text-[16px] font-[600]">{selectedBuyRent}</span>
//               </div>
//               <Image src="/arrow-bottom (1).svg" width={20} height={20} alt="icon" className={activeDropdown === '1' ? 'rotate-180' : ''} />
//             </div>
//             {activeDropdown === '1' && (
//               <div className="absolute top-full left-0 w-full bg-white border border-gray-100 rounded-lg shadow-lg z-50 mt-1">
//                 {options.buyRent.map(o => <div key={o} onClick={() => {setSelectedBuyRent(o); setActiveDropdown(null)}} className="px-4 py-2 hover:bg-gray-50 cursor-pointer">{o}</div>)}
//               </div>
//             )}
//           </div>

//           <div className="relative w-full md:w-auto lg:flex-1">
//             <div onClick={() => setActiveDropdown(activeDropdown === '2' ? null : '2')} className="flex h-16 md:h-[65px] lg:h-[72px] px-4 items-center gap-4 rounded-[12px] border border-[#FBCD61] bg-white cursor-pointer w-[170px] md:w-auto md:min-w-[150px] lg:min-w-[180px] flex-shrink-0">
//               <div className="flex flex-col flex-1">
//                 <span className="text-[#0E2824] text-[12px] lg:text-[14px]">{search.propertyType.label}</span>
//                 <span className="text-[#0E2824] text-[14px] lg:text-[16px] font-[600]">{selectedProperty}</span>
//               </div>
//               <Image src="/arrow-bottom (1).svg" width={20} height={20} alt="icon" className={activeDropdown === '2' ? 'rotate-180' : ''} />
//             </div>
//             {activeDropdown === '2' && (
//               <div className="absolute top-full left-0 w-full bg-white border border-gray-100 rounded-lg shadow-lg z-50 mt-1">
//                 {options.propertyType.map(o => <div key={o} onClick={() => {setSelectedProperty(o); setActiveDropdown(null)}} className="px-4 py-2 hover:bg-gray-50 cursor-pointer">{o}</div>)}
//               </div>
//             )}
//           </div>

//           <div className="relative w-full md:w-auto lg:flex-1">
//             <div onClick={() => setActiveDropdown(activeDropdown === '3' ? null : '3')} className="flex h-16 md:h-[65px] lg:h-[72px] px-4 items-center gap-4 rounded-[12px] border border-[#FBCD61] bg-white cursor-pointer w-[260px] md:w-auto md:min-w-[170px] lg:min-w-[200px] flex-shrink-0">
//               <div className="flex flex-col flex-1">
//                 <span className="text-[#0E2824] text-[12px] lg:text-[14px]">{search.price.label}</span>
//                 <span className="text-[#0E2824] text-[14px] lg:text-[16px] font-[600]">{selectedPrice}</span>
//               </div>
//               <Image src="/arrow-bottom (1).svg" width={20} height={20} alt="icon" className={activeDropdown === '3' ? 'rotate-180' : ''} />
//             </div>
//             {activeDropdown === '3' && (
//               <div className="absolute top-full left-0 w-full bg-white border border-gray-100 rounded-lg shadow-lg z-50 mt-1">
//                 {options.price.map(o => <div key={o} onClick={() => {setSelectedPrice(o); setActiveDropdown(null)}} className="px-4 py-2 hover:bg-gray-50 cursor-pointer">{o}</div>)}
//               </div>
//             )}
//           </div>

//           {/* Search Button */}
//           <button className="flex h-16 md:h-[65px] lg:h-[72px] w-[260px] md:w-auto px-8 md:px-[30px] lg:px-[48px] justify-center items-center rounded-[12px] bg-[#0E2824] flex-shrink-0 transition-colors hover:bg-black">
//             <span className="text-white font-montserrat text-[18px] lg:text-[20px] font-[500]">{search.btnText}</span>
//           </button>
//         </div>

//       </div>
//     </section>
//   );
// };

// export default Hero;


// "use client";

// import React, { useState, useRef, useEffect } from 'react';
// import Image from 'next/image';
// import siteData from '../data/siteData.json';

// const Hero = () => {
//   const { title, stats, houseImage, search } = siteData.hero;

//   const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
//   const [selectedBuyRent, setSelectedBuyRent] = useState(search.buyRent.value);
//   const [selectedProperty, setSelectedProperty] = useState(search.propertyType.value);
//   const [selectedPrice, setSelectedPrice] = useState(search.price.value);
//   const dropdownRef = useRef<HTMLDivElement>(null);

//   useEffect(() => {
//     const closeMenu = (e: MouseEvent) => {
//       if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
//         setActiveDropdown(null);
//       }
//     };
//     document.addEventListener("mousedown", closeMenu);
//     return () => document.removeEventListener("mousedown", closeMenu);
//   }, []);

//   const options = {
//     buyRent: ["Buy", "Rent", "Sell"],
//     propertyType: ["Apartment", "Villa", "Townhouse"],
//     price: ["$2000 - $4000", "$4000 - $8000", "$8000+"]
//   };

//   return (
//     <section className="w-full max-w-[1800px] mx-auto px-[16px] md:px-[32px] lg:px-[60px] mt-[60px] md:mt-[100px] mb-[40px] md:mb-[50px] relative font-lexend">
      
//       <div 
//         className="w-full h-auto min-h-[520px] md:h-[480px] lg:h-[580px] rounded-[32px] relative flex flex-col md:flex-row items-start p-6 lg:p-[80px_60px] gap-8 md:gap-0"
//         style={{
//           background: `linear-gradient(90deg, rgba(94, 111, 108, 0.95) 19.79%, rgba(251, 205, 97, 0.95) 100%)`,
//         }}
//       >

//         {/* LEFT CONTENT */}
//         <div className="relative z-20 w-full lg:w-[55%] flex flex-col justify-start items-start">
//           <h1 className="text-white text-[30px] md:text-[45px] lg:text-[48px] font-[700] leading-[1.5] tracking-[-0.8px] mb-[48px]">
//             {title.line1} <br />
//             {title.line2} <br />
//             <span className="text-[#FAC03A]">{title.highlight}</span>
//             <span className="ml-2 inline-block">{title.emoji}</span>
//           </h1>

//           <div className="flex flex-col md:flex-row items-start gap-6 md:gap-[40px] mb-[64px]">
//             {stats.map((stat: any, index: number) => (
//               <div key={index} className="flex flex-col items-start gap-1">
//                 <span className="text-white text-[24px] md:text-[32px] font-[600] md:font-[700]">{stat.value}</span>
//                 <p className="text-white text-[14px] opacity-90 leading-tight whitespace-nowrap md:whitespace-normal md:max-w-[100px]">
//                   {stat.label}
//                 </p>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* HERO HOUSE IMAGE - FIXED POSITION */}
//         <div className="absolute z-10 pointer-events-none right-0 bottom-0 overflow-hidden lg:overflow-visible
//                         w-full h-[350px] md:w-[850px] md:h-[600px] lg:w-[950px] lg:h-[850px]
//                         md:right-[-20px] lg:right-[-0px] lg:translate-y-[85px]">
//           <img 
//             src={houseImage} 
//             alt="House" 
//             className="w-full h-full object-contain object-right-bottom" 
//           />
//         </div>

//         {/* SEARCH BAR SECTION */}
//         <div 
//           ref={dropdownRef} 
//           className="relative md:absolute bottom-0 md:bottom-[40px] md:left-[60px] z-30 flex flex-col md:flex-row w-full md:w-auto items-start md:items-center bg-white rounded-[16px] shadow-[0px_20px_50px_rgba(0,0,0,0.15)] mb-4 md:mb-0 lg:p-[12px_24px] lg:gap-[20px]"
//         >
//           {/* Dropdown 1 */}
//           <div className="relative w-full md:w-auto">
//             <div onClick={() => setActiveDropdown(activeDropdown === '1' ? null : '1')} className="flex items-center bg-white cursor-pointer rounded-[12px] border border-[#FBCD61] w-full md:w-auto md:min-w-[130px] h-16 lg:h-[64px] px-4 lg:p-[0_16px] gap-4 lg:gap-[16px]">
//               <div className="flex flex-col flex-1">
//                 <span className="text-[#8C9291] text-[12px] lg:text-[14px]">Buy</span>
//                 <span className="text-[#0E2824] text-[16px] font-[600]">{selectedBuyRent}</span>
//               </div>
//               <Image src="/arrow-bottom (1).svg" width={20} height={20} alt="icon" className={activeDropdown === '1' ? 'rotate-180 transition-transform' : 'transition-transform'} />
//             </div>
//             {activeDropdown === '1' && (
//               <div className="absolute top-full left-0 w-full bg-white border border-gray-100 rounded-lg shadow-lg z-50 mt-1">
//                 {options.buyRent.map(o => <div key={o} onClick={() => {setSelectedBuyRent(o); setActiveDropdown(null)}} className="px-4 py-2 hover:bg-gray-50 cursor-pointer">{o}</div>)}
//               </div>
//             )}
//           </div>

//           {/* Dropdown 2 */}
//           <div className="relative w-full md:w-auto">
//             <div onClick={() => setActiveDropdown(activeDropdown === '2' ? null : '2')} className="flex items-center bg-white cursor-pointer rounded-[12px] border border-[#FBCD61] w-full md:w-auto md:min-w-[180px] h-16 lg:h-[64px] px-4 lg:p-[0_16px] gap-4 lg:gap-[16px]">
//               <div className="flex flex-col flex-1">
//                 <span className="text-[#8C9291] text-[12px] lg:text-[14px]">Property Type</span>
//                 <span className="text-[#0E2824] text-[16px] font-[600]">{selectedProperty}</span>
//               </div>
//               <Image src="/arrow-bottom (1).svg" width={20} height={20} alt="icon" className={activeDropdown === '2' ? 'rotate-180 transition-transform' : 'transition-transform'} />
//             </div>
//             {activeDropdown === '2' && (
//               <div className="absolute top-full left-0 w-full bg-white border border-gray-100 rounded-lg shadow-lg z-50 mt-1">
//                 {options.propertyType.map(o => <div key={o} onClick={() => {setSelectedProperty(o); setActiveDropdown(null)}} className="px-4 py-2 hover:bg-gray-50 cursor-pointer">{o}</div>)}
//               </div>
//             )}
//           </div>

//           {/* Dropdown 3 */}
//           <div className="relative w-full md:w-auto">
//             <div onClick={() => setActiveDropdown(activeDropdown === '3' ? null : '3')} className="flex items-center bg-white cursor-pointer rounded-[12px] border border-[#FBCD61] w-full md:w-auto h-16 lg:h-[64px] lg:w-[200px] px-4 lg:p-[0_16px] gap-4 lg:gap-[16px]">
//               <div className="flex flex-col flex-1">
//                 <span className="text-[#8C9291] text-[12px] lg:text-[14px]">Price</span>
//                 <span className="text-[#0E2824] text-[16px] font-[600]">{selectedPrice}</span>
//               </div>
//               <Image src="/arrow-bottom (1).svg" width={20} height={20} alt="icon" className={activeDropdown === '3' ? 'rotate-180 transition-transform' : 'transition-transform'} />
//             </div>
//             {activeDropdown === '3' && (
//               <div className="absolute top-full left-0 w-full bg-white border border-gray-100 rounded-lg shadow-lg z-50 mt-1">
//                 {options.price.map(o => <div key={o} onClick={() => {setSelectedPrice(o); setActiveDropdown(null)}} className="px-4 py-2 hover:bg-gray-50 cursor-pointer">{o}</div>)}
//               </div>
//             )}
//           </div>

//           <button className="flex h-16 lg:h-[64px] w-full md:w-auto px-8 lg:p-[0_48px] justify-center items-center rounded-[12px] bg-[#0E2824] text-white font-lexend text-[18px] lg:text-[20px] font-[600] transition-all hover:bg-black">
//             Search
//           </button>
//         </div>

//       </div>
//     </section>
//   );
// };

// export default Hero;



// "use client";

// import React, { useState, useRef, useEffect } from 'react';
// import Image from 'next/image';
// import siteData from '../data/siteData.json';

// const Hero = () => {
//   const { title, stats, houseImage, search } = siteData.hero;

//   const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
//   const [selectedBuyRent, setSelectedBuyRent] = useState(search.buyRent.value);
//   const [selectedProperty, setSelectedProperty] = useState(search.propertyType.value);
//   const [selectedPrice, setSelectedPrice] = useState(search.price.value);
//   const dropdownRef = useRef<HTMLDivElement>(null);

//   useEffect(() => {
//     const closeMenu = (e: MouseEvent) => {
//       if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
//         setActiveDropdown(null);
//       }
//     };
//     document.addEventListener("mousedown", closeMenu);
//     return () => document.removeEventListener("mousedown", closeMenu);
//   }, []);

//   const options = {
//     buyRent: ["Buy", "Rent", "Sell"],
//     propertyType: ["Apartment", "Villa", "Townhouse"],
//     price: ["$2000 - $4000", "$4000 - $8000", "$8000+"]
//   };

//   return (
//     // <section className="w-full max-w-[1800px] mx-auto px-[16px] md:px-[32px] lg:px-[60px] mt-[60px] md:mt-[100px] mb-[40px] md:mb-[50px] relative font-lexend md:overflow-visible overflow-x-clip">
// <section className="w-full max-w-[1800px] mx-auto px-[16px] md:px-[32px] lg:px-[60px] mt-[20px] md:mt-[70px] mb-[40px] md:mb-[50px] relative font-lexend md:overflow-visible overflow-x-clip">
//       <div 
//         className="w-full h-auto min-h-[520px] md:h-[480px] lg:h-[580px] rounded-[32px] relative flex flex-col md:flex-row items-start p-6 lg:p-[80px_60px] gap-8 md:gap-0"
//         style={{
//           background: `linear-gradient(90deg, rgba(94, 111, 108, 0.95) 19.79%, rgba(251, 205, 97, 0.95) 100%)`,
//         }}
//       >

//         {/* LEFT CONTENT */}
//         <div className="relative z-20 w-full lg:w-[55%] flex flex-col justify-start items-start">
//           <h1 className="text-white text-[30px] md:text-[45px] lg:text-[48px] font-[700] leading-[1.2] lg:leading-[1.6] tracking-[-0.8px] mb-[38px]">
//             {title.line1} <br />
//             {title.line2} <br />
//             <span className="text-[#FAC03A]">{title.highlight}</span>
//             <span className="ml-2 inline-block">{title.emoji}</span>
//           </h1>

        
//           <div className="flex flex-col md:flex-row items-start gap-8 md:gap-[40px] mb-[64px]">
//   {stats.map((stat: any, index: number) => (
//     <div key={index} className="flex flex-col lg:flex-row items-start lg:items-center gap-1 lg:gap-3">
//       <span className="text-white text-[24px] md:text-[32px] font-[600] md:font-[700] leading-none">
//         {stat.value}
//       </span>
     
//       <p className="text-white text-[14px] lg:text-[16px] opacity-90 whitespace-nowrap md:whitespace-normal md:max-w-[100px] leading-tight lg:leading-relaxed">
//         {stat.label}
//       </p>
//     </div>
//   ))}
// </div>
//         </div>

//         {/* HERO HOUSE IMAGE */}
//         <div className="absolute z-10 pointer-events-none right-0 bottom-0 overflow-hidden lg:overflow-visible
//                         w-full h-[350px] md:w-[850px] md:h-[600px] lg:w-[950px] lg:h-[850px]
//                         md:right-[-20px] lg:right-[-0px] lg:translate-y-[85px]">
//           <img 
//             src={houseImage} 
//             alt="House" 
//             className="w-full h-full object-contain object-right-bottom" 
//           />
//         </div>

//         {/* SEARCH BAR SECTION */}
//         <div 
//           ref={dropdownRef} 
//           className="relative md:absolute bottom-0 md:bottom-[40px] md:left-[58px] z-40 flex flex-col md:flex-row w-full md:w-auto items-start md:items-center bg-white rounded-[16px] shadow-[0px_20px_50px_rgba(0,0,0,0.15)] mb-4 md:mb-0 lg:p-[12px_24px] lg:gap-[20px]"
//         >
//           {/* Dropdown 1 */}
//           <div className="relative w-full md:w-auto">
//             <div onClick={() => setActiveDropdown(activeDropdown === '1' ? null : '1')} className="flex items-center bg-white cursor-pointer rounded-[12px] border border-[#FBCD61] w-full md:w-auto md:min-w-[130px] h-16 lg:h-[64px] px-4 lg:p-[0_16px] gap-4 lg:gap-[16px]">
//               <div className="flex flex-col flex-1">
//                 <span className="text-[#8C9291] text-[12px] lg:text-[14px]">Buy</span>
//                 <span className="text-[#0E2824] text-[16px] font-[600]">{selectedBuyRent}</span>
//               </div>
//               <Image src="/arrow-bottom (1).svg" width={20} height={20} alt="icon" className={activeDropdown === '1' ? 'rotate-180 transition-transform' : 'transition-transform'} />
//             </div>
//             {activeDropdown === '1' && (
//               <div className="absolute top-full left-0 w-full bg-white border border-gray-100 rounded-lg shadow-lg z-50 mt-1">
//                 {options.buyRent.map(o => <div key={o} onClick={() => {setSelectedBuyRent(o); setActiveDropdown(null)}} className="px-4 py-2 hover:bg-gray-50 cursor-pointer">{o}</div>)}
//               </div>
//             )}
//           </div>

//           {/* Dropdown 2 */}
//           <div className="relative w-full md:w-auto">
//             <div onClick={() => setActiveDropdown(activeDropdown === '2' ? null : '2')} className="flex items-center bg-white cursor-pointer rounded-[12px] border border-[#FBCD61] w-full md:w-auto md:min-w-[180px] h-16 lg:h-[64px] px-4 lg:p-[0_16px] gap-4 lg:gap-[16px]">
//               <div className="flex flex-col flex-1">
//                 <span className="text-[#8C9291] text-[12px] lg:text-[14px]">Property Type</span>
//                 <span className="text-[#0E2824] text-[16px] font-[600]">{selectedProperty}</span>
//               </div>
//               <Image src="/arrow-bottom (1).svg" width={20} height={20} alt="icon" className={activeDropdown === '2' ? 'rotate-180 transition-transform' : 'transition-transform'} />
//             </div>
//             {activeDropdown === '2' && (
//               <div className="absolute top-full left-0 w-full bg-white border border-gray-100 rounded-lg shadow-lg z-50 mt-1">
//                 {options.propertyType.map(o => <div key={o} onClick={() => {setSelectedProperty(o); setActiveDropdown(null)}} className="px-4 py-2 hover:bg-gray-50 cursor-pointer">{o}</div>)}
//               </div>
//             )}
//           </div>

//           {/* Dropdown 3 */}
//           <div className="relative w-full md:w-auto">
//             <div onClick={() => setActiveDropdown(activeDropdown === '3' ? null : '3')} className="flex items-center bg-white cursor-pointer rounded-[12px] border border-[#FBCD61] w-full md:w-auto h-16 lg:h-[64px] lg:w-[200px] px-4 lg:p-[0_16px] gap-4 lg:gap-[16px]">
//               <div className="flex flex-col flex-1">
//                 <span className="text-[#8C9291] text-[12px] lg:text-[14px]">Price</span>
//                 <span className="text-[#0E2824] text-[16px] font-[600]">{selectedPrice}</span>
//               </div>
//               <Image src="/arrow-bottom (1).svg" width={20} height={20} alt="icon" className={activeDropdown === '3' ? 'rotate-180 transition-transform' : 'transition-transform'} />
//             </div>
//             {activeDropdown === '3' && (
//               <div className="absolute top-full left-0 w-full bg-white border border-gray-100 rounded-lg shadow-lg z-50 mt-1">
//                 {options.price.map(o => <div key={o} onClick={() => {setSelectedPrice(o); setActiveDropdown(null)}} className="px-4 py-2 hover:bg-gray-50 cursor-pointer">{o}</div>)}
//               </div>
//             )}
//           </div>

//           <button className="flex h-16 lg:h-[64px] w-full md:w-auto px-8 lg:p-[0_48px] justify-center items-center rounded-[12px] bg-[#0E2824] text-white font-lexend text-[18px] lg:text-[20px] font-[600] transition-all hover:bg-black">
//             Search
//           </button>
//         </div>

//       </div>
//     </section>
//   );
// };

// export default Hero;



// "use client";

// import React, { useState, useRef, useEffect } from 'react';
// import Image from 'next/image';
// import siteData from '../data/siteData.json';

// const Hero = () => {
//   const { title, stats, houseImage, search } = siteData.hero;

//   const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
//   const [selectedBuyRent, setSelectedBuyRent] = useState(search.buyRent.value);
//   const [selectedProperty, setSelectedProperty] = useState(search.propertyType.value);
//   const [selectedPrice, setSelectedPrice] = useState(search.price.value);
//   const dropdownRef = useRef<HTMLDivElement>(null);

//   useEffect(() => {
//     const closeMenu = (e: MouseEvent) => {
//       if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
//         setActiveDropdown(null);
//       }
//     };
//     document.addEventListener("mousedown", closeMenu);
//     return () => document.removeEventListener("mousedown", closeMenu);
//   }, []);

//   const options = {
//     buyRent: ["Buy", "Rent", "Sell"],
//     propertyType: ["Apartment", "Villa", "Townhouse"],
//     price: ["$2000 - $4000", "$4000 - $8000", "$8000+"]
//   };

//   return (
//     <section className="w-full max-w-[1800px] mx-auto px-[16px] md:px-[32px] lg:px-[60px] mt-[20px] md:mt-[80px] mb-[40px] md:mb-[50px] relative font-lexend md:overflow-visible overflow-x-clip">
      
//       {/* 1. MAIN HERO BOX - iPhone: p-4 (16px), gap-8 (32px), rounded-32 */}
//       <div 
//         className="w-full h-auto flex flex-col md:flex-row items-center md:items-start justify-center md:justify-start p-4 md:p-6 lg:p-[80px_60px] gap-8 md:gap-0 rounded-[32px] relative overflow-hidden md:overflow-visible"
//         style={{
//           background: `linear-gradient(90deg, rgba(94, 111, 108, 0.95) 19.79%, rgba(251, 205, 97, 0.95) 100%)`,
//         }}
//       >
        
//         {/* iPhone Only: Blurred Background House Image */}
//         <div className="absolute inset-0 z-0 md:hidden opacity-40 blur-[4px]">
//              <img src={houseImage} alt="bg" className="w-full h-full object-cover" />
//         </div>

//         {/* 2. LEFT SIDE CONTENT */}
//         <div className="relative z-20 w-full lg:w-[55%] flex flex-col justify-center md:justify-start items-center md:items-start self-stretch">
          
//           {/* Heading - iPhone: 30px, Lexend, Bold, -0.8px tracking */}
//           <h1 className="text-white text-[30px] md:text-[45px] lg:text-[48px] font-[700] leading-normal md:leading-[1.2] lg:leading-[1.6] tracking-[-0.8px] mb-[38px] self-stretch text-left">
//             {title.line1} <br />
//             {title.line2} <br />
//             <span className="text-[#FAC03A]">{title.highlight}</span>
//             <span className="ml-2 inline-block">
//               {title.emoji}
//             </span>
//           </h1>

//           {/* Stats - iPhone: Col, Gap-8 (32px) */}
//           <div className="flex flex-col md:flex-row items-start gap-8 md:gap-[40px] mb-8 md:mb-[64px] self-stretch">
//             {stats.map((stat: any, index: number) => (
//               <div key={index} className="flex flex-col lg:flex-row items-start lg:items-center gap-1 lg:gap-3 self-stretch">
//                 {/* Number: 24px */}
//                 <span className="text-white text-[24px] md:text-[32px] lg:text-[40px] font-[600] md:font-[700] leading-none tracking-[-0.8px]">
//                   {stat.value}
//                 </span>
//                 {/* Label: 16px, 26px line-height */}
//                 <p className="text-white text-[16px] lg:text-[16px] opacity-90 leading-[26px] md:leading-tight lg:leading-relaxed whitespace-nowrap md:whitespace-normal md:max-w-[100px] self-stretch">
//                   {stat.label}
//                 </p>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* 3. HERO HOUSE IMAGE - (Desktop & iPad) */}
//         <div className="hidden md:block absolute z-10 pointer-events-none right-0 bottom-0 
//                         w-full h-[350px] md:w-[850px] md:h-[600px] lg:w-[950px] lg:h-[800px]
//                         md:right-[-20px] lg:right-[-0px] lg:translate-y-[85px]">
//           <img src={houseImage} alt="House" className="w-full h-full object-contain object-right-bottom" />
//         </div>

//           {/* SEARCH BAR SECTION */}
//         <div 
//           ref={dropdownRef} 
//           className="relative md:absolute bottom-0 md:bottom-[40px] md:left-[58px] z-40 flex flex-col md:flex-row w-full md:w-auto items-start md:items-center bg-white rounded-[16px] shadow-[0px_20px_50px_rgba(0,0,0,0.15)] mb-4 md:mb-0 lg:p-[12px_24px] lg:gap-[20px]  "
//         >
//           {/* Dropdown 1 */}
//           <div className="relative w-full md:w-auto  ">
//             <div onClick={() => setActiveDropdown(activeDropdown === '1' ? null : '1')} className="flex items-center bg-white cursor-pointer rounded-[12px] border border-[#FBCD61] w-full md:w-auto md:min-w-[130px] h-16 lg:h-[64px] px-4 lg:p-[0_16px] gap-4 lg:gap-[16px]">
//               <div className="flex flex-col flex-1">
//                 <span className="text-[#8C9291] text-[12px] lg:text-[14px]">Buy</span>
//                 <span className="text-[#0E2824] text-[16px] font-[600]">{selectedBuyRent}</span>
//               </div>
//               <Image src="/arrow-bottom (1).svg" width={20} height={20} alt="icon" className={activeDropdown === '1' ? 'rotate-180 transition-transform' : 'transition-transform'} />
//             </div>
//             {activeDropdown === '1' && (
//               <div className="absolute top-full left-0 w-full bg-white border border-gray-100 rounded-lg shadow-lg z-50 mt-1">
//                 {options.buyRent.map(o => <div key={o} onClick={() => {setSelectedBuyRent(o); setActiveDropdown(null)}} className="px-4 py-2 hover:bg-gray-50 cursor-pointer">{o}</div>)}
//               </div>
//             )}
//           </div>

//           {/* Dropdown 2 */}
//           <div className="relative w-full md:w-auto">
//             <div onClick={() => setActiveDropdown(activeDropdown === '2' ? null : '2')} className="flex items-center bg-white cursor-pointer rounded-[12px] border border-[#FBCD61] w-full md:w-auto  md:min-w-[180px] h-16 lg:h-[64px] px-4 lg:p-[0_16px] gap-4 lg:gap-[16px] ">
//               <div className="flex flex-col flex-1">
//                 <span className="text-[#8C9291] text-[12px] lg:text-[14px]">Property Type</span>
//                 <span className="text-[#0E2824] text-[16px] font-[600]">{selectedProperty}</span>
//               </div>
//               <Image src="/arrow-bottom (1).svg" width={20} height={20} alt="icon" className={activeDropdown === '2' ? 'rotate-180 transition-transform' : 'transition-transform'} />
//             </div>
//             {activeDropdown === '2' && (
//               <div className="absolute top-full left-0 w-full bg-white border border-gray-100 rounded-lg shadow-lg z-50 mt-1">
//                 {options.propertyType.map(o => <div key={o} onClick={() => {setSelectedProperty(o); setActiveDropdown(null)}} className="px-4 py-2 hover:bg-gray-50 cursor-pointer">{o}</div>)}
//               </div>
//             )}
//           </div>

//           {/* Dropdown 3 */}
//           <div className="relative w-full md:w-auto">
//             <div onClick={() => setActiveDropdown(activeDropdown === '3' ? null : '3')} className="flex items-center bg-white cursor-pointer rounded-[12px] border border-[#FBCD61] w-full md:w-auto h-16 lg:h-[64px] lg:w-[200px] px-4 lg:p-[0_16px] gap-4 lg:gap-[16px]">
//               <div className="flex flex-col flex-1">
//                 <span className="text-[#8C9291] text-[12px] lg:text-[14px]">Price</span>
//                 <span className="text-[#0E2824] text-[16px] font-[600]">{selectedPrice}</span>
//               </div>
//               <Image src="/arrow-bottom (1).svg" width={20} height={20} alt="icon" className={activeDropdown === '3' ? 'rotate-180 transition-transform' : 'transition-transform'} />
//             </div>
//             {activeDropdown === '3' && (
//               <div className="absolute top-full left-0 w-full bg-white border border-gray-100 rounded-lg shadow-lg z-50 mt-1">
//                 {options.price.map(o => <div key={o} onClick={() => {setSelectedPrice(o); setActiveDropdown(null)}} className="px-4 py-2 hover:bg-gray-50 cursor-pointer">{o}</div>)}
//               </div>
//             )}
//           </div>

//           <button className="flex h-16 lg:h-[64px] w-full md:w-auto px-8 lg:p-[0_48px] justify-center items-center rounded-[12px] bg-[#0E2824] text-white font-lexend text-[18px] lg:text-[20px] font-[600] transition-all hover:bg-black">
//             Search
//           </button>
//         </div>

//       </div>
//     </section>
//   );
// };

// export default Hero;




// "use client";

// import React, { useState, useRef, useEffect } from 'react';
// import Image from 'next/image';
// import siteData from '../data/siteData.json';

// const Hero = () => {
//   const { title, stats, houseImage, search } = siteData.hero;

//   const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
//   const [selectedBuyRent, setSelectedBuyRent] = useState(search.buyRent.value);
//   const [selectedProperty, setSelectedProperty] = useState(search.propertyType.value);
//   const [selectedPrice, setSelectedPrice] = useState(search.price.value);
//   const dropdownRef = useRef<HTMLDivElement>(null);

//   useEffect(() => {
//     const closeMenu = (e: MouseEvent) => {
//       if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
//         setActiveDropdown(null);
//       }
//     };
//     document.addEventListener("mousedown", closeMenu);
//     return () => document.removeEventListener("mousedown", closeMenu);
//   }, []);

//   const options = {
//     buyRent: ["Buy", "Rent", "Sell"],
//     propertyType: ["Apartment", "Villa", "Townhouse"],
//     price: ["$2000 - $4000", "$4000 - $8000", "$8000+"]
//   };

//   return (
//     <section className="w-full max-w-[1800px] mx-auto px-[16px] md:px-[32px] lg:px-[60px] mt-[20px] md:mt-[80px] mb-[40px] md:mb-[50px] relative font-lexend md:overflow-visible overflow-x-clip">
      
//       {/* 1. MAIN HERO BOX */}
//       <div 
//         className="w-full h-auto flex flex-col md:flex-row items-center md:items-start justify-center md:justify-start p-6 md:p-6 lg:p-[80px_60px] gap-8 md:gap-0 rounded-[32px] relative overflow-hidden md:overflow-visible"
//         style={{
//           background: `linear-gradient(90deg, rgba(94, 111, 108, 0.95) 19.79%, rgba(251, 205, 97, 0.95) 100%)`,
//         }}
//       >
        
//         {/* iPhone Only: Blurred Background House Image */}
//         <div className="absolute inset-0 z-0 md:hidden opacity-40 blur-[4px]">
//              <img src={houseImage} alt="bg" className="w-full h-full object-cover" />
//         </div>

//         {/* 2. LEFT SIDE CONTENT */}
//         <div className="relative z-20 w-full lg:w-[55%] flex flex-col justify-center md:justify-start items-center md:items-start self-stretch">
          
//           <h1 className="text-white text-[30px] md:text-[45px] lg:text-[48px] font-[700] leading-tight md:leading-[1.2] lg:leading-[1.6] tracking-[-0.8px] mb-[38px] self-stretch text-left">
//             {title.line1} <br />
//             {title.line2} <br />
//             <span className="text-[#FAC03A]">{title.highlight}</span>
//             <span className="ml-2 inline-block">
//               {title.emoji}
//             </span>
//           </h1>

//           <div className="flex flex-col md:flex-row items-start gap-6 md:gap-[40px] mb-8 md:mb-[64px] self-stretch">
//             {stats.map((stat: any, index: number) => (
//               <div key={index} className="flex flex-col lg:flex-row items-start lg:items-center gap-1 lg:gap-3 self-stretch">
//                 <span className="text-white text-[24px] md:text-[32px] lg:text-[40px] font-[600] md:font-[700] leading-none tracking-[-0.8px]">
//                   {stat.value}
//                 </span>
//                 <p className="text-white text-[14px] md:text-[16px] opacity-90 leading-tight whitespace-nowrap md:whitespace-normal md:max-w-[100px] self-stretch">
//                   {stat.label}
//                 </p>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* 3. HERO HOUSE IMAGE - Pulled inward for Desktop */}
//         <div className="hidden md:block absolute z-10 pointer-events-none bottom-0 
//                         w-full h-[350px] md:w-[850px] md:h-[600px] lg:w-[900px] lg:h-[800px]
//                         md:right-[20px] lg:right-[80px] lg:translate-y-[85px]">
//           <img src={houseImage} alt="House" className="w-full h-full object-contain object-right-bottom" />
//         </div>

//         {/* SEARCH BAR SECTION - Fixed for iPhone according to image */}
//         <div 
//           ref={dropdownRef} 
//           className="relative md:absolute bottom-0 md:bottom-[40px] md:left-[58px] z-40 flex flex-col md:flex-row w-full md:w-auto items-start md:items-center bg-white rounded-[24px] md:rounded-[16px] shadow-[0px_20px_50px_rgba(0,0,0,0.15)] p-6 md:p-3 lg:p-[12px_24px] gap-4 md:gap-[10px] lg:gap-[20px]"
//         >
//           {/* Dropdown 1: Buy */}
//           <div className="relative w-[130px] md:w-auto">
//             <div onClick={() => setActiveDropdown(activeDropdown === '1' ? null : '1')} className="flex items-center bg-white cursor-pointer rounded-[12px] border border-[#FBCD61]/50 w-full md:w-auto md:min-w-[130px] h-[64px] px-4 gap-4">
//               <div className="flex flex-col flex-1">
//                 <span className="text-[#8C9291] text-[12px] md:text-[14px]">Buy</span>
//                 <span className="text-[#0E2824] text-[16px] font-[600] leading-none">{selectedBuyRent}</span>
//               </div>
//               <Image src="/arrow-bottom (1).svg" width={16} height={16} alt="icon" className={activeDropdown === '1' ? 'rotate-180 transition-transform' : 'transition-transform'} />
//             </div>
//             {activeDropdown === '1' && (
//               <div className="absolute top-full left-0 w-full bg-white border border-gray-100 rounded-lg shadow-lg z-50 mt-1">
//                 {options.buyRent.map(o => <div key={o} onClick={() => {setSelectedBuyRent(o); setActiveDropdown(null)}} className="px-4 py-2 hover:bg-gray-50 cursor-pointer text-sm">{o}</div>)}
//               </div>
//             )}
//           </div>

//           {/* Dropdown 2: Property Type */}
//           <div className="relative w-[190px] md:w-auto">
//             <div onClick={() => setActiveDropdown(activeDropdown === '2' ? null : '2')} className="flex items-center bg-white cursor-pointer rounded-[12px] border border-[#FBCD61]/50 w-full md:w-auto md:min-w-[180px] h-[64px] px-4 gap-4">
//               <div className="flex flex-col flex-1">
//                 <span className="text-[#8C9291] text-[12px] md:text-[14px]">Property Type</span>
//                 <span className="text-[#0E2824] text-[16px] font-[600] leading-none">{selectedProperty}</span>
//               </div>
//               <Image src="/arrow-bottom (1).svg" width={16} height={16} alt="icon" className={activeDropdown === '2' ? 'rotate-180 transition-transform' : 'transition-transform'} />
//             </div>
//             {activeDropdown === '2' && (
//               <div className="absolute top-full left-0 w-full bg-white border border-gray-100 rounded-lg shadow-lg z-50 mt-1">
//                 {options.propertyType.map(o => <div key={o} onClick={() => {setSelectedProperty(o); setActiveDropdown(null)}} className="px-4 py-2 hover:bg-gray-50 cursor-pointer text-sm">{o}</div>)}
//               </div>
//             )}
//           </div>

//           {/* Dropdown 3: Price */}
//           <div className="relative w-[220px] md:w-auto">
//             <div onClick={() => setActiveDropdown(activeDropdown === '3' ? null : '3')} className="flex items-center bg-white cursor-pointer rounded-[12px] border border-[#FBCD61]/50 w-full md:w-auto h-[64px] lg:w-[200px] px-4 gap-4">
//               <div className="flex flex-col flex-1">
//                 <span className="text-[#8C9291] text-[12px] md:text-[14px]">Price</span>
//                 <span className="text-[#0E2824] text-[16px] font-[600] leading-none">{selectedPrice}</span>
//               </div>
//               <Image src="/arrow-bottom (1).svg" width={16} height={16} alt="icon" className={activeDropdown === '3' ? 'rotate-180 transition-transform' : 'transition-transform'} />
//             </div>
//             {activeDropdown === '3' && (
//               <div className="absolute top-full left-0 w-full bg-white border border-gray-100 rounded-lg shadow-lg z-50 mt-1">
//                 {options.price.map(o => <div key={o} onClick={() => {setSelectedPrice(o); setActiveDropdown(null)}} className="px-4 py-2 hover:bg-gray-50 cursor-pointer text-sm">{o}</div>)}
//               </div>
//             )}
//           </div>

//           {/* Search Button */}
//           <button className="flex h-[56px] md:h-[64px] w-full md:w-auto px-8 md:px-[48px] justify-center items-center rounded-[12px] bg-[#0E2824] text-white font-lexend text-[18px] lg:text-[20px] font-[600] transition-all hover:bg-black mt-2 md:mt-0">
//             Search
//           </button>
//         </div>

//       </div>
//     </section>
//   );
// };

// export default Hero;



"use client";

import React, { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import siteData from '../data/siteData.json';

const Hero = () => {
  const { title, stats, houseImage, search } = siteData.hero;

  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [selectedBuyRent, setSelectedBuyRent] = useState(search.buyRent.value);
  const [selectedProperty, setSelectedProperty] = useState(search.propertyType.value);
  const [selectedPrice, setSelectedPrice] = useState(search.price.value);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const closeMenu = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener("mousedown", closeMenu);
    return () => document.removeEventListener("mousedown", closeMenu);
  }, []);

  const options = {
    buyRent: ["Buy", "Rent", "Sell"],
    propertyType: ["Apartment", "Villa", "Townhouse"],
    price: ["$2000 - $4000", "$4000 - $8000", "$8000+"]
  };

  return (
    <section className="w-full max-w-[1800px] mx-auto px-[16px] md:px-[32px] lg:px-[60px] mt-[20px] md:mt-[80px] mb-[40px] md:mb-[50px] relative font-lexend md:overflow-visible overflow-x-clip">
      
      {/* 1. MAIN HERO BOX - Original Gradient */}
      <div 
        className="w-full h-auto flex flex-col md:flex-row items-center md:items-start justify-center md:justify-start p-6 md:p-8 lg:p-[80px_60px] gap-8 md:gap-0 rounded-[32px] relative overflow-hidden md:overflow-visible"
        style={{
          background: `linear-gradient(90deg, rgba(94, 111, 108, 0.95) 19.79%, rgba(251, 205, 97, 0.95) 100%)`,
        }}
      >
        
        {/* iPhone */}
        <div className="absolute top-[150px] bottom-0 left-0 right-0 z-10 md:hidden pointer-events-none">
             <img 
                src={houseImage} 
                alt="mobile-house" 
                className="w-full h-full object-cover object-top blur-[2px]" 
             />
        </div>

        {/* 2. LEFT SIDE CONTENT  */}
        <div className="relative z-20 w-full md:w-[60%] lg:w-[55%] flex flex-col justify-center md:justify-start items-center md:items-start self-stretch">
          
          <h1 className="text-white text-[30px] md:text-[38px] lg:text-[48px] font-[700] leading-tight md:leading-[1.2] lg:leading-[1.6] tracking-[-0.8px] mb-[38px] self-stretch text-left">
            {title.line1} <br />
            {title.line2} <br />
            <span className="text-[#FAC03A]">{title.highlight}</span>
            <span className="ml-2 inline-block">
              {title.emoji}
            </span>
          </h1>

          <div className="flex flex-col md:flex-row items-start gap-6 md:gap-[20px] lg:gap-[40px] mb-8 md:mb-[64px] self-stretch">
            {stats.map((stat: any, index: number) => (
              <div key={index} className="flex flex-col lg:flex-row items-start lg:items-center gap-1 lg:gap-3 self-stretch">
                <span className="text-white text-[24px] md:text-[32px] lg:text-[40px] font-[600] md:font-[700] leading-none tracking-[-0.8px]">
                  {stat.value}
                </span>
                <p className="text-white text-[14px] md:text-[16px] opacity-90 leading-[30px] whitespace-nowrap md:whitespace-normal md:max-w-[100px] self-stretch">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 3. HERO HOUSE IMAGE */}
        <div className="hidden md:block absolute z-10 pointer-events-none bottom-0 
                        w-full h-[350px] md:w-[500px] md:h-[400px] lg:w-[900px] lg:h-[800px]
                        md:right-[0px] lg:right-[80px] lg:translate-y-[85px]">
          <img src={houseImage} alt="House" className="w-full h-full object-contain object-right-bottom" />
        </div>

        {/* SEARCH BAR SECTION  */}
      <div 
  ref={dropdownRef} 
  className="relative md:absolute bottom-0 md:bottom-[20px] lg:bottom-[40px] md:left-[32px] lg:left-[58px] z-30 flex flex-col md:flex-row w-full md:w-auto items-start md:items-center bg-white rounded-[24px] md:rounded-[16px] shadow-[0px_20px_50px_rgba(0,0,0,0.15)] p-6 md:p-2 lg:p-[12px_24px] gap-4 md:gap-[10px] lg:gap-[20px]"
>

          {/* Dropdown 1: Buy */}
          <div className="relative w-[130px] md:w-auto">
            <div onClick={() => setActiveDropdown(activeDropdown === '1' ? null : '1')} className="flex items-center bg-white cursor-pointer rounded-[12px] border border-[#FBCD61]/50 w-full md:w-auto md:min-w-[110px] lg:min-w-[130px] h-[64px] px-4 gap-4">
              <div className="flex flex-col flex-1">
                <span className="text-[#8C9291] text-[12px] md:text-[14px]">Buy</span>
                <span className="text-[#0E2824] text-[16px] font-[600] leading-none">{selectedBuyRent}</span>
              </div>
              <Image src="/arrow-bottom (1).svg" width={16} height={16} alt="icon" className={activeDropdown === '1' ? 'rotate-180 transition-transform' : 'transition-transform'} />
            </div>
            {activeDropdown === '1' && (
              <div className="absolute top-full left-0 w-full bg-white border border-gray-100 rounded-lg shadow-lg z-50 mt-1">
                {options.buyRent.map(o => <div key={o} onClick={() => {setSelectedBuyRent(o); setActiveDropdown(null)}} className="px-4 py-2 hover:bg-gray-50 cursor-pointer text-sm">{o}</div>)}
              </div>
            )}
          </div>

          {/* Dropdown 2: Property Type */}
          <div className="relative w-[190px] md:w-auto">
            <div onClick={() => setActiveDropdown(activeDropdown === '2' ? null : '2')} className="flex items-center bg-white cursor-pointer rounded-[12px] border border-[#FBCD61]/50 w-full md:w-auto md:min-w-[150px] lg:min-w-[180px] h-[64px] px-4 gap-4">
              <div className="flex flex-col flex-1">
                <span className="text-[#8C9291] text-[12px] md:text-[14px]">Property Type</span>
                <span className="text-[#0E2824] text-[16px] font-[600] leading-none">{selectedProperty}</span>
              </div>
              <Image src="/arrow-bottom (1).svg" width={16} height={16} alt="icon" className={activeDropdown === '2' ? 'rotate-180 transition-transform' : 'transition-transform'} />
            </div>
            {activeDropdown === '2' && (
              <div className="absolute top-full left-0 w-full bg-white border border-gray-100 rounded-lg shadow-lg z-50 mt-1">
                {options.propertyType.map(o => <div key={o} onClick={() => {setSelectedProperty(o); setActiveDropdown(null)}} className="px-4 py-2 hover:bg-gray-50 cursor-pointer text-sm">{o}</div>)}
              </div>
            )}
          </div>

          {/* Dropdown 3: Price */}
          <div className="relative w-[220px] md:w-auto">
            <div onClick={() => setActiveDropdown(activeDropdown === '3' ? null : '3')} className="flex items-center bg-white cursor-pointer rounded-[12px] border border-[#FBCD61]/50 w-full md:w-auto h-[64px] md:min-w-[160px] lg:w-[200px] px-4 gap-4">
              <div className="flex flex-col flex-1">
                <span className="text-[#8C9291] text-[12px] md:text-[14px]">Price</span>
                <span className="text-[#0E2824] text-[16px] font-[600] leading-none">{selectedPrice}</span>
              </div>
              <Image src="/arrow-bottom (1).svg" width={16} height={16} alt="icon" className={activeDropdown === '3' ? 'rotate-180 transition-transform' : 'transition-transform'} />
            </div>
            {activeDropdown === '3' && (
              <div className="absolute top-full left-0 w-full bg-white border border-gray-100 rounded-lg shadow-lg z-50 mt-1">
                {options.price.map(o => <div key={o} onClick={() => {setSelectedPrice(o); setActiveDropdown(null)}} className="px-4 py-2 hover:bg-gray-50 cursor-pointer text-sm">{o}</div>)}
              </div>
            )}
          </div>

          {/* Search Button */}
          <button className="flex h-[56px] md:h-[64px] w-full md:w-auto px-8 md:px-[32px] lg:px-[48px] justify-center items-center rounded-[12px] bg-[#0E2824] text-white font-lexend text-[18px] lg:text-[20px] font-[600] transition-all hover:bg-black mt-2 md:mt-0">
            Search
          </button>
        </div>

      </div>
    </section>
  );
};

export default Hero;