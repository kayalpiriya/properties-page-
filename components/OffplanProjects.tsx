// "use client";

// import React from 'react';
// import Image from 'next/image';

// const OffplanProjects = () => {
//   const projectsData = [
//     { id: 1, image: "/Rectangle 27.png", title: "2-Bedroom | Vacant | City View | Chiller on DEWA", price: "$4,200,000" },
//     { id: 2, image: "/Rectangle 27 (1).png", title: "2-Bedroom | Vacant | City View | Chiller on DEWA", price: "$4,200,000" },
//     { id: 3, image: "/Rectangle 27 (2).png", title: "2-Bedroom | Vacant | City View | Chiller on DEWA", price: "$4,200,000" },
//     { id: 4, image: "/Rectangle 27 (3).png", title: "2-Bedroom | Vacant | City View | Chiller on DEWA", price: "$4,200,000" },
//     { id: 5, image: "/Rectangle 27 (4).png", title: "2-Bedroom | Vacant | City View | Chiller on DEWA", price: "$4,200,000" },
//     { id: 6, image: "/Rectangle 27 (5).png", title: "2-Bedroom | Vacant | City View | Chiller on DEWA", price: "$4,200,000" },
//   ];

//   return (
//     // <section className="flex flex-col items-center gap-[24px] self-stretch py-10 px-5 md:py-20 md:px-10 bg-[#FFFF] w-full">
//       <section className="flex flex-col items-center gap-[24px] self-stretch pt-2 pb-1 px-5 md:pt-1 md:pb-2 md:px-10 bg-white w-full">
//       {/* HEADER SECTION */}
//       <div className="max-w-[720px] w-full flex flex-col items-center justify-center text-center mx-auto mb-2">
//         <h3 className="font-['Lexend'] text-[30px] font-bold tracking-[0] text-[#0E2824] leading-[40px]">
//           Latest offplan projects in <span className="text-[#FAC03A]">Dubai</span>
//         </h3>
//       </div>

//       {/* PROJECTS GRID */}
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[24px] w-full max-w-[1600px] mx-auto">
//         {projectsData.map((project) => (
//           /* Main Box Layout */
//           <div 
//             key={project.id} 
//             className="flex flex-col items-start self-stretch rounded-[12px] border border-[#E6E7E7] bg-white overflow-hidden shadow-sm"
//           >
            
//             {/* Image Layout: height 205px */}
//             <div className="h-[205px] w-full relative self-stretch">
//               <Image 
//                 src={project.image} 
//                 alt={project.title}
//                 fill
//                 className="object-cover"
//                 sizes="(max-width: 768px) 100vw, 33vw"
//               />
//             </div>

//             {/* Content Box: Padding 20px, Gap 24px */}
//             <div className="flex p-[20px] flex-col items-start gap-[24px] self-stretch">
              
//               {/* Title and Price */}
//               <div className="flex flex-col items-start gap-1 self-stretch">
//                 <h6 className="font-['Lexend'] text-[16px] font-semibold text-[#061210] self-stretch leading-normal">
//                   {project.title}
//                 </h6>
//                 <p className="font-['Lexend'] text-[16px] font-normal leading-[26px] text-[#061210] self-stretch">
//                   {project.price}
//                 </p>
//               </div>

//               {/* Location Layout */}
//               <div className="flex items-center gap-2 self-stretch">
//                 <div className="w-4 h-4 flex-shrink-0">
//                   <Image src="/location.svg" width={16} height={16} alt="location" />
//                 </div>
//                 <p className="font-['Lexend'] text-[16px] font-normal leading-[26px] text-[#061210] flex-1 overflow-hidden text-ellipsis whitespace-nowrap line-clamp-1">
//                   Atlantis The Royal Residences, Dubai
//                 </p>
//               </div>

//               {/* Description Layout */}
//               <p className="font-['Lexend'] text-[16px] font-normal leading-[26px] text-[#B2B6B5] self-stretch line-clamp-3 overflow-hidden text-ellipsis">
//                 BuyOwn House Properties is delighted to present this large 7-bedroom villa plus 
//               </p>

//               {/* Features & Button */}
//               <div className="flex items-center justify-between self-stretch">
//                 <div className="flex items-center gap-4">
//                   <div className="flex items-center gap-1">
//                     <Image src="/bathtub.png" width={14} height={14} alt="bath" />
//                     <span className="font-['Lexend'] text-[14px] text-[#061210]">2</span>
//                   </div>
//                   <div className="flex items-center gap-1">
//                     <Image src="/bed.png" width={14} height={14} alt="bed" />
//                     <span className="font-['Lexend'] text-[14px] text-[#061210]">2</span>
//                   </div>
//                   <div className="flex items-center gap-1">
//                     <Image src="/square_foot.png" width={14} height={14} alt="sqft" />
//                     <span className="font-['Lexend'] text-[14px] text-[#061210]">2</span>
//                   </div>
//                 </div>

//                 {/* <button className="flex px-[14px] py-[6px] justify-center items-center rounded-[8px] border border-[#E6E7E7] bg-white hover:bg-black hover:text-white transition-all">
//                   <span className="font-['Open_Sans'] text-[12px] font-normal text-[#030807] hover:text-inherit">Book Now</span>
//                 </button> */}
//                 <button className="group/btn flex px-[14px] py-[6px] justify-center items-center rounded-[8px] border border-[#E6E7E7] bg-white hover:bg-black active:bg-black transition-all">
//   <span className="font-['Open_Sans'] text-[12px] font-normal text-[#030807] group-hover/btn:text-white group-active/btn:text-white">
//     Book Now
//   </span>
// </button>
//               </div>

//             </div>
//           </div>
//         ))}
//       </div>

//       {/* ALL ADS BUTTON SECTION */}
//       <div className="flex items-center justify-center gap-[12px] mt-8 cursor-pointer group">
//         <div 
//           className="w-[48px] h-[48px] flex justify-center items-center rounded-full shrink-0 shadow-[0_6px_32px_0_rgba(170,187,198,0.28)] transition-transform group-hover:scale-105"
//           style={{
//             background: 'linear-gradient(90deg, rgba(94, 111, 108, 0.95) 19.79%, rgba(251, 205, 97, 0.95) 100%)'
//           }}
//         >
//           <Image src="/Rectangle 166.png" width={24} height={24} alt="round icon" className="rounded-full" />
//         </div>
//         <span className="font-['Lexend'] text-[16px] font-semibold text-[#0E2824]">
//           All ads
//         </span>
//         <div className="w-[16px] h-[16px] flex items-center justify-center transition-transform group-hover:translate-x-1">
//           <Image src="/Line arrow-right.svg" width={16} height={16} alt="arrow icon" />
//         </div>
//       </div>

//     </section>
//   );
// };

// export default OffplanProjects;


// "use client";

// import React from 'react';
// import Image from 'next/image';

// const OffplanProjects = () => {
//   const projectsData = [
//     { id: 1, image: "/Rectangle 27.png", title: "2-Bedroom | Vacant | City View | Chiller on DEWA", price: "$4,200,000" },
//     { id: 2, image: "/Rectangle 27 (1).png", title: "2-Bedroom | Vacant | City View | Chiller on DEWA", price: "$4,200,000" },
//     { id: 3, image: "/Rectangle 27 (2).png", title: "2-Bedroom | Vacant | City View | Chiller on DEWA", price: "$4,200,000" },
//     { id: 4, image: "/Rectangle 27 (3).png", title: "2-Bedroom | Vacant | City View | Chiller on DEWA", price: "$4,200,000" },
//     { id: 5, image: "/Rectangle 27 (4).png", title: "2-Bedroom | Vacant | City View | Chiller on DEWA", price: "$4,200,000" },
//     { id: 6, image: "/Rectangle 27 (5).png", title: "2-Bedroom | Vacant | City View | Chiller on DEWA", price: "$4,200,000" },
//   ];

//   return (
//     // Section spacing adjusted for iPad (md:py-16)
//     // <section className="flex flex-col items-center gap-[24px] self-stretch pt-10 pb-12 px-5 md:px-10 lg:px-20 md:py-16 bg-white w-full">
// <section className="flex flex-col items-center gap-[24px] self-stretch pt-2 pb-2 px-5 md:px-10 lg:px-20 md:pt-4 md:pb-15 bg-white w-full">
//       {/* HEADER SECTION */}
//       <div className="max-w-[720px] w-full flex flex-col items-center justify-center text-center mx-auto mb-4 md:mb-2">
//         <h3 className="font-['Lexend'] text-[28px] md:text-[32px] lg:text-[36px] font-bold tracking-[0] text-[#0E2824] leading-[38px] md:leading-[44px]">
//           Latest offplan projects in <span className="text-[#FAC03A]">Dubai</span>
//         </h3>
//       </div>

//       {/* PROJECTS GRID: iPad (md) - 2 columns, Desktop (lg) - 3 columns */}
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-[24px] w-full max-w-[1500px] mx-auto">
//         {projectsData.map((project) => (
//           /* Main Box Layout */
//           <div 
//             key={project.id} 
//             className="flex flex-col items-start self-stretch rounded-[12px] border border-[#E6E7E7] bg-white overflow-hidden shadow-sm transition-shadow hover:shadow-md"
//           >
            
//             {/* Image Layout: iPad-ல் படத்தின் உயரம் சரியாக இருக்கும்படி செய்யப்பட்டுள்ளது */}
//             <div className="h-[205px] md:h-[220px] lg:h-[240px] w-full relative self-stretch">
//               <Image 
//                 src={project.image} 
//                 alt={project.title}
//                 fill
//                 className="object-cover"
//                 sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
//               />
//             </div>

//             {/* Content Box: Padding adjusted for iPad tablets */}
//             <div className="flex p-[20px] md:p-[24px] flex-col items-start gap-[20px] md:gap-[24px] self-stretch">
              
//               {/* Title and Price */}
//               <div className="flex flex-col items-start gap-1 self-stretch">
//                 <h6 className="font-['Lexend'] text-[16px] md:text-[18px] font-semibold text-[#061210] self-stretch leading-tight md:leading-normal line-clamp-2 h-[44px] md:h-auto">
//                   {project.title}
//                 </h6>
//                 <p className="font-['Lexend'] text-[16px] md:text-[18px] font-normal leading-[26px] text-[#061210] self-stretch">
//                   {project.price}
//                 </p>
//               </div>

//               {/* Location Layout */}
//               <div className="flex items-center gap-2 self-stretch">
//                 <div className="w-4 h-4 flex-shrink-0">
//                   <Image src="/location.svg" width={16} height={16} alt="location" />
//                 </div>
//                 <p className="font-['Lexend'] text-[14px] md:text-[15px] lg:text-[16px] font-normal leading-normal text-[#061210] flex-1 overflow-hidden text-ellipsis whitespace-nowrap line-clamp-1">
//                   Atlantis The Royal Residences, Dubai
//                 </p>
//               </div>

//               {/* Description Layout */}
//               <p className="font-['Lexend'] text-[14px] md:text-[15px] lg:text-[16px] font-normal leading-[22px] md:leading-[26px] text-[#B2B6B5] self-stretch line-clamp-3 overflow-hidden text-ellipsis">
//                 BuyOwn House Properties is delighted to present this large 7-bedroom villa plus 
//               </p>

//               {/* Features & Button */}
//               <div className="flex items-center justify-between self-stretch mt-2">
//                 <div className="flex items-center gap-3 md:gap-4">
//                   <div className="flex items-center gap-1">
//                     <Image src="/bathtub.png" width={14} height={14} alt="bath" />
//                     <span className="font-['Lexend'] text-[13px] md:text-[14px] text-[#061210]">2</span>
//                   </div>
//                   <div className="flex items-center gap-1">
//                     <Image src="/bed.png" width={14} height={14} alt="bed" />
//                     <span className="font-['Lexend'] text-[13px] md:text-[14px] text-[#061210]">2</span>
//                   </div>
//                   <div className="flex items-center gap-1">
//                     <Image src="/square_foot.png" width={14} height={14} alt="sqft" />
//                     <span className="font-['Lexend'] text-[13px] md:text-[14px] text-[#061210]">2</span>
//                   </div>
//                 </div>

//                 <button className="group/btn flex px-[12px] md:px-[16px] py-[6px] md:py-[8px] justify-center items-center rounded-[8px] border border-[#E6E7E7] bg-white hover:bg-black active:bg-black transition-all">
//                   <span className="font-['Open_Sans'] text-[11px] md:text-[12px] font-normal text-[#030807] group-hover/btn:text-white group-active/btn:text-white">
//                     Book Now
//                   </span>
//                 </button>
//               </div>

//             </div>
//           </div>
//         ))}
//       </div>

//       {/* ALL ADS BUTTON SECTION */}
//       <div className="flex items-center justify-center gap-[12px] mt- cursor-pointer group">
//         <div 
//           className="w-[48px] h-[48px] flex justify-center items-center rounded-full shrink-0 shadow-[0_6px_32px_0_rgba(170,187,198,0.28)] transition-transform group-hover:scale-105"
//           style={{
//             background: 'linear-gradient(90deg, rgba(94, 111, 108, 0.95) 19.79%, rgba(251, 205, 97, 0.95) 100%)'
//           }}
//         >
//           <Image src="/Rectangle 166.png" width={24} height={24} alt="round icon" className="rounded-full" />
//         </div>
//         <span className="font-['Lexend'] text-[16px] font-semibold text-[#0E2824]">
//           All ads
//         </span>
//         <div className="w-[16px] h-[16px] flex items-center justify-center transition-transform group-hover:translate-x-1">
//           <Image src="/Line arrow-right.svg" width={16} height={16} alt="arrow icon" />
//         </div>
//       </div>

//     </section>
//   );
// };

// export default OffplanProjects;



"use client";

import React from 'react';
import Image from 'next/image';
import siteData from '../data/siteData.json';

const OffplanProjects = () => {
  const { header, projects, labels } = siteData.offplanProjects;

  return (
    // <section className="flex flex-col items-center gap-[12px] self-stretch pt-2 pb-2 px-5 md:px-10 lg:px-20 md:pt-4 md:pb-4 bg-white w-full">
     // OffplanProjects.jsx
<section className="flex flex-col items-center gap-[12px] self-stretch pt-2 pb-16 md:pb-17 px-5 md:px-10 lg:px-20 md:pt-4 bg-white w-full"> 
      {/* HEADER SECTION */}
      <div className="max-w-[720px] w-full flex flex-col items-center justify-center text-center mx-auto mb-4 md:mb-2">
        <h3 className="font-['Lexend'] text-[30px] md:text-[32px] lg:text-[30px] font-bold tracking-[0] text-[#0E2824] leading-[38px] md:leading-[44px]">
          {header.title} <span className="text-[#FAC03A]">{header.highlight}</span>
        </h3>
      </div>

      {/* PROJECTS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-[24px] w-full max-w-[1800px] mx-auto">
        {projects.map((project) => (
          <div 
            key={project.id} 
            className="flex flex-col items-start self-stretch rounded-[12px] border border-[#E6E7E7] bg-white overflow-hidden shadow-sm transition-shadow hover:shadow-md"
          >
            
            {/* Image Layout */}
            <div className="h-[205px] md:h-[220px] lg:h-[240px] w-full relative self-stretch rounded-[12px] overflow-hidden">
              <Image 
                src={project.image} 
                alt={project.title}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
            </div>

            {/* Content Box */}
            <div className="flex p-[20px] md:p-[24px] flex-col items-start gap-[20px] md:gap-[24px] self-stretch">
              
              <div className="flex flex-col items-start gap-1 self-stretch">
                <h6 className="font-['Lexend'] text-[16px] md:text-[18px] font-semibold text-[#061210] self-stretch leading-tight md:leading-normal line-clamp-2 h-[44px] md:h-auto">
                  {project.title}
                </h6>
                <p className="font-['Lexend'] text-[16px] md:text-[18px] font-normal leading-[26px] text-[#061210] self-stretch">
                  {project.price}
                </p>
              </div>

              <div className="flex items-center gap-2 self-stretch">
                <div className="w-4 h-4 flex-shrink-0">
                  <Image src="/location.svg" width={16} height={16} alt="location" />
                </div>
                <p className="font-['Lexend'] text-[14px] md:text-[15px] lg:text-[16px] font-normal leading-normal text-[#061210] flex-1 overflow-hidden text-ellipsis whitespace-nowrap line-clamp-1">
                  {labels.location}
                </p>
              </div>

              <p className="font-['Lexend'] text-[14px] md:text-[15px] lg:text-[16px] font-normal leading-[22px] md:leading-[26px] text-[#B2B6B5] self-stretch line-clamp-3 overflow-hidden text-ellipsis">
                {labels.description}
              </p>

              <div className="flex items-center justify-between self-stretch mt-2">
                <div className="flex items-center gap-3 md:gap-4">
                  <div className="flex items-center gap-1">
                    <Image src="/bathtub.png" width={14} height={14} alt="bath" />
                    <span className="font-['Lexend'] text-[13px] md:text-[14px] text-[#061210]">2</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Image src="/bed.png" width={14} height={14} alt="bed" />
                    <span className="font-['Lexend'] text-[13px] md:text-[14px] text-[#061210]">2</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Image src="/square_foot.png" width={14} height={14} alt="sqft" />
                    <span className="font-['Lexend'] text-[13px] md:text-[14px] text-[#061210]">2</span>
                  </div>
                </div>

                <button className="group/btn flex px-[12px] md:px-[16px] py-[6px] md:py-[8px] justify-center items-center rounded-[8px] border border-[#E6E7E7] bg-white hover:bg-black active:bg-black transition-all">
                  <span className="font-['Open_Sans'] text-[11px] md:text-[12px] font-normal text-[#030807] group-hover/btn:text-white group-active/btn:text-white">
                    {labels.bookNow}
                  </span>
                </button>
              </div>

            </div>
          </div>
        ))}
      </div>

  {/* ALL ADS BUTTON */}
<div className="flex items-center justify-center mt-2 cursor-pointer group relative">
  <div className="flex items-center">
    
    <div 
      className="w-[48px] h-[48px] rounded-full shrink-0 shadow-[0_6px_32px_0_rgba(170,187,198,0.28)] transition-transform group-hover:scale-105 z-0"
      style={{ background: 'linear-gradient(90deg, rgba(94, 111, 108, 0.95) 19.79%, rgba(251, 205, 97, 0.95) 100%)' }}
    >
    </div>

    {/* Text & Arrow Overlap */}
    <div className="flex items-center gap-[8px] ml-[-20px] z-10">
      <span className="font-['Lexend'] text-[16px] font-semibold text-[#0E2824] whitespace-nowrap">
        {labels.allAds}
      </span>
      <div className="w-[16px] h-[16px] flex items-center justify-center transition-transform group-hover:translate-x-1">
        <Image src="/Line arrow-right.svg" width={16} height={16} alt="arrow icon" />
      </div>
    </div>

  </div>
</div>

    </section>
  );
};

export default OffplanProjects;