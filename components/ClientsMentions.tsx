// "use client";

// import React from 'react';
// import Image from 'next/image';

// const ClientsMentions = () => {
//   // Logo data with exact Figma dimensions
//   const logos = [
//     { id: 1, src: '/Group (1).svg', w: 137.148, h: 21.361, alt: 'OpenZeppelin' },
//     { id: 2, src: '/Group (2).svg', w: 137.148, h: 17.829, alt: 'Oracle' },
//     { id: 3, src: '/Group (3).svg', w: 137.149, h: 28.326, alt: 'Morpheus' },
//     { id: 4, src: '/Group (4).svg', w: 137.148, h: 21.006, alt: 'Samsung' },
//     { id: 5, src: '/Group (5).svg', w: 137.146, h: 24.962, alt: 'Monday.com' },
//     { id: 6, src: '/Group (6).svg', w: 137.148, h: 28.075, alt: 'Segment' },
//     { id: 7, src: '/Group (7).svg', w: 137.148, h: 32.139, alt: 'Protonet' },
//   ];

//   return (
//     <section className="flex w-full flex-col items-center justify-center gap-[24px] bg-[#F4F6F6] py-[32px] md:py-[48px] px-5 md:px-[100px]">
      
//       {/* 1. HEADING - Lexend 20px SemiBold */}
//       <h5 className="font-['Lexend'] text-[20px] font-semibold text-[#031745] text-center leading-normal uppercase tracking-tight">
//         TRUSTED BY OVER 1K+ COMPANIES
//       </h5>

//       {/* 2. LOGOS GRID/FLEX CONTAINER */}
//       {/* iPhone-la (mobile) 2 or 3 logos per row-vaaga varum, Desktop-la single line-la varum */}
//       <div className="flex flex-wrap items-center justify-center gap-x-[40px] gap-y-[32px] md:gap-x-[60px] w-full max-w-[1500px] mx-auto opacity-60 grayscale hover:opacity-100 transition-all duration-300">
//         {logos.map((logo) => (
//           <div 
//             key={logo.id} 
//             style={{ width: `${logo.w}px`, height: `${logo.h}px` }} 
//             className="relative flex items-center justify-center"
//           >
//             <Image
//               src={logo.src}
//               alt={logo.alt}
//               width={logo.w}
//               height={logo.h}
//               className="object-contain"
//             />
//           </div>
//         ))}
//       </div>

//     </section>
//   );
// };

// export default ClientsMentions;



// "use client";

// import React from 'react';
// import Image from 'next/image';

// const ClientsMentions = () => {
//   // Logo data with exact Figma dimensions
//   const logos = [
//     { id: 1, src: '/Group (1).svg', w: 137.148, h: 21.361, alt: 'OpenZeppelin' },
//     { id: 2, src: '/Group (2).svg', w: 137.148, h: 17.829, alt: 'Oracle' },
//     { id: 3, src: '/Group (3).svg', w: 137.149, h: 28.326, alt: 'Morpheus' },
//     { id: 4, src: '/Group (4).svg', w: 137.148, h: 21.006, alt: 'Samsung' },
//     { id: 5, src: '/Group (5).svg', w: 137.146, h: 24.962, alt: 'Monday.com' },
//     { id: 6, src: '/Group (6).svg', w: 137.148, h: 28.075, alt: 'Segment' },
//     { id: 7, src: '/Group (7).svg', w: 137.148, h: 32.139, alt: 'Protonet' },
//   ];

//   return (
//     /* iPhone Layout: padding 48px 16px, background #F4F6F6, gap 24px */
//     <section className="flex w-full flex-col items-center justify-center gap-[24px] bg-[#F4F6F6] py-[48px] px-4 md:px-[100px]">
      
//       {/* HEADING - Lexend 20px, centered, self-stretch for iPhone */}
//    <h5 className="font-['Lexend'] text-[20px] font-semibold text-[#031745] text-center leading-[30px] uppercase tracking-tight mx-auto max-w-[288px] md:max-w-full">
//   TRUSTED BY OVER 1K+ COMPANIES
// </h5>

//       {/* LOGOS CONTAINER - flex-wrap items for iPhone pairs */}
//       {/* Mobile-la gap-x-ai kuraithullaen (14px) thaan 320px-kulla rendu logos fit aagum */}
//       <div className="flex flex-wrap items-center justify-center gap-x-[14px] gap-y-[32px] md:gap-x-[60px] w-full max-w-[1440px] mx-auto opacity-60 grayscale hover:opacity-100 transition-all duration-300">
//         {logos.map((logo) => (
//           <div 
//             key={logo.id} 
//             style={{ width: `${logo.w}px`, height: `${logo.h}px` }} 
//             className="relative flex items-center justify-center shrink-0"
//           >
//             <Image
//               src={logo.src}
//               alt={logo.alt}
//               width={logo.w}
//               height={logo.h}
//               className="object-contain"
//             />
//           </div>
//         ))}
//       </div>

//     </section>
//   );
// };

// export default ClientsMentions;



// "use client";

// import React from 'react';
// import Image from 'next/image';
// import siteData from '../data/siteData.json';

// const ClientsMentions = () => {
//   const { heading, logos } = siteData.clientsMentions;

//   return (
   
// <section className="flex w-full flex-col items-center justify-center gap-[24px] bg-[#F4F6F6] py-[48px] px-4 md:px-10 lg:px-10">
  
//   {/* HEADING */}
//   <h5 className="font-['Lexend'] text-[20px] font-semibold text-[#031745] text-center leading-[30px] uppercase tracking-tight mx-auto max-w-[288px] md:max-w-full">
//     {heading}
//   </h5>

//   {/* LOGOS CONTAINER - gap-x-[100px] என மாற்றப்பட்டுள்ளது */}
//   <div className="flex flex-wrap items-center justify-center gap-x-[14px] gap-y-[32px] md:gap-x-[40px] lg:gap-x-[100px] w-full max-w-[1800px] mx-auto opacity-60 grayscale hover:opacity-100 transition-all duration-300">
//     {logos.map((logo) => (
//       <div 
//         key={logo.id} 
//         style={{ width: `${logo.w}px`, height: `${logo.h}px` }} 
//         className="relative flex items-center justify-center shrink-0"
//       >
//         <Image
//           src={logo.src}
//           alt={logo.alt}
//           width={logo.w}
//           height={logo.h}
//           className="object-contain"
//         />
//       </div>
//     ))}
//   </div>

// </section>
//   );
// };

// export default ClientsMentions;



// "use client";

// import React from 'react';
// import Image from 'next/image';
// import siteData from '../data/siteData.json';

// const ClientsMentions = () => {
//   const { heading, logos } = siteData.clientsMentions;

//   return (
//     // <section className="flex w-full flex-col items-center justify-center gap-[32px] bg-[#F4F6F6] py-[48px] px-4 md:px-10 lg:px-10">
// <section className="flex w-full flex-col items-center justify-center gap-[32px] bg-[#F4F6F6] pt-[48px] pb-4 md:pb-[48px] px-4 md:px-10 lg:px-10">

//       {/* HEADING */}
//       <h5 className="font-['Lexend'] text-[18px] md:text-[20px] font-semibold text-[#031745] text-center leading-[26px] md:leading-[30px] uppercase tracking-tight mx-auto max-w-[250px] md:max-w-full">
//         {heading}
//       </h5>

//       {/* LOGOS CONTAINER */}
//       {/* 
//       */}
//       <div className="flex w-full max-w-[1800px] mx-auto items-center overflow-hidden">
//         <div className="flex flex-nowrap md:flex-wrap items-center justify-start md:justify-center gap-x-[40px] md:gap-x-[40px] lg:gap-x-[100px] w-full overflow-x-auto no-scrollbar px-4 md:px-0 opacity-60 grayscale hover:opacity-100 transition-all duration-300">
//           {logos.map((logo) => (
//             <div 
//               key={logo.id} 
//               style={{ minWidth: `${logo.w}px`, height: `${logo.h}px` }} 
//               className="relative flex items-center justify-center shrink-0"
//             >
//               <Image
//                 src={logo.src}
//                 alt={logo.alt}
//                 width={logo.w}
//                 height={logo.h}
//                 className="object-contain"
//               />
//             </div>
//           ))}
//         </div>
//       </div>

     

//       {/* Custom CSS for hiding scrollbar */}
//       <style jsx global>{`
//         .no-scrollbar::-webkit-scrollbar {
//           display: none;
//         }
//         .no-scrollbar {
//           -ms-overflow-style: none;
//           scrollbar-width: none;
//         }
//       `}</style>

//     </section>
//   );
// };

// export default ClientsMentions;



"use client";

import React from 'react';
import Image from 'next/image';
import siteData from '../data/siteData.json';

const ClientsMentions = () => {
  const { heading, logos } = siteData.clientsMentions;

  return (
    <section className="flex w-full flex-col items-center justify-center gap-[32px] bg-[#F4F6F6] pt-[48px] pb-4 md:pb-[48px] px-4 md:px-10 lg:px-10">

      {/* HEADING */}
      <h5 className="font-['Lexend'] text-[18px] md:text-[20px] font-semibold text-[#031745] text-center leading-[26px] md:leading-[30px] uppercase tracking-tight mx-auto max-w-[250px] md:max-w-full">
        {heading}
      </h5>

      {/* LOGOS CONTAINER */}
      <div className="flex w-full max-w-[1800px] mx-auto items-center overflow-hidden">
      
        <div className="flex flex-nowrap xl:flex-wrap items-center justify-start xl:justify-center gap-x-[40px] xl:gap-x-[100px] w-full overflow-x-auto no-scrollbar px-4 xl:px-0 opacity-60 grayscale hover:opacity-100 transition-all duration-300">
          {logos.map((logo) => (
            <div 
              key={logo.id} 
              style={{ minWidth: `${logo.w}px`, height: `${logo.h}px` }} 
              className="relative flex items-center justify-center shrink-0"
            >
              <Image
                src={logo.src}
                alt={logo.alt}
                width={logo.w}
                height={logo.h}
                className="object-contain"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Custom CSS for hiding scrollbar */}
      <style jsx global>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>

    </section>
  );
};

export default ClientsMentions;