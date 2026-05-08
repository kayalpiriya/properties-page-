// "use client";

// import React from 'react';
// import Image from 'next/image';

// const HappyClients = () => {
//   return (
//     // <section className="flex flex-col items-center gap-[48px] self-stretch py-12 px-5 md:py-24 bg-white w-full overflow-hidden">
//       <section className="flex flex-col items-center gap-[32px] md:gap-[48px] self-stretch pt-12 pb-2 md:pt-24 md:pb-8 px-5 bg-white w-full overflow-hidden">
//       {/* 1. HEADER SECTION - Exact Figma Specs */}
//       <div className="flex flex-col items-center gap-4 text-center max-w-[764px] w-full mx-auto self-stretch">
//         <h3 className="font-['Lexend'] text-[30px] font-bold tracking-[px] text-[#0E2824] leading-[30px]">
//           What our happy <span className="text-[#FAC03A]">client say</span>
//         </h3>
//         <p className="font-['Lexend'] text-[16px] font-normal leading-[26px] text-[#0E2824] self-stretch">
//           Several selected clients, who already believe in our service.
//         </p>
//       </div>

//       {/* 2. MAIN CONTENT AREA */}
//       <div className="flex flex-col lg:flex-row items-center justify-center gap-10 lg:gap-[80px] w-full max-w-[1440px] mx-auto px-4">
        
//         {/* LEFT: Matthew Paul Image Frame */}
//         <div className="relative w-full max-w-[350px] md:max-w-[461px] aspect-[461/506] shrink-0">
          
//           {/* Dot Pattern (Behind) */}
//           <div className="absolute top-[0px] right-[40px] -z-10 opacity-30">
//             <Image src="/dots.svg" width={150} height={150} alt="pattern" />
//           </div>

    
        
//           {/* Black Ring (Behind) */}
//           <div className="absolute bottom-[40px] left-[0px] w-[120px] h-[120px] rounded-full border-[10px] border-[#0E2824] -z-10"></div>

//           {/* Main Image - (Rounded but not a simple circle, fits 461x506) */}
//           <div className="w-full h-full rounded-t-[230px] rounded-b-[40px] overflow-hidden">
//             <Image 
//               src="/Frame 6839 1.png" 
//               alt="Matthew Paul"
//               fill
//               className="object-cover"
//               priority
//             />
//           </div>
//         </div>

//         {/* MIDDLE: Testimonial Text Section */}
//         {/* Mobile-la center text alignment, desktop-la left alignment */}
//         <div className="flex flex-col items-start lg:items-start gap-8 max-w-[400px] w-full text-s lg:start ext-left">
//           <div className="flex flex-col gap-4 items-start lg:items-start self-stretch">
//             <h3 className="font-['Lexend'] text-[30px] font-bold tracking-[-0.8px] text-[#0E2824] w-full md:w-[247px]">
//               Matthew Paul
//             </h3>
//             <p className="font-['Lexend'] text-[20px] font-normal leading-normal text-[#0E2824] self-stretch">
//               Perfect, very good job! Thank you for the amazing design and work. 
//               Really impressed with the high quality and quick turnaround time. Highly recommend.
//             </p>
//           </div>

//           {/* Pagination */}
//           <div className="flex items-center gap-2">
//             <div className="w-[36px] h-[16px] rounded-[8px] bg-[#FAC03A]"></div>
//             <div className="w-[16px] h-[16px] rounded-full bg-[#FFF9EB]"></div>
//             <div className="w-[16px] h-[16px] rounded-full bg-[#FFF9EB]"></div>
//             <div className="w-[16px] h-[16px] rounded-full bg-[#FFF9EB]"></div>
//           </div>
//         </div>

//        {/* RIGHT: Avatar Cloud Box */}
//        {/* Mobile-la screenshot-la theriyurathal 'hidden' neekki center panni irukkaen */}
//         <div className="relative w-[348px] h-[355px] shrink-0 mt-8 lg:mt-0 scale-90 md:scale-100">
          
//           {/* CENTER IMAGE */}
//           <div className="absolute top-[120px] left-[110px] w-[110px] h-[110px] rounded-full overflow-hidden border-4 border-white shadow-lg z-20">
//              <Image src="/unsplash_O3ymvT7Wf9U.svg" fill className="object-cover" alt="center user" />
//           </div>

//           {/* Surrounding Images */}
//           <div className="absolute top-[10px] left-[140px] w-[60px] h-[60px] rounded-full overflow-hidden z-10 shadow-md">
//             <Image src="/unsplash_3TLl_97HNJo.svg" fill className="object-cover" alt="user top" />
//           </div>

//           <div className="absolute top-[75px] left-[10px] w-[85px] h-[85px] rounded-full overflow-hidden z-10 shadow-md">
//             <Image src="/unsplash_mEZ3PoFGs_k.svg" fill className="object-cover" alt="user left" />
//           </div>

//           <div className="absolute top-[85px] right-[25px] w-[50px] h-[50px] rounded-full overflow-hidden z-10 shadow-md">
//             <Image src="/unsplash_et_78QkMMQs.svg" fill className="object-cover" alt="user top right" />
//           </div>

//           <div className="absolute top-[190px] right-[0px] w-[45px] h-[45px] rounded-full overflow-hidden z-10 shadow-md">
//             <Image src="/unsplash_6anudmpILw4.svg" fill className="object-cover" alt="user far right" />
//           </div>

//           <div className="absolute bottom-[40px] right-[35px] w-[55px] h-[55px] rounded-full overflow-hidden z-10 shadow-md">
//             <Image src="/unsplash_W7b3eDUb_2I.svg" fill className="object-cover" alt="user bottom right" />
//           </div>

//           <div className="absolute bottom-[0px] left-[110px] w-[85px] h-[85px] rounded-full overflow-hidden z-10 shadow-md">
//             <Image src="/unsplash_OhKElOkQ3RE.svg" fill className="object-cover" alt="user bottom" />
//           </div>

//           <div className="absolute bottom-[100px] left-[15px] w-[55px] h-[55px] rounded-full overflow-hidden z-10 shadow-md">
//             <Image src="/unsplash_d1UPkiFd04A.svg" fill className="object-cover" alt="user mid left" />
//           </div>

//         </div>

//       </div>
//     </section>
//   );
// };

// export default HappyClients;



// "use client";

// import React from 'react';
// import Image from 'next/image';

// const HappyClients = () => {
//   return (
//     // <section className="flex flex-col items-center gap-[32px] md:gap-[48px] self-stretch pt-12 pb-2 md:pt-24 md:pb-16 px-5 bg-white w-full overflow-hidden">
// <section className="flex flex-col items-center gap-[32px] md:gap-[48px] self-stretch pt-10 pb-2 md:pt-4 md:pb-16 px-5 bg-white w-full overflow-hidden">
//       {/* 1. HEADER SECTION */}
//       <div className="flex flex-col items-center gap-4 text-center max-w-[764px] w-full mx-auto self-stretch">
//         <h3 className="font-['Lexend'] text-[30px] font-bold tracking-[px] text-[#0E2824] leading-[30px]">
//           What our happy <span className="text-[#FAC03A]">client say</span>
//         </h3>
//         <p className="font-['Lexend'] text-[16px] font-normal leading-[26px] text-[#0E2824] self-stretch">
//           Several selected clients, who already believe in our service.
//         </p>
//       </div>

//       {/* 2. MAIN CONTENT AREA - Added md:flex-row for iPad */}
//       <div className="flex flex-col md:flex-row lg:flex-row items-center justify-center gap-10 md:gap-6 lg:gap-[80px] w-full max-w-[1440px] mx-auto px-4">
        
//         {/* LEFT: Matthew Paul Image Frame - Scaled for iPad (md:max-w-[300px]) */}
//         <div className="relative w-full max-w-[350px] md:max-w-[300px] lg:max-w-[461px] aspect-[461/506] shrink-0">
          
//           {/* Dot Pattern */}
//           <div className="absolute top-[0px] right-[40px] -z-10 opacity-30">
//             <Image src="/dots.svg" width={150} height={150} alt="pattern" />
//           </div>
        
//           {/* Black Ring */}
//           <div className="absolute bottom-[40px] left-[0px] w-[80px] md:w-[100px] lg:w-[120px] h-[80px] md:h-[100px] lg:h-[120px] rounded-full border-[10px] border-[#0E2824] -z-10"></div>

//           {/* Main Image */}
//           <div className="w-full h-full rounded-t-[230px] rounded-b-[40px] overflow-hidden">
//             <Image 
//               src="/Frame 6839 1.png" 
//               alt="Matthew Paul"
//               fill
//               className="object-cover"
//               priority
//             />
//           </div>
//         </div>

//         {/* MIDDLE: Testimonial Text Section - Adjusted widths for iPad */}
//         <div className="flex flex-col items-start md:items-start lg:items-start gap-8 max-w-[400px] md:max-w-[280px] lg:max-w-[400px] w-full text-left">
//           <div className="flex flex-col gap-4 items-start self-stretch">
//             <h3 className="font-['Lexend'] text-[30px] font-bold tracking-[-0.8px] text-[#0E2824] w-full">
//               Matthew Paul
//             </h3>
//             <p className="font-['Lexend'] text-[18px] md:text-[18px] lg:text-[20px] font-normal leading-normal text-[#0E2824] self-stretch">
//               Perfect, very good job! Thank you for the amazing design and work. 
//               Really impressed with the high quality and quick turnaround time. Highly recommend.
//             </p>
//           </div>

//           {/* Pagination */}
//           <div className="flex items-center gap-2">
//             <div className="w-[36px] h-[16px] rounded-[8px] bg-[#FAC03A]"></div>
//             <div className="w-[16px] h-[16px] rounded-full bg-[#FFF9EB]"></div>
//             <div className="w-[16px] h-[16px] rounded-full bg-[#FFF9EB]"></div>
//             <div className="w-[16px] h-[16px] rounded-full bg-[#FFF9EB]"></div>
//           </div>
//         </div>

//        {/* RIGHT: Avatar Cloud Box - Scaled down for iPad (md:scale-[0.6]) to prevent overflow */}
//         <div className="relative w-[348px] h-[355px] shrink-0 mt-8 md:mt-0 lg:mt-0 scale-90 md:scale-[0.6] lg:scale-100 origin-center md:origin-right lg:origin-center">
          
//           <div className="absolute top-[120px] left-[110px] w-[110px] h-[110px] rounded-full overflow-hidden border-4 border-white shadow-lg z-20">
//              <Image src="/unsplash_O3ymvT7Wf9U.svg" fill className="object-cover" alt="center user" />
//           </div>

//           <div className="absolute top-[10px] left-[140px] w-[60px] h-[60px] rounded-full overflow-hidden z-10 shadow-md">
//             <Image src="/unsplash_3TLl_97HNJo.svg" fill className="object-cover" alt="user top" />
//           </div>

//           <div className="absolute top-[75px] left-[10px] w-[85px] h-[85px] rounded-full overflow-hidden z-10 shadow-md">
//             <Image src="/unsplash_mEZ3PoFGs_k.svg" fill className="object-cover" alt="user left" />
//           </div>

//           <div className="absolute top-[85px] right-[25px] w-[50px] h-[50px] rounded-full overflow-hidden z-10 shadow-md">
//             <Image src="/unsplash_et_78QkMMQs.svg" fill className="object-cover" alt="user top right" />
//           </div>

//           <div className="absolute top-[190px] right-[0px] w-[45px] h-[45px] rounded-full overflow-hidden z-10 shadow-md">
//             <Image src="/unsplash_6anudmpILw4.svg" fill className="object-cover" alt="user far right" />
//           </div>

//           <div className="absolute bottom-[40px] right-[35px] w-[55px] h-[55px] rounded-full overflow-hidden z-10 shadow-md">
//             <Image src="/unsplash_W7b3eDUb_2I.svg" fill className="object-cover" alt="user bottom right" />
//           </div>

//           <div className="absolute bottom-[0px] left-[110px] w-[85px] h-[85px] rounded-full overflow-hidden z-10 shadow-md">
//             <Image src="/unsplash_OhKElOkQ3RE.svg" fill className="object-cover" alt="user bottom" />
//           </div>

//           <div className="absolute bottom-[100px] left-[15px] w-[55px] h-[55px] rounded-full overflow-hidden z-10 shadow-md">
//             <Image src="/unsplash_d1UPkiFd04A.svg" fill className="object-cover" alt="user mid left" />
//           </div>
//         </div>

//       </div>
//     </section>
//   );
// };

// export default HappyClients;



// "use client";

// import React from 'react';
// import Image from 'next/image';
// import siteData from '../data/siteData.json';

// const HappyClients = () => {
//   const { header, testimonial, avatars } = siteData.happyClients;

//   return (
//     // <section className="flex flex-col items-center gap-[32px] md:gap-[48px] self-stretch pt-4 pb-2 md:pt-4 md:pb-16 px-5 bg-white w-full overflow-hidden">
//       // HappyClients.jsx
// <section className="flex flex-col items-center gap-[32px] md:gap-[48px] self-stretch pt-16 pb-2 md:pt-2 md:pb-16 px-5 bg-white w-full overflow-hidden">
//       {/* 1. HEADER SECTION */}
//       <div className="flex flex-col items-center gap-2 text-center max-w-[764px] w-full mx-auto self-stretch">
//         <h3 className="font-['Lexend'] text-[30px] font-bold tracking-[px] text-[#0E2824] leading-[30px]">
//           {header.title} <span className="text-[#FAC03A]">{header.highlight}</span>
//         </h3>
//         <p className="font-['Lexend'] text-[16px] font-normal leading-[26px] text-[#0E2824] self-stretch">
//           {header.description}
//         </p>
//       </div>
// {/* 2. MAIN CONTENT AREA */}
// <div className="flex flex-col md:flex-row lg:flex-row items-center justify-between gap-10 md:gap-6 lg:gap-10 w-full max-w-[1800px] mx-auto px-4 md:px-10">
  
//   <div className="relative w-full max-w-[35]0px] md:max-w-[461px] lg:max-w-[500px] aspect-[461/506] shrink-0">
//     <div className="absolute top-[0px] right-[40px] -z-10 opacity-30">
//       <Image src="/dots.svg" width={150} height={150} alt="pattern" />
//     </div>
//     <div className="absolute bottom-[40px] left-[0px] w-[80px] md:w-[100px] lg:w-[120px] h-[80px] md:h-[100px] lg:h-[120px] rounded-full border-[10px] border-[#0E2824] -z-10"></div>
//     <div className="w-full h-full rounded-t-[230px] rounded-b-[40px] overflow-hidden">
//       <Image 
//         src={testimonial.image} 
//         alt={testimonial.name}
//         fill
//         className="object-cover"
//         priority
//       />
//     </div>
//   </div>

//   <div className="flex flex-col items-start md:items-start lg:items-start gap-8 max-w-[400px] md:max-w-[400px] lg:max-w-[700px] flex-1 text-left px-4">
//     <div className="flex flex-col gap-4 items-start self-stretch">
//       <h3 className="font-['Lexend'] text-[30px] md:text-[36px] font-bold tracking-[-0.8px] text-[#0E2824] w-full">
//         {testimonial.name}
//       </h3>
//       {/* <p className="font-['Lexend'] text-[18px] md:text-[20px] lg:text-[22px] font-normal leading-relaxed text-[#0E2824] self-stretch">
//         {testimonial.text}
//       </p> */}
//       <p className="font-['Lexend'] text-[20px] md:text-[20px] lg:text-[20px] font-normal leading-[32px] md:leading-[38px] lg:leading-[42px] text-[#0E2824] self-stretch lg:max-w-[500px]">
//   {testimonial.text}
// </p>
//     </div>

//     {/* Pagination dots */}
//     <div className="flex items-center gap-2">
//       <div className="w-[36px] h-[16px] rounded-[8px] bg-[#FAC03A]"></div>
//       <div className="w-[16px] h-[16px] rounded-full bg-[#FFF9EB]"></div>
//       <div className="w-[16px] h-[16px] rounded-full bg-[#FFF9EB]"></div>
//       <div className="w-[16px] h-[16px] rounded-full bg-[#FFF9EB]"></div>
//     </div>
//   </div>

//   {/* RIGHT: Avatar Cloud Box */}
//   <div className="relative w-[348px] h-[360px] shrink-0 mt-8 md:mt-0 lg:mt-0 scale-90 md:scale-[0.8] lg:scale-110 origin-center md:origin-right lg:origin-right lg:-translate-x-16 g:-translate-y-12">
//     {avatars.map((avatar, index) => (
//       <div key={index} className={`absolute rounded-full overflow-hidden shadow-md border-white ${avatar.style}`}>
//         <Image src={avatar.src} fill className="object-cover" alt="client" />
//       </div>
//     ))}
//   </div>

// </div>
//     </section>
//   );
// };

// export default HappyClients;



"use client";

import React from 'react';
import Image from 'next/image';
import siteData from '../data/siteData.json';

const HappyClients = () => {
  const { header, testimonial, avatars } = siteData.happyClients;

  return (
    <section className="flex flex-col items-center gap-[32px] md:gap-[48px] self-stretch pt-16 pb-10 md:pt-2 md:pb-16 bg-white w-full overflow-hidden">
      
      {/* 1. HEADER SECTION - Desktop & Mobile remains consistent */}
      <div className="flex flex-col items-center gap-2 text-center max-w-[764px] w-full mx-auto px-5">
        <h3 className="font-['Lexend'] text-[30px] font-bold tracking-[px] text-[#0E2824] leading-[30px]">
          {header.title} <span className="text-[#FAC03A]">{header.highlight}</span>
        </h3>
        <p className="font-['Lexend'] text-[16px] font-normal leading-[26px] text-[#0E2824] self-stretch">
          {header.description}
        </p>
      </div>

      {/* 2. MAIN CONTENT AREA */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-10 md:gap-6 lg:gap-10 w-full max-w-[1800px] mx-auto px-4 md:px-10">
        
        {/* Matthew Paul Image - Centered on Mobile */}
        <div className="relative w-full max-w-[330px] md:max-w-[461px] lg:max-w-[500px] aspect-[461/506] shrink-0 mx-auto md:mx-0">
          <div className="absolute top-[0px] right-[-10px] md:right-[40px] -z-10 opacity-30">
            <Image src="/dots.svg" width={120} height={120} alt="pattern" />
          </div>
          <div className="absolute bottom-[40px] left-[-20px] md:left-[0px] w-[80px] md:w-[100px] lg:w-[120px] h-[80px] md:h-[100px] lg:h-[120px] rounded-full border-[10px] border-[#0E2824] -z-10"></div>
          <div className="w-full h-full rounded-t-[230px] rounded-b-[40px] overflow-hidden">
            <Image 
              src={testimonial.image} 
              alt={testimonial.name}
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>

   {/* Text Content - Mobile-ilum Left Aligned aaga maatriyullaen */}
<div className="flex flex-col items-start md:items-start gap-8 max-w-full md:max-w-[400px] lg:max-w-[700px] flex-1 text-left md:text-left px-4">
  <div className="flex flex-col gap-4 items-start md:items-start self-stretch">
    <h3 className="font-['Lexend'] text-[30px] md:text-[36px] font-bold tracking-[-0.8px] text-[#0E2824] w-full">
      {testimonial.name}
    </h3>
    <p className="font-['Lexend'] text-[20px] md:text-[20px] lg:text-[20px] font-normal leading-[32px] md:leading-[38px] lg:leading-[42px] text-[#0E2824] self-stretch lg:max-w-[500px]">
      {testimonial.text}
    </p>
  </div>

          {/* Pagination dots */}
          <div className="flex items-center gap-2 self-start md:self-auto">
            <div className="w-[36px] h-[16px] rounded-[8px] bg-[#FAC03A]"></div>
            <div className="w-[16px] h-[16px] rounded-full bg-[#FFF9EB]"></div>
            <div className="w-[16px] h-[16px] rounded-full bg-[#FFF9EB]"></div>
            <div className="w-[16px] h-[16px] rounded-full bg-[#FFF9EB]"></div>
          </div>
        </div>

      {/* RIGHT: Avatar Cloud Box - iPhone-il size-ai kuraithu rendu side-um cut aaga vaithen */}
<div className="relative w-full h-[380px] md:w-[348px] md:h-[360px] shrink-0 mt-4 md:mt-0 flex justify-center overflow-visible">
  <div className="relative w-[370px] h-[360px] shrink-0 
    /* iPhone (Mobile) specific: Size-ai konjam kuraithullaen scale-[1.25] */
    scale-[1.25] left-1/2 -translate-x-38
    /* Desktop reset: Original desktop design-il entha change-um irukkaathu */
    md:scale-[0.8] md:left-auto md:translate-x-0 lg:scale-110 md:origin-right lg:-translate-x-16">
    
    {avatars.map((avatar, index) => (
      <div key={index} className={`absolute rounded-full overflow-hidden shadow-md border-white ${avatar.style}`}>
        <Image src={avatar.src} fill className="object-cover" alt="client" />
      </div>
    ))}
  </div>
</div>

      </div>
    </section>
  );
};

export default HappyClients;