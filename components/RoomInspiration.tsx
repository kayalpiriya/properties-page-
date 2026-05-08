// "use client";

// import React from 'react';
// import Image from 'next/image';

// const RoomInspiration = () => {
//   return (
//     <section className="flex flex-col lg:flex-row items-start gap-[40px] py-16 px-5 md:px-10 lg:pl-20 bg-white w-full overflow-hidden">
      
//       {/* LEFT CONTENT SECTION */}
//       <div className="flex flex-col items-start gap-[20px] max-w-[320px] shrink-0 pt-10">
//         {/* Forces 3 lines using max-width and line-height */}
//         <h1 className="font-['Lexend'] text-[48px] font-bold text-[#0E2824] leading-[1.1] tracking-[-0.8px] self-stretch">
//           50+ Beautiful <br /> rooms <br /> inspiration
//         </h1>
//         <p className="font-['Lexend'] text-[16px] font-normal leading-[26px] text-[#B4BCBB] self-stretch">
//           Our designer already made a lot of beautiful prototipe of rooms that inspire you
//         </p>
        
//         {/* ARROW BUTTONS */}
//         <div className="flex items-center gap-[10px] mt-4">
//           <button className="flex w-[48px] h-[48px] justify-center items-center rounded-full bg-white border border-[#E6E7E7] hover:bg-[#FAC03A] transition-all shadow-sm">
//             <Image src="/Line arrow-left.svg" width={24} height={24} alt="prev" />
//           </button>
//           <button className="flex w-[48px] h-[48px] justify-center items-center rounded-full bg-white border border-[#E6E7E7] hover:bg-[#FAC03A] transition-all shadow-sm">
//             <Image src="/Line arrow-right.svg" width={24} height={24} alt="next" />
//           </button>
//         </div>
//       </div>

//       {/* RIGHT IMAGES SLIDER SECTION */}
//       <div className="flex flex-col items-start gap-[40px] w-full">
        
//         {/* Images Container */}
//         <div className="flex items-start gap-[24px] w-full">
          
//           {/* FIRST IMAGE BOX (Tall: 580px) */}
//           <div className="relative w-[400px] h-[580px] shrink-0 rounded-[4px] overflow-hidden flex items-end">
//             <Image 
//               src="/Image.png" 
//               alt="Tall Room"
//               fill
//               className="object-cover"
//               priority
//             />
            
//             {/* WHITE INFO BOX - Positioned exactly like screenshot */}
//             <div className="relative z-10 ml-6 mb-6 flex max-w-[280px] p-[32px_16px] flex-col items-start gap-[8px] bg-[rgba(255,255,255,0.72)] backdrop-blur-[1.5px] rounded-[4px]">
//               <div className="flex items-center gap-[8px]">
//                 <span className="font-['Poppins'] text-[16px] font-medium text-[#5E6F6C]">2032</span>
//                 <div className="w-[24px] h-[1px] bg-[#5E6F6C]"></div>
//                 <span className="font-['Poppins'] text-[16px] font-medium text-[#5E6F6C]">from 250 000$</span>
//               </div>
//               <h4 className="font-['Lexend'] text-[24px] font-semibold text-[#06110F] tracking-[-0.8px] self-stretch">
//                 Purchasing real estate in UAE
//               </h4>
              
//               {/* BLACK ARROW BOX */}
//               <div className="absolute bottom-0 right-[-48px] flex w-[48px] h-[48px] justify-center items-center bg-[#061210] cursor-pointer">
//                 <Image src="/Line arrow-right.svg" width={24} height={24} alt="go" className="invert" />
//               </div>
//             </div>
//           </div>

//           {/* SECOND IMAGE BOX (Shorter: 486px) */}
//           <div className="relative w-[372px] h-[486px] shrink-0 rounded-[4px] overflow-hidden">
//             <Image 
//               src="/Rectangle 25.png" 
//               alt="Shorter Room 1"
//               fill
//               className="object-cover"
//             />
//           </div>

//           {/* THIRD IMAGE BOX (Only a small portion visible) */}
//           <div className="relative w-[372px] h-[486px] shrink-0 rounded-[4px] overflow-hidden">
//             <Image 
//               src="/Rectangle 26.png" 
//               alt="Shorter Room 2"
//               fill
//               className="object-cover"
//             />
//           </div>
//         </div>

//         {/* PAGINATION DOTS - Left aligned under the 1st image */}
//         <div className="flex items-center gap-[12px] ml-2">
//            {/* Yellow active dot */}
//            <div className="w-[27px] h-[27px] rounded-full border-2 border-[#FAC03A] flex items-center justify-center">
//               <div className="w-[11px] h-[11px] rounded-full bg-[#FAC03A]"></div>
//            </div>
//            {/* Inactive dots */}
//            <div className="w-[11px] h-[11px] rounded-full bg-[#E6E7E7]"></div>
//            <div className="w-[11px] h-[11px] rounded-full bg-[#E6E7E7]"></div>
//            <div className="w-[11px] h-[11px] rounded-full bg-[#E6E7E7]"></div>
//         </div>

//       </div>
//     </section>
//   );
// };

// export default RoomInspiration;


// "use client";

// import React from 'react';

// const RoomInspiration = () => {
//   return (
//     <section className="w-full bg-[#FCF8F3] py-[60px] md:py-[80px] px-[16px] md:px-[80px] font-lexend overflow-hidden">
//       <div className="max-w-[1440px] mx-auto flex flex-col lg:flex-row items-center gap-[40px] md:gap-[80px]">
        
//         {/* 1. LEFT CONTENT */}
//         <div className="w-full lg:w-[400px] flex flex-col items-start gap-[20px] self-stretch justify-center">
//           <div className="flex flex-col gap-[16px] self-stretch">
//             <h1 className="text-[#0E2824] text-[32px] md:text-[48px] font-[700] leading-tight tracking-[-0.8px] self-stretch">
//               50+ Beautiful rooms <br /> inspiration
//             </h1>
//             <p className="text-[#B4BCBB] text-[16px] font-[400] leading-[26px] self-stretch">
//               Our designer already made a lot of beautiful prototipe of rooms that inspire you
//             </p>
//           </div>

//           {/* Text Navigation Arrows - Pointing to your downloaded files */}
//           <div className="flex gap-[20px] items-center mt-[10px]">
//             <button className="cursor-pointer hover:opacity-70 transition-opacity">
//                <img src="/Line arrow-left.svg" alt="prev" className="w-[32px] h-[32px]" />
//             </button>
//             <button className="cursor-pointer hover:opacity-70 transition-opacity">
//                <img src="/Line arrow-right (2).svg" alt="next" className="w-[32px] h-[32px]" />
//             </button>
//           </div>
//         </div>

//         {/* 2. RIGHT SLIDER (3 Images) */}
//         {/* 'no-scrollbar' class adds CSS to hide scrollbar */}
//         <div className="w-full lg:flex-1 flex items-end gap-[24px] overflow-x-auto no-scrollbar pb-10">
          
//           {/* IMAGE 1 (400x580) */}
//           <div className="relative flex-shrink-0 w-[400px] h-[580px] rounded-[12px] overflow-visible">
//             <img 
//               src="/Image.png" 
//               className="w-full h-full object-cover rounded-[12px]" 
//               alt="Room 1" 
//             />
            
//             {/* Glass Box + Arrow Box with Space */}
//             <div className="absolute bottom-[24px] left-[24px] flex items-end">
//               {/* White Box */}
//               <div className="flex flex-col w-[280px] p-[32px_16px] items-start gap-[8px] rounded-[12px] bg-white/72 backdrop-blur-[1.5px]">
//                 <div className="flex items-center gap-2">
//                   <span className="text-[#5E6F6C] font-poppins text-[16px] font-[500] leading-[150%]">2032</span>
//                   <span className="text-[#5E6F6C]">—</span>
//                   <span className="text-[#5E6F6C] font-poppins text-[16px] font-[500] leading-[150%]">from 250 000$</span>
//                 </div>
//                 <h4 className="text-[#06110F] text-[24px] font-[600] leading-[30px] tracking-[-0.8px] line-clamp-2 self-stretch text-start">
//                   Purchasing real estate in UAE
//                 </h4>
//               </div>
              
//               {/* Dark Arrow Box - ml-[12px] space added */}
//               <div className="w-[48px] h-[48px] bg-[#061210] rounded-[12px] flex items-center justify-center flex-shrink-0 ml-[12px] mb-0 shadow-lg cursor-pointer">
//                 <img src="/Line arrow-right (1).svg" className="w-[24px] h-[24px]" alt="arrow" />
//               </div>
//             </div>
//           </div>

//           {/* IMAGE 2 (370x480) */}
//           <div className="flex-shrink-0 w-[370px] h-[480px]">
//             <img 
//               src="/Rectangle 25.png" 
//               className="w-full h-full object-cover rounded-[12px]" 
//               alt="Room 2" 
//             />
//           </div>

//           {/* IMAGE 3 (370x480) */}
//           <div className="flex-shrink-0 w-[370px] h-[480px]">
//             <img 
//               src="/room3.png" 
//               className="w-full h-full object-cover rounded-[12px]" 
//               alt="Room 3" 
//             />
//           </div>
//         </div>
//       </div>

//       {/* 3. PAGINATION DOTS */}
//       <div className="max-w-[1440px] mx-auto flex items-center justify-center lg:justify-start lg:ml-[480px] gap-[12px] mt-[40px]">
//         {/* Active Dot (Yellow) */}
//         <div className="w-[27px] h-[27px]">
//              <img src="/Active.svg" alt="active" className="w-full h-full object-contain" />
//         </div>
//         {/* Inactive Dots */}
//         <img src="/Ellipse 1.svg" alt="dot" className="w-[11px] h-[11px]" />
//         <img src="/Ellipse 1.svg" alt="dot" className="w-[11px] h-[11px]" />
//         <img src="/Ellipse 1.svg" alt="dot" className="w-[11px] h-[11px]" />
//       </div>

//       {/* CSS to hide scrollbar but allow scrolling */}
//       <style jsx>{`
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

// export default RoomInspiration;



// "use client";

// import React from 'react';

// const RoomInspiration = () => {
//   return (
//     <section className="w-full bg-[#FFFF] py-[40px] md:py-[80px] px-[16px] md:px-[80px] font-lexend overflow-hidden">
//       <div className="max-w-[1440px] mx-auto flex flex-col lg:flex-row items-center lg:items-start gap-[32px] md:gap-[80px]">
        
//         {/* 1. LEFT CONTENT SECTION */}
//         <div className="w-full lg:w-[400px] flex flex-col items-start gap-[20px] self-stretch justify-center">
//           <div className="flex flex-col gap-[16px] self-stretch">
//             <h1 className="text-[#0E2824] text-[32px] md:text-[48px] font-[700] leading-tight tracking-[-0.8px] self-stretch">
//               50+ Beautiful rooms <br /> inspiration
//             </h1>
//             <p className="text-[#B4BCBB] text-[16px] font-[400] leading-[26px] self-stretch">
//               Our designer already made a lot of beautiful prototipe of rooms that inspire you
//             </p>
//           </div>

//           {/* Arrows Section - No BG box on mobile */}
//           <div className="flex gap-[12px] md:gap-[20px] items-center mt-[10px]">
//             <button className="cursor-pointer">
//                <img src="/Line arrow-left.svg" alt="prev" className="w-[32px] h-[32px]" />
//             </button>
//             <button className="cursor-pointer">
//                <img src="/Line arrow-right (2).svg" alt="next" className="w-[32px] h-[32px]" />
//             </button>
//           </div>

//           {/* IPHONE ONLY PAGINATION (Visible only on mobile) */}
//           <div className="flex lg:hidden items-center gap-[12px] mt-[10px] mb-[10px]">
//             <img src="/Active.svg" alt="active" className="w-[27px] h-[27px]" />
//             <img src="/Ellipse 1.svg" alt="dot" className="w-[11px] h-[11px]" />
//             <img src="/Ellipse 1.svg" alt="dot" className="w-[11px] h-[11px]" />
//             <img src="/Ellipse 1.svg" alt="dot" className="w-[11px] h-[11px]" />
//           </div>
//         </div>

//         {/* 2. RIGHT SLIDER (Height Difference maintained) */}
//         <div className="w-full lg:flex-1 flex items-start gap-[20px] md:gap-[24px] overflow-x-auto no-scrollbar pb-10">
          
//           {/* IMAGE 1 (Tallest: iPhone 380px | Desktop 580px) */}
//           <div className="relative flex-shrink-0 w-[240px] md:w-[400px] h-[380px] md:h-[580px] rounded-[12px] overflow-visible">
//             <img 
//               src="/Image.png" 
//               className="w-full h-full object-cover rounded-[12px]" 
//               alt="Room 1" 
//             />
            
//             {/* White Glass Box inside Image */}
//             <div className="absolute bottom-[20px] left-[20px] md:bottom-[24px] md:left-[24px] flex items-end">
//               <div className="flex flex-col w-[200px] md:w-[280px] p-[20px_16px] md:p-[32px_16px] items-start gap-[8px] rounded-[12px] bg-white/72 backdrop-blur-[1.5px]">
//                 <div className="flex flex-col md:flex-row items-start md:items-center gap-1">
//                   <span className="text-[#5E6F6C] font-poppins text-[14px] md:text-[16px] font-[500] leading-[150%]">2032</span>
//                   <img src="/Line.svg" alt="line" className="w-[24px] h-[1px] md:mx-2" />
//                   <span className="text-[#5E6F6C] font-poppins text-[14px] md:text-[16px] font-[500] leading-[150%]">from 250 000$</span>
//                 </div>
//                 <h4 className="text-[#06110F] text-[18px] md:text-[24px] font-[600] leading-tight md:leading-[30px] tracking-[-0.8px] line-clamp-2 self-stretch text-start">
//                   Purchasing real estate in UAE
//                 </h4>
//               </div>
              
//               {/* Dark Arrow Box - ONLY VISIBLE ON DESKTOP (Hidden on iPhone) */}
//               <div className="hidden md:flex w-[48px] h-[48px] bg-[#061210] rounded-[12px] items-center justify-center flex-shrink-0 ml-[12px] shadow-lg">
//                 <img src="/Line arrow-right (1).svg" className="w-[24px] h-[24px]" alt="arrow" />
//               </div>
//             </div>
//           </div>

//           {/* IMAGE 2 (Shorter: iPhone 300px | Desktop 440px) */}
//           <div className="flex-shrink-0 w-[240px] md:w-[370px] h-[300px] md:h-[440px]">
//             <img 
//               src="/Rectangle 25.png" 
//               className="w-full h-full object-cover rounded-[12px]" 
//               alt="Room 2" 
//             />
//           </div>

//           {/* IMAGE 3 (Shorter: iPhone 300px | Desktop 440px) */}
//           <div className="flex-shrink-0 w-[240px] md:w-[370px] h-[300px] md:h-[440px]">
//             <img 
//               src="/room3.png" 
//               className="w-full h-full object-cover rounded-[12px]" 
//               alt="Room 3" 
//             />
//           </div>
//         </div>
//       </div>

//       {/* 3. DESKTOP ONLY PAGINATION */}
//       <div className="hidden lg:flex max-w-[1440px] mx-auto items-center justify-start lg:ml-[480px] gap-[12px] mt-[20px]">
//         <div className="w-[27px] h-[27px]">
//              <img src="/Active.svg" alt="active" className="w-full h-full object-contain" />
//         </div>
//         <img src="/Ellipse 1.svg" alt="dot" className="w-[11px] h-[11px]" />
//         <img src="/Ellipse 1.svg" alt="dot" className="w-[11px] h-[11px]" />
//         <img src="/Ellipse 1.svg" alt="dot" className="w-[11px] h-[11px]" />
//       </div>

//       <style jsx>{`
//         .no-scrollbar::-webkit-scrollbar { display: none; }
//         .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
//       `}</style>
//     </section>
//   );
// };

// export default RoomInspiration;


// "use client";

// import React from 'react';

// const RoomInspiration = () => {
//   return (
//     // <section className="w-full bg-[#FFFF] py-[40px] md:py-[80px] px-[16px] md:px-[80px] font-lexend overflow-hidden">
// <section className="w-full bg-[#FFFF] pt-[40px] md:pt-[80px] pb-[10px] md:pb-[20px] px-[16px] md:px-[80px] font-lexend overflow-hidden">
//       <div className="max-w-[1440px] mx-auto flex flex-col lg:flex-row items-center lg:items-start gap-[32px] md:gap-[80px]">
        
//         {/* 1. LEFT CONTENT SECTION */}
//         <div className="w-full lg:w-[400px] flex flex-col items-start gap-[20px] self-stretch justify-center">
//           <div className="flex flex-col gap-[16px] self-stretch">
//             {/* <h1 className="text-[#0E2824] text-[32px] md:text-[48px] font-[700] leading-tight tracking-[-0.8px] self-stretch">
//               50+ Beautiful rooms <br /> inspiration
//             </h1> */}
//             <h1 className="text-[#0E2824] text-[32px] md:text-[48px] font-[700] leading-tight tracking-[-0.8px] self-stretch">
//   50+ <br className="md:hidden" /> 
//   Beautiful <br className="md:hidden" /> 
//   rooms <br /> 
//   inspiration
// </h1>
//             <p className="text-[#B4BCBB] text-[16px] font-[400] leading-[26px] self-stretch">
//               Our designer already made a lot of beautiful prototipe of rooms that inspire you
//             </p>
//           </div>

//           {/* Arrows Section */}
//           <div className="flex gap-[12px] md:gap-[20px] items-center mt-[10px]">
//             <button className="cursor-pointer">
//                <img src="/Line arrow-left.svg" alt="prev" className="w-[32px] h-[32px]" />
//             </button>
//             <button className="cursor-pointer">
//                <img src="/Line arrow-right (2).svg" alt="next" className="w-[32px] h-[32px]" />
//             </button>
//           </div>

//           {/* IPHONE ONLY PAGINATION */}
//           <div className="flex lg:hidden items-center gap-[12px] mt-[10px] mb-[10px]">
//             <img src="/Active.svg" alt="active" className="w-[27px] h-[27px]" />
//             <img src="/Ellipse 1.svg" alt="dot" className="w-[11px] h-[11px]" />
//             <img src="/Ellipse 1.svg" alt="dot" className="w-[11px] h-[11px]" />
//             <img src="/Ellipse 1.svg" alt="dot" className="w-[11px] h-[11px]" />
//           </div>
//         </div>

//         {/* 2. RIGHT SLIDER AREA */}
//         <div className="w-full lg:flex-1 flex items-start gap-[20px] md:gap-[24px] overflow-x-auto no-scrollbar pb-10">
          
//           {/* IMAGE 1 + DESKTOP PAGINATION WRAPPER */}
//           <div className="flex flex-col items-center gap-[24px] flex-shrink-0">
//             {/* IMAGE 1 */}
//             <div className="relative w-[240px] md:w-[400px] h-[380px] md:h-[580px] rounded-[12px] overflow-visible">
//               <img 
//                 src="/Image.png" 
//                 className="w-full h-full object-cover rounded-[12px]" 
//                 alt="Room 1" 
//               />
              
//               {/* White Glass Box inside Image */}
//               <div className="absolute bottom-[20px] left-[20px] md:bottom-[24px] md:left-[24px] flex items-end">
//                 <div className="flex flex-col w-[200px] md:w-[280px] p-[20px_16px] md:p-[32px_16px] items-start gap-[8px] rounded-[12px] bg-white/72 backdrop-blur-[1.5px]">
//                   <div className="flex flex-col md:flex-row items-start md:items-center gap-1">
//                     <span className="text-[#5E6F6C] font-poppins text-[14px] md:text-[16px] font-[500] leading-[150%]">2032</span>
//                     <img src="/Line.svg" alt="line" className="w-[24px] h-[1px] md:mx-2" />
//                     <span className="text-[#5E6F6C] font-poppins text-[14px] md:text-[16px] font-[500] leading-[150%]">from 250 000$</span>
//                   </div>
//                   <h4 className="text-[#06110F] text-[18px] md:text-[24px] font-[600] leading-tight md:leading-[30px] tracking-[-0.8px] line-clamp-2 self-stretch text-start">
//                     Purchasing real estate in UAE
//                   </h4>
//                 </div>
                
//                 {/* Dark Arrow Box (Desktop Only) */}
//                 <div className="hidden md:flex w-[48px] h-[48px] bg-[#061210] rounded-[12px] items-center justify-center flex-shrink-0 ml-[12px] shadow-lg">
//                   <img src="/Line arrow-right (1).svg" className="w-[24px] h-[24px]" alt="arrow" />
//                 </div>
//               </div>
//             </div>

//             {/* DESKTOP PAGINATION (Directly under Image 1) */}
//             <div className="hidden lg:flex items-center gap-[12px]">
//               <div className="w-[27px] h-[27px]">
//                    <img src="/Active.svg" alt="active" className="w-full h-full object-contain" />
//               </div>
//               <img src="/Ellipse 1.svg" alt="dot" className="w-[11px] h-[11px]" />
//               <img src="/Ellipse 1.svg" alt="dot" className="w-[11px] h-[11px]" />
//               <img src="/Ellipse 1.svg" alt="dot" className="w-[11px] h-[11px]" />
//             </div>
//           </div>

//           {/* IMAGE 2 */}
//           <div className="flex-shrink-0 w-[240px] md:w-[370px] h-[300px] md:h-[440px]">
//             <img 
//               src="/Rectangle 25.png" 
//               className="w-full h-full object-cover rounded-[12px]" 
//               alt="Room 2" 
//             />
//           </div>

//           {/* IMAGE 3 */}
//           <div className="flex-shrink-0 w-[240px] md:w-[370px] h-[300px] md:h-[440px]">
//             <img 
//               src="/room3.png" 
//               className="w-full h-full object-cover rounded-[12px]" 
//               alt="Room 3" 
//             />
//           </div>
//         </div>
//       </div>

//       <style jsx>{`
//         .no-scrollbar::-webkit-scrollbar { display: none; }
//         .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
//       `}</style>
//     </section>
//   );
// };

// export default RoomInspiration;



// "use client";

// import React from 'react';
// import siteData from '../data/siteData.json';

// const RoomInspiration = () => {
//   const { title, description, mainImage, sliderImages, icons } = siteData.roomInspiration;

//   return (
//     <section className="w-full bg-[#FFFF] pt-[40px] md:pt-[60px] lg:pt-[80px] pb-[10px] md:pb-[20px] px-[16px] md:px-[40px] lg:px-[80px] font-lexend overflow-hidden">
//       <div className="max-w-[1800px] mx-auto flex flex-col lg:flex-row items-center lg:items-start gap-[32px] md:gap-[40px] lg:gap-[80px]">
        
//         {/* 1. LEFT CONTENT SECTION */}
//         <div className="w-full lg:w-[400px] flex flex-col items-start gap-[20px] self-stretch justify-center">
//           <div className="flex flex-col gap-[16px] self-stretch">
            
//             <h1 className="text-[#0E2824] text-[32px] md:text-[40px] lg:text-[48px] font-[700] leading-tight tracking-[-0.8px] self-stretch">
//               {title}
//             </h1>

//             <p className="text-[#B4BCBB] text-[16px] font-[400] leading-[26px] self-stretch">
//               {description}
//             </p>
//           </div>

//           {/* Arrows Section */}
//           <div className="flex gap-[12px] md:gap-[20px] items-center mt-[10px]">
//             <button className="cursor-pointer hover:opacity-70 transition-opacity">
//                <img src={icons.leftArrow} alt="prev" className="w-[32px] h-[32px]" />
//             </button>
//             <button className="cursor-pointer hover:opacity-70 transition-opacity">
//                <img src={icons.rightArrowDark} alt="next" className="w-[32px] h-[32px]" />
//             </button>
//           </div>

//           {/* IPHONE & IPAD PORTRAIT PAGINATION */}
//           <div className="flex lg:hidden items-center gap-[12px] mt-[10px] mb-[10px]">
//             <img src={icons.active} alt="active" className="w-[27px] h-[27px]" />
//             <img src={icons.inactive} alt="dot" className="w-[11px] h-[11px]" />
//             <img src={icons.inactive} alt="dot" className="w-[11px] h-[11px]" />
//             <img src={icons.inactive} alt="dot" className="w-[11px] h-[11px]" />
//           </div>
//         </div>

//         {/* 2. RIGHT SLIDER AREA */}
//         <div className="w-full lg:flex-1 flex items-start gap-[20px] md:gap-[24px] overflow-x-auto no-scrollbar pb-10">
          
//           <div className="flex flex-col items-center gap-[24px] flex-shrink-0">
//             {/* MAIN IMAGE */}
//             <div className="relative w-[280px] md:w-[350px] lg:w-[400px] h-[380px] md:h-[500px] lg:h-[580px] rounded-[12px] overflow-visible shadow-sm">
//               <img 
//                 src={mainImage.src} 
//                 className="w-full h-full object-cover rounded-[12px]" 
//                 alt="Room 1" 
//               />
              
//               <div className="absolute bottom-[20px] left-[20px] md:bottom-[24px] md:left-[24px] flex items-end">
//                 <div className="flex flex-col w-[220px] md:w-[260px] lg:w-[280px] p-[20px_16px] md:p-[28px_16px] lg:p-[32px_16px] items-start gap-[8px] rounded-[12px] bg-white/72 backdrop-blur-[1.5px]">
//                   <div className="flex flex-col md:flex-row items-start md:items-center gap-1">
//                     <span className="text-[#5E6F6C] font-poppins text-[13px] md:text-[14px] lg:text-[16px] font-[500]">{mainImage.year}</span>
//                     <img src={icons.line} alt="line" className="w-[24px] h-[1px] md:mx-2" />
//                     <span className="text-[#5E6F6C] font-poppins text-[13px] md:text-[14px] lg:text-[16px] font-[500]">{mainImage.price}</span>
//                   </div>
//                   <h4 className="text-[#06110F] text-[18px] md:text-[20px] lg:text-[24px] font-[600] leading-tight tracking-[-0.8px] line-clamp-2 text-start">
//                     {mainImage.title}
//                   </h4>
//                 </div>
                
//                 <div className="hidden md:flex w-[48px] h-[48px] bg-[#061210] rounded-[12px] items-center justify-center flex-shrink-0 ml-[12px] shadow-lg cursor-pointer hover:bg-black">
//                   <img src={icons.rightArrowLight} className="w-[24px] h-[24px]" alt="arrow" />
//                 </div>
//               </div>
//             </div>

//             <div className="hidden lg:flex items-center gap-[12px]">
//               <div className="w-[27px] h-[27px]">
//                    <img src={icons.active} alt="active" className="w-full h-full object-contain" />
//               </div>
//               <img src={icons.inactive} alt="dot" className="w-[11px] h-[11px]" />
//               <img src={icons.inactive} alt="dot" className="w-[11px] h-[11px]" />
//               <img src={icons.inactive} alt="dot" className="w-[11px] h-[11px]" />
//             </div>
//           </div>

//           {/* OTHER SLIDER IMAGES */}
//           {sliderImages.map((img, index) => (
//             <div key={index} className="flex-shrink-0 w-[240px] md:w-[320px] lg:w-[370px] h-[300px] md:h-[380px] lg:h-[440px]">
//               <img 
//                 src={img.src} 
//                 className="w-full h-full object-cover rounded-[12px]" 
//                 alt={img.alt} 
//               />
//             </div>
//           ))}
//         </div>
//       </div>

//       <style jsx>{`
//         .no-scrollbar::-webkit-scrollbar { display: none; }
//         .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
//       `}</style>
//     </section>
//   );
// };

// export default RoomInspiration;


// "use client";

// import React, { useState } from 'react';
// import siteData from '../data/siteData.json';

// const RoomInspiration = () => {
//   const { title, description, mainImage, sliderImages, icons } = siteData.roomInspiration;

//   const allSlides = [
//     { src: mainImage.src, title: mainImage.title, year: mainImage.year, price: mainImage.price },
//     { src: sliderImages[0].src, title: "Modern Minimalist Bedroom", year: "2024", price: "from 180 000$" },
//     { src: sliderImages[1].src, title: "Luxury Dining Space", year: "2024", price: "from 200 000$" },
//     { src: mainImage.src, title: "Purchasing real estate in UAE", year: "2032", price: "from 250 000$" },
//   ];

//   const [currentIndex, setCurrentIndex] = useState(0);

//   const nextSlide = () => {
//     setCurrentIndex((prev) => (prev === allSlides.length - 1 ? 0 : prev + 1));
//   };

//   const prevSlide = () => {
//     setCurrentIndex((prev) => (prev === 0 ? allSlides.length - 1 : prev - 1));
//   };

//   return (
//     <section className="w-full bg-white py-[60px] md:py-[80px] font-lexend">
//       <div className="flex flex-col lg:flex-row items-center lg:items-center gap-10">
        
//         {/* 1. LEFT CONTENT - Fixed position (Images won't pass this) */}
//         <div className="w-full lg:w-[450px] shrink-0 px-[16px] md:px-[40px] lg:pl-[100px] lg:pr-0 flex flex-col items-start gap-6 z-20 bg-white">
//           <h1 className="text-[#0E2824] text-[36px] md:text-[40px] lg:text-[48px] font-[700] leading-[1.2] tracking-[-0.8px]">
//             {title}
//           </h1>
//           <p className="text-[#616161] text-[16px] font-[400] leading-[26px]">
//             {description}
//           </p>
          
//           {/* Arrows - 32px x 32px */}
//           <div className="flex gap-4 items-center mt-4">
//             <button onClick={prevSlide} className="cursor-pointer hover:opacity-70 transition-opacity">
//                <img src={icons.leftArrow} alt="prev" className="w-[32px] h-[32px]" />
//             </button>
//             <button onClick={nextSlide} className="cursor-pointer hover:opacity-70 transition-opacity">
//                <img src={icons.rightArrowDark} alt="next" className="w-[32px] h-[32px]" />
//             </button>
//           </div>
//         </div>

//         {/* 2. RIGHT SLIDER VIEWPORT */}
//         <div className="flex-1 w-full overflow-hidden">
//           <div className="flex flex-col items-start">
//             <div 
//               className="flex items-end gap-[24px] transition-transform duration-500 ease-in-out"
//               style={{ transform: `translateX(-${currentIndex * (400 + 24)}px)` }}
//             >
//               {allSlides.map((slide, index) => {
//                 const isActive = currentIndex === index;
//                 return (
//                   <div key={index} className="relative shrink-0">
//                     <div className={`relative transition-all duration-500 rounded-[12px] overflow-hidden 
//                       ${isActive 
//                         ? "w-[300px] md:w-[380px] lg:w-[400px] h-[450px] md:h-[500px] lg:h-[580px]" 
//                         : "w-[240px] md:w-[320px] lg:w-[370px] h-[300px] md:h-[380px] lg:h-[440px]"
//                       }`}
//                     >
//                       <img src={slide.src} className="w-full h-full object-cover" alt={slide.title} />

//                       {/* Info Box - Custom Styles Applied */}
//                       {isActive && (
//                         <div className="absolute bottom-[24px] left-[24px] flex items-end">
//                           <div 
//                             style={{
//                               display: 'flex',
//                               maxWidth: '280px',
//                               padding: '32px 16px',
//                               flexDirection: 'column',
//                               alignItems: 'center',
//                               gap: '8px',
//                               flex: '1 0 0',
//                               borderRadius: '12px',
//                               background: 'rgba(255, 255, 255, 0.72)',
//                               backdropFilter: 'blur(1.5px)',
//                             }}
//                           >
//                             <div className="flex items-center gap-2 text-[#5E6F6C] text-[14px] font-medium">
//                               <span>{slide.year}</span>
//                               <div className="w-6 h-[1px] bg-[#5E6F6C]"></div>
//                               <span>{slide.price}</span>
//                             </div>
//                             <h4 className="text-[#06110F] text-[20px] md:text-[24px] font-bold text-center leading-tight">
//                               {slide.title}
//                             </h4>
//                           </div>

//                           {/* Black Arrow Button */}
//                           <div className="w-[48px] h-[48px] bg-[#061210] rounded-[12px] flex items-center justify-center cursor-pointer hover:bg-black transition-colors ml-[-2px] z-10">
//                             <img src={icons.rightArrowLight} className="w-6 h-6" alt="arrow" />
//                           </div>
//                         </div>
//                       )}
//                     </div>
//                   </div>
//                 );
//               })}
//             </div>

//             {/* 3. PAGINATION */}
//             <div className="flex items-center gap-[12px] mt-10 ml-[20px]">
//               {allSlides.map((_, idx) => (
//                 <div 
//                   key={idx}
//                   onClick={() => setCurrentIndex(idx)}
//                   className={`cursor-pointer rounded-full transition-all duration-300
//                     ${currentIndex === idx 
//                       ? "w-[24px] h-[24px] border-[1.5px] border-[#FAC03A] bg-transparent flex items-center justify-center after:content-[''] after:w-[10px] after:h-[10px] after:bg-[#FAC03A] after:rounded-full" 
//                       : "w-[11px] h-[11px] bg-[#D8D8D8] hover:bg-[#FAC03A]"}`}
//                 />
//               ))}
//             </div>
//           </div>
//         </div>

//       </div>
//     </section>
//   );
// };

// export default RoomInspiration;




// "use client";
// import React, { useRef, useState } from 'react';
// import { Swiper, SwiperSlide } from 'swiper/react';
// import { Navigation } from 'swiper/modules';
// import type { Swiper as SwiperType } from 'swiper';

// // Swiper CSS
// import 'swiper/css';
// import 'swiper/css/navigation';

// const RoomInspiration = () => {
//   const swiperRef = useRef<SwiperType | null>(null);
//   const [activeIndex, setActiveIndex] = useState(0);

//   const roomData = [
//     { id: 1, img: '/Image.png', year: '2032', price: '250 000$', title: 'Purchasing real estate in UAE' },
//     { id: 2, img: '/Rectangle 25.png', year: '2024', price: '180 000$', title: 'Modern Living Room Design' },
//     { id: 3, img: '/room3.png', year: '2025', price: '320 000$', title: 'Luxury Bedroom Suite' },
//     { id: 4, img: '/Image.png', year: '2026', price: '400 000$', title: 'Minimalist Kitchen Concept' },
//   ];

//   return (
//     <section className="relative py-20 bg-white overflow-hidden min-h-[700px]">
//       <div className="max-w-[1440px] mx-auto flex flex-col lg:flex-row items-start">
        
//         {/* --- LEFT CONTENT (Fixed & Solid) --- */}
//         {/* bg-white மற்றும் z-30 இருப்பதால் இமேஜ் இதன் அடியில் தான் போகும், மேலே வராது */}
//         <div className="flex flex-col items-start gap-6 lg:w-[450px] w-full px-4 md:px-10 lg:pl-20 shrink-0 z-30 bg-white self-stretch py-10">
//          <h2 className="self-stretch text-[#0E2824] font-['Lexend'] text-[32px] md:text-[48px] font-[700] leading-normal tracking-[-0.8px] font-style-normal">
//   50+ Beautiful rooms inspiration
// </h2>
//          <p className="self-stretch text-[#B4BCBB] font-['Lexend'] text-[16px] font-[400] leading-[26px] font-style-normal">
//   Our designer already made a lot of beautiful prototype of rooms that inspire you
// </p>
          
//        {/* Custom Arrows - Box Shape */}
// <div className="flex gap-4 mt-4">
//   {/* Left Box Arrow */}
//   <button 
//     onClick={() => swiperRef.current?.slidePrev()}
//     className="w-[48px] h-[48px] flex justify-center items-center bg-white rounded-[12px] shadow-md border border-gray-100 hover:bg-[#FAC03A] transition-all"
//   >
//     <img src="/Line arrow-left.svg" alt="prev" className="w-5 h-5" />
//   </button>

//   {/* Right Box Arrow */}
//   <button 
//     onClick={() => swiperRef.current?.slideNext()}
//     className="w-[48px] h-[48px] flex justify-center items-center bg-[#F4F5F7] rounded-[12px] hover:bg-[#FAC03A] transition-all"
//   >
//     <img src="/Line arrow-right.svg" alt="next" className="w-5 h-5" />
//   </button>
// </div>
//         </div>

//         {/* --- RIGHT SLIDER --- */}
//         {/* lg:w-[calc(100%-450px)] கொடுப்பதன் மூலம் மீதி இருக்கும் இடத்தை மட்டும் எடுக்கும் */}
//         <div className="w-full lg:w-[calc(100%-450px)] z-10 lg:-ml-5"> 
//           <Swiper
//             onSwiper={(swiper) => (swiperRef.current = swiper)}
//             onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
//             modules={[Navigation]}
//             spaceBetween={24}
//             slidesPerView={'auto'}
//             loop={true}
//             className="room-swiper !overflow-visible"
//           >
//             {roomData.map((room, index) => (
//               <SwiperSlide key={room.id} style={{ width: 'auto' }}>
//                 <div 
//                   className={`relative rounded-[12px] bg-cover bg-center transition-all duration-500
//                     ${activeIndex === index 
//                       ? 'w-[300px] md:w-[400px] h-[450px] md:h-[582px]' 
//                       : 'w-[280px] md:w-[370px] h-[400px] md:h-[482px] mt-0 lg:mt-[50px]'}`}
//                   style={{ backgroundImage: `url('${room.img}')`, backgroundColor: '#F3F4F6' }}
//                 >
//                   {/* Floating Content Box */}
//                {/* --- WRAPPER WITH GAP --- */}
// {/* gap-2 என்பது சின்ன இடைவெளியைக் கொடுக்கும் (8px) */}
// <div className={`absolute bottom-6 left-6 flex items-end gap-2 transition-opacity duration-500
//     ${activeIndex === index ? 'opacity-100' : 'opacity-0 invisible'}`}>
    
//     {/* --- WHITE BOX (Text Content) --- */}
//     <div className="p-6 md:p-8 bg-white/72 backdrop-blur-[1.5px] rounded-[12px] flex flex-col gap-2 min-w-[220px] md:min-w-[280px]">
//         {/* Year and Price Row */}
//         <div className="flex items-center gap-2">
//             <span className="text-[#5E6F6C] font-['Poppins'] text-[14px] md:text-[16px] font-500">
//                 {room.year}
//             </span>
//             <div className="w-6 h-[1px] bg-[#5E6F6C]"></div>
//             <span className="text-[#5E6F6C] font-['Poppins'] text-[14px] md:text-[16px] font-500">
//                 from {room.price}
//             </span>
//         </div>
        
//         {/* Title */}
//         <h4 className="text-[#06110F] font-['Lexend'] text-[20px] md:text-[24px] font-600 leading-tight">
//             {room.title}
//         </h4>
//     </div>

//     {/* --- BLACK ARROW BOX --- */}
//     {/* self-end இருப்பதால் ஒயிட் பாக்ஸோட பாட்டம் லைன்ல கரெக்டா உட்காரும் */}
//     <div className="w-10 h-10 md:w-12 md:h-12 bg-[#061210] flex justify-center items-center rounded-[12px] shrink-0 cursor-pointer self-end shadow-lg">
//         <img src="/icons/arrow-right-white.svg" className="w-5 h-5 md:w-6 md:h-6" alt="go" />
//     </div>
// </div>
//                 </div>
//               </SwiperSlide>
//             ))}
//           </Swiper>
//         </div>
//       </div>

//       {/* --- PAGINATION DOTS --- */}
//       <div className="flex justify-center lg:justify-start lg:ml-[490px] items-center gap-5 mt-10">
//         {roomData.map((_, index) => (
//           <button
//             key={index}
//             onClick={() => swiperRef.current?.slideToLoop(index)}
//             className={`transition-all duration-300 rounded-full flex justify-center items-center
//               ${activeIndex === index ? 'w-[27px] h-[27px] border border-[#FAC03A]' : 'w-[11px] h-[11px] bg-[#E6E7E7]'}`}
//           >
//             {activeIndex === index && <div className="w-[11px] h-[11px] bg-[#FAC03A] rounded-full"></div>}
//           </button>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default RoomInspiration;


// "use client";
// import React, { useRef, useState } from 'react';
// import { Swiper, SwiperSlide } from 'swiper/react';
// import { Navigation } from 'swiper/modules';
// import type { Swiper as SwiperType } from 'swiper';

// // Swiper CSS
// import 'swiper/css';
// import 'swiper/css/navigation';

// const RoomInspiration = () => {
//   const swiperRef = useRef<SwiperType | null>(null);
//   const [activeIndex, setActiveIndex] = useState(0);

//   const roomData = [
//     { id: 1, img: '/Image.png', year: '2032', price: '250 000$', title: 'Purchasing real estate in UAE' },
//     { id: 2, img: '/Rectangle 25.png', year: '2024', price: '180 000$', title: 'Modern Living Room Design' },
//     { id: 3, img: '/room3.png', year: '2025', price: '320 000$', title: 'Luxury Bedroom Suite' },
//     { id: 4, img: '/Image.png', year: '2026', price: '400 000$', title: 'Minimalist Kitchen Concept' },
//   ];

//   return (
//     <section className="relative py-20 bg-white overflow-hidden min-h-[700px]">
//       <div className="max-w-[1440px] mx-auto flex flex-col lg:flex-row items-start">
        
//         {/* --- LEFT CONTENT --- */}
//         <div className="flex flex-col items-start gap-6 lg:w-[450px] w-full px-4 md:px-10 lg:pl-20 shrink-0 z-30 bg-white self-stretch py-10">
//           <h2 className="self-stretch text-[#0E2824] font-['Lexend'] text-[32px] md:text-[48px] font-[700] leading-normal tracking-[-0.8px] font-style-normal">
//             50+ Beautiful rooms inspiration
//           </h2>
//           <p className="self-stretch text-[#B4BCBB] font-['Lexend'] text-[16px] font-[400] leading-[26px] font-style-normal">
//             Our designer already made a lot of beautiful prototype of rooms that inspire you
//           </p>
          
//           {/* Custom Arrows - Box Shape */}
//           <div className="flex gap-4 mt-4">
//             <button 
//               onClick={() => swiperRef.current?.slidePrev()}
//               className="w-[48px] h-[48px] flex justify-center items-center bg-white rounded-[12px] shadow-md border border-gray-100 hover:bg-[#FAC03A] transition-all"
//             >
//               <img src="/Line arrow-left.svg" alt="prev" className="w-5 h-5" />
//             </button>
//             <button 
//               onClick={() => swiperRef.current?.slideNext()}
//               className="w-[48px] h-[48px] flex justify-center items-center bg-[#F4F5F7] rounded-[12px] hover:bg-[#FAC03A] transition-all"
//             >
//               <img src="/Line arrow-right.svg" alt="next" className="w-5 h-5" />
//             </button>
//           </div>
//         </div>

//         {/* --- RIGHT SLIDER & PAGINATION CONTAINER --- */}
//         {/* flex-col gap-10 கொடுத்திருப்பதால் ஸ்லைடருக்கு கீழே டாட்ஸ் வரும் */}
//         <div className="w-full lg:w-[calc(100%-450px)] z-10 lg:-ml-5 flex flex-col gap-10"> 
          
//           {/* --- SWIPER --- */}
//           <Swiper
//             onSwiper={(swiper) => (swiperRef.current = swiper)}
//             onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
//             modules={[Navigation]}
//             spaceBetween={24}
//             slidesPerView={'auto'}
//             loop={true}
//             className="room-swiper !overflow-visible w-full"
//           >
//             {roomData.map((room, index) => (
//               <SwiperSlide key={room.id} style={{ width: 'auto' }}>
//                 <div 
//                   className={`relative rounded-[12px] bg-cover bg-center transition-all duration-500
//                     ${activeIndex === index 
//                       ? 'w-[300px] md:w-[400px] h-[450px] md:h-[582px]' 
//                       : 'w-[280px] md:w-[370px] h-[400px] md:h-[482px] mt-0 lg:mt-[50px]'}`}
//                   style={{ backgroundImage: `url('${room.img}')`, backgroundColor: '#F3F4F6' }}
//                 >
//                   {/* Floating Content Box */}
//                   <div className={`absolute bottom-6 left-6 flex items-end gap-2 transition-opacity duration-500
//                     ${activeIndex === index ? 'opacity-100' : 'opacity-0 invisible'}`}>
                    
//                     <div className="p-6 md:p-8 bg-white/72 backdrop-blur-[1.5px] rounded-[12px] flex flex-col gap-2 min-w-[220px] md:min-w-[280px]">
//                         <div className="flex items-center gap-2">
//                             <span className="text-[#5E6F6C] font-['Poppins'] text-[14px] md:text-[16px] font-500">{room.year}</span>
//                             <div className="w-6 h-[1px] bg-[#5E6F6C]"></div>
//                             <span className="text-[#5E6F6C] font-['Poppins'] text-[14px] md:text-[16px] font-500">from {room.price}</span>
//                         </div>
//                         <h4 className="text-[#06110F] font-['Lexend'] text-[20px] md:text-[24px] font-600 leading-tight">{room.title}</h4>
//                     </div>

//                     <div className="w-10 h-10 md:w-12 md:h-12 bg-[#061210] flex justify-center items-center rounded-[12px] shrink-0 cursor-pointer self-end shadow-lg">
// <img src="/Line arrow-right (1).svg" className="w-5 h-5 md:w-6 md:h-6" alt="go" />                    </div>
//                   </div>
//                 </div>
//               </SwiperSlide>
//             ))}
//           </Swiper>
// {/* --- PAGINATION DOTS --- */}
// {/* lg:ml-12 சேர்த்திருக்கேன், இன்னும் தள்ளணும்னா ml-20 அல்லது ml-24 என மாத்திக்கோங்க */}
// <div className="flex justify-center lg:justify-start items-center gap-5 lg:ml-12">
//   {roomData.map((_, index) => (
//     <button
//       key={index}
//       onClick={() => swiperRef.current?.slideToLoop(index)}
//       className={`transition-all duration-300 rounded-full flex justify-center items-center
//         ${activeIndex === index ? 'w-[27px] h-[27px] border border-[#FAC03A]' : 'w-[11px] h-[11px] bg-[#E6E7E7]'}`}
//     >
//       {activeIndex === index && <div className="w-[11px] h-[11px] bg-[#FAC03A] rounded-full"></div>}
//     </button>
//   ))}
// </div>

//         </div>
//       </div>
//     </section>
//   );
// };

// export default RoomInspiration;




"use client";
import React, { useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import type { Swiper as SwiperType } from 'swiper';

// Swiper CSS
import 'swiper/css';
import 'swiper/css/navigation';

const RoomInspiration = () => {
  const swiperRef = useRef<SwiperType | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const roomData = [
    { id: 1, img: '/Image.png', year: '2032', price: '250 000$', title: 'Purchasing real estate in UAE' },
    { id: 2, img: '/Rectangle 25.png', year: '2024', price: '180 000$', title: 'Modern Living Room Design' },
    { id: 3, img: '/room3.png', year: '2025', price: '320 000$', title: 'Luxury Bedroom Suite' },
    { id: 4, img: '/Image.png', year: '2026', price: '400 000$', title: 'Minimalist Kitchen Concept' },
  ];

  return (
<section className="relative pt-6 pb-20 md:py-20 bg-white overflow-hidden min-h-[700px]">
      <div className="max-w-[1440px] mx-auto flex flex-col lg:flex-row items-start">
        
        {/* --- LEFT CONTENT --- */}
        <div className="flex flex-col items-start gap-6 lg:w-[450px] w-full px-4 md:px-10 lg:pl-20 shrink-0 z-30 bg-white self-stretch py-10">
          <h2 className="self-stretch text-[#0E2824] font-['Lexend'] text-[32px] md:text-[48px] font-[700] leading-tight tracking-[-0.8px] max-w-[200px] md:max-w-none">
            50+ Beautiful rooms inspiration
          </h2>
          <p className="self-stretch text-[#B4BCBB] font-['Lexend'] text-[16px] font-[400] leading-[26px]">
            Our designer already made a lot of beautiful prototype of rooms that inspire you
          </p>
          
          {/* Custom Arrows */}
          <div className="flex gap-4 mt-4">
            <button 
              onClick={() => swiperRef.current?.slidePrev()}
              className="w-[48px] h-[48px] flex justify-center items-center bg-white rounded-[12px] shadow-md border border-gray-100 hover:bg-[#FAC03A] transition-all"
            >
              <img src="/Line arrow-left.svg" alt="prev" className="w-5 h-5" />
            </button>
            <button 
              onClick={() => swiperRef.current?.slideNext()}
              className="w-[48px] h-[48px] flex justify-center items-center bg-[#F4F5F7] rounded-[12px] hover:bg-[#FAC03A] transition-all"
            >
              <img src="/Line arrow-right.svg" alt="next" className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* --- RIGHT SLIDER & PAGINATION CONTAINER --- */}
        <div className="w-full lg:w-[calc(100%-450px)] z-10 lg:-ml-5 flex flex-col gap-6 lg:gap-10"> 
          
          <div className="flex justify-start items-center gap-5 px-4 md:px-10 lg:px-0 order-1 lg:order-2 lg:ml-12">
            {roomData.map((_, index) => (
              <button
                key={index}
                onClick={() => swiperRef.current?.slideToLoop(index)}
                className={`transition-all duration-300 rounded-full flex justify-center items-center
                  ${activeIndex === index ? 'w-[27px] h-[27px] border border-[#FAC03A]' : 'w-[11px] h-[11px] bg-[#E6E7E7]'}`}
              >
                {activeIndex === index && <div className="w-[11px] h-[11px] bg-[#FAC03A] rounded-full"></div>}
              </button>
            ))}
          </div>

          <div className="order-2 lg:order-1 pl-4 md:pl-10 lg:pl-0">
            <Swiper
              onSwiper={(swiper) => (swiperRef.current = swiper)}
              onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
              modules={[Navigation]}
              spaceBetween={24}
              slidesPerView={'auto'}
              loop={true}
              className="room-swiper !overflow-visible w-full"
            >
              {roomData.map((room, index) => (
                <SwiperSlide key={room.id} style={{ width: 'auto' }}>
                  <div 
                    className={`relative rounded-[12px] bg-cover bg-center transition-all duration-500
                      ${activeIndex === index 
                        ? 'w-[260px] md:w-[400px] h-[400px] md:h-[582px]' 
                        : 'w-[240px] md:w-[370px] h-[350px] md:h-[482px] mt-0 lg:mt-[50px]'}`}
                    style={{ backgroundImage: `url('${room.img}')`, backgroundColor: '#F3F4F6' }}
                  >
                    {/* Floating Content Box */}
                    <div className={`absolute bottom-4 left-4 md:bottom-6 md:left-6 flex items-end gap-2 transition-opacity duration-500
                      ${activeIndex === index ? 'opacity-100' : 'opacity-0 invisible'}`}>
                      
                      <div className="p-4 md:p-8 bg-white/72 backdrop-blur-[1.5px] rounded-[12px] flex flex-col gap-1 md:gap-2 min-w-[180px] md:min-w-[280px]">
                          <div className="flex items-center gap-2">
                              <span className="text-[#5E6F6C] font-['Poppins'] text-[12px] md:text-[16px] font-500">{room.year}</span>
                              <div className="w-4 md:w-6 h-[1px] bg-[#5E6F6C]"></div>
                              <span className="text-[#5E6F6C] font-['Poppins'] text-[12px] md:text-[16px] font-500">from {room.price}</span>
                          </div>
                          <h4 className="text-[#06110F] font-['Lexend'] text-[16px] md:text-[24px] font-600 leading-tight">
                            {room.title.length > 25 ? room.title.substring(0, 25) + "..." : room.title}
                          </h4>
                      </div>

                      <div className="w-8 h-8 md:w-12 md:h-12 bg-[#061210] flex justify-center items-center rounded-[8px] md:rounded-[12px] shrink-0 cursor-pointer self-end shadow-lg">
                        <img src="/Line arrow-right (1).svg" className="w-4 h-4 md:w-6 md:h-6" alt="go" />
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

        </div>
      </div>
    </section>
  );
};

export default RoomInspiration;