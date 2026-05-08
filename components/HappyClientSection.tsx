// "use client";

// import React from 'react';

// const HappyClientSection = () => {
//   return (
//     <section className="w-full flex flex-col items-center gap-[32px] md:gap-[60px] self-stretch py-[60px] px-[16px] md:px-[80px] font-lexend bg-white overflow-hidden">
      
//       {/* 1. HEADER SECTION (What our happy client say) */}
//       <div className="flex flex-col items-center gap-4 text-center max-w-[764px] w-full mx-auto">
//         <h3 className="text-[#0E2824] text-[30px] font-[700] tracking-[-0.8px] leading-normal">
//           What our happy <span className="text-[#FAC03A]">client say</span>
//         </h3>
//         <p className="text-[#0E2824] text-[16px] font-[400] leading-[26px] opacity-80">
//           Several selected clients, who already believe in our service.
//         </p>
//       </div>

//       {/* 2. MAIN GRADIENT CARD (We will solve these problems...) */}
//       <div 
//         className="relative w-full max-w-[1240px] min-h-[300px] md:h-[350px] rounded-[8px] overflow-hidden flex flex-col md:flex-row items-center justify-between p-[40px] md:p-[64px_100px] lg:p-[64px_200px] self-stretch"
//         style={{
//           background: `radial-gradient(63.03% 100% at 0% 0%, #FBCD61 0%, #0D0D0D 100%)`,
//         }}
//       >
        
//         {/* --- LEFT SIDE CONTENT --- */}
//         <div className="relative z-20 flex flex-col items-start gap-[24px] w-full md:w-[60%]">
//           <div className="flex flex-col gap-2">
//             <h3 className="text-white text-[26px] md:text-[30px] font-[700] tracking-[-0.8px] leading-tight max-w-[355px]">
//               We will solve these problems for you. 😍
//             </h3>
//             <p className="text-white text-[14px] md:text-[16px] font-[400] leading-[26px] opacity-90">
//               Join with more 1200+ happy customers
//             </p>
//           </div>

//           {/* User Avatars (37px with white border) */}
//           <div className="flex items-center gap-[12px]">
//             <div className="flex -space-x-3">
//               {[1, 2, 3, 4, 5].map((i) => (
//                 <div key={i} className="w-[37px] h-[37px] rounded-full border-2 border-white overflow-hidden bg-gray-400">
//                   <img src={`/user-${i}.png`} alt="client" className="w-full h-full object-cover" />
//                 </div>
//               ))}
//             </div>
//             <span className="text-white text-[16px] font-[400]">and others</span>
//           </div>
//         </div>

//         {/* --- RIGHT SIDE: REGISTRATION BUTTON --- */}
//         <div className="relative z-20 mt-[40px] md:mt-0">
//           <button 
//             className="px-[32px] py-[12px] md:px-[40px] md:py-[14px] rounded-[32px] border border-white text-white text-[16px] font-[400] transition-all hover:bg-white/10"
//             style={{
//               background: `linear-gradient(99deg, rgba(170, 187, 198, 0.40) -25.81%, rgba(170, 187, 198, 0.20) 130.94%)`,
//               backdropFilter: 'blur(5px)'
//             }}
//           >
//             Registration
//           </button>
//         </div>

//         {/* --- BACKGROUND ELLIPSES (Decorative Concentric Circles) --- */}
//         <div className="absolute right-[-15%] md:right-[-10%] top-1/2 -translate-y-1/2 flex items-center justify-center opacity-30 pointer-events-none">
//             {/* 7th Ellipse (Smallest) - 156x146px */}
//             <div className="absolute w-[156.64px] h-[146.41px] rounded-full border-[4px] border-white"></div>
//             {/* 6th Ellipse - 277x259px */}
//             <div className="absolute w-[277.13px] h-[259.03px] rounded-full border-[4px] border-white"></div>
//             {/* 5th Ellipse - 368x344px */}
//             <div className="absolute w-[368.71px] h-[344.62px] rounded-full border-[4px] border-white"></div>
//             {/* 4th Ellipse - 491x459px */}
//             <div className="absolute w-[491.61px] h-[459.50px] rounded-full border-[4px] border-white"></div>
//             {/* 3rd Ellipse - 610x570px */}
//             <div className="absolute w-[610.27px] h-[570.41px] rounded-full border-[4px] border-white"></div>
//             {/* 2nd Ellipse - 735x687px */}
//             <div className="absolute w-[735.29px] h-[687.26px] rounded-full border-[4px] border-white"></div>
//             {/* 1st Ellipse (Largest) - 873x816px */}
//             <div className="absolute w-[873.03px] h-[816px] rounded-full border-[4px] border-white"></div>
//         </div>

//       </div>
//     </section>
//   );
// };

// export default HappyClientSection;


// "use client";

// import React from 'react';

// const HappyClientSection = () => {
//   return (
//     <section className="w-full flex flex-col items-center gap-[32px] pt-[20px] px-[20px] font-['Lexend'] bg-white overflow-hidden">
      
//       {/* 1. HEADER SECTION */}
//       <div className="flex flex-col items-center text-center w-full max-w-[764px] mx-auto">
//         <h3 className="text-[#0E2824] text-[30px] font-[700] tracking-[-0.8px] leading-normal">
//           What our happy <span className="text-[#FAC03A]">client say</span>
//         </h3>
//         <p className="text-[#0E2824] text-[16px] font-[400] leading-[26px] mt-[8px] opacity-90">
//           Several selected clients, who already believe in our service.
//         </p>
//       </div>

//       {/* 2. BIG BOX - Layout padding: 64px 200px */}
//       <div 
//         className="relative w-full max-w-[1500px] flex flex-col md:flex-row items-center justify-between p-[40px] md:py-[64px] md:px-[100px] lg:px-[200px] rounded-[8px] overflow-hidden min-h-[380px]"
//         style={{
//           background: `radial-gradient(63.03% 100% at 0% 0%, #FBCD61 0%, #0D0D0D 100%)`,
//         }}
//       >
        
//         {/* LEFT SIDE CONTENT */}
//         <div className="relative z-20 flex flex-col items-start gap-[24px]">
//           <div className="flex flex-col gap-2">
//             <h3 className="text-white text-[30px] font-[700] tracking-[-0.8px] leading-normal max-w-[355px]">
//               We will solve these problems for you. 😍
//             </h3>
//             <p className="text-white text-[16px] font-[400] leading-[26px]">
//               Join with more 1200+ happy customers
//             </p>
//           </div>

//           {/* User Icons */}
//           <div className="flex items-center gap-[12px]">
//             <div className="flex -space-x-[12px]">
//               {[1, 2, 3, 4, 5].map((i) => (
//                 <div 
//                   key={i} 
//                   className="w-[37px] h-[37px] rounded-full border-[2px] border-white overflow-hidden bg-gray-500"
//                 >
//                   <img src={`/human-${i}.png`} alt="client" className="w-full h-full object-cover" />
//                 </div>
//               ))}
//             </div>
//             <span className="text-white text-[16px] font-[400] leading-[26px]">
//               and others
//             </span>
//           </div>
//         </div>

//         {/* REGISTRATION BUTTON */}
//         <div className="relative z-30 mt-[40px] md:mt-0">
//           <button 
//             className="px-[32px] py-[12px] rounded-[32px] border border-white text-white text-[16px] font-[400] leading-[26px] transition-all hover:bg-white/10"
//             style={{
//               background: `linear-gradient(99deg, rgba(170, 187, 198, 0.40) -25.81%, rgba(170, 187, 198, 0.20) 130.94%)`,
//               backdropFilter: 'blur(10px)'
//             }}
//           >
//             Registration
//           </button>
//         </div>

//         {/* --- 7 ELLIPSES (ADJUSTED TO SHOW ALL) --- */}
//         {/* Center-ai konjam box-kku ulla thalli vachirukkaen so 7 arcs-um theriyum */}
//         <div className="absolute right-[-3px] bottom-[-2px] z-10 pointer-events-none opacity-30">
//           <div className="relative flex items-center justify-center">
            
//             {/* 1st Largest - 873px */}
//             <div className="absolute w-[873.03px] h-[816px] rounded-full border-[4px] border-white shrink-0"></div>
            
//             {/* 2nd - 735px */}
//             <div className="absolute w-[735.29px] h-[687.26px] rounded-full border-[4px] border-white shrink-0"></div>
            
//             {/* 3rd - 610px */}
//             <div className="absolute w-[610.27px] h-[570.41px] rounded-full border-[4px] border-white shrink-0"></div>
            
//             {/* 4th - 491px */}
//             <div className="absolute w-[491.61px] h-[459.50px] rounded-full border-[4px] border-white shrink-0"></div>
            
//             {/* 5th - 368px */}
//             <div className="absolute w-[368.71px] h-[344.62px] rounded-full border-[4px] border-white shrink-0"></div>
            
//             {/* 6th - 277px */}
//             <div className="absolute w-[277.13px] h-[259.03px] rounded-full border-[4px] border-white shrink-0"></div>
            
//             {/* 7th (Smallest) - 156px */}
//             <div className="absolute w-[156.64px] h-[146.41px] rounded-full border-[4px] border-white shrink-0"></div>

//           </div>
//         </div>

//       </div>
//     </section>
//   );
// };

// export default HappyClientSection;



// "use client";

// import React from 'react';

// const HappyClientSection = () => {
//   return (
//     <section className="w-full flex flex-col items-center gap-[32px] pt-[20px] px-[20px] font-['Lexend'] bg-white overflow-hidden">
      
//       {/* 1. HEADER SECTION */}
//       <div className="flex flex-col items-center text-center w-full max-w-[764px] mx-auto">
//         <h3 className="text-[#0E2824] text-[30px] font-[700] tracking-[-0.8px] leading-normal font-['Lexend']">
//           What our happy <span className="text-[#FAC03A]">client say</span>
//         </h3>
//         <p className="text-[#0E2824] text-[16px] font-[400] leading-[26px] mt-[8px] opacity-90 font-['Lexend']">
//           Several selected clients, who already believe in our service.
//         </p>
//       </div>

//       {/* 2. BIG BOX (Width 1500px) */}
//       <div 
//         className="relative w-full max-w-[1500px] flex flex-col md:flex-row items-center justify-between p-[40px] md:py-[64px] md:px-[100px] lg:px-[200px] rounded-[8px] overflow-hidden min-h-[380px]"
//         style={{
//           background: `radial-gradient(63.03% 100% at 0% 0%, #FBCD61 0%, #0D0D0D 100%)`,
//         }}
//       >
        
//         {/* --- LEFT SIDE CONTENT --- */}
//         <div className="relative z-20 flex flex-col items-start gap-[24px]">
//           <div className="flex flex-col gap-2">
//             <h3 className="text-white text-[30px] font-[700] tracking-[-0.8px] leading-normal max-w-[355px] font-['Lexend']">
//               We will solve these problems for you. 😍
//             </h3>
//             <p className="text-white text-[16px] font-[400] leading-[26px] font-['Lexend']">
//               Join with more 1200+ happy customers
//             </p>
//           </div>

//           {/* --- IMAGES CODE START (Ovvoru image-um inge irukku) --- */}
//           <div className="flex items-center gap-[12px]">
//             <div className="flex -space-x-[12px]">
//               {/* Image 1 */}
//               <div className="w-[37px] h-[37px] rounded-full border-[2px] border-white overflow-hidden bg-gray-500">
//                 <img src="/Item.svg" alt="client" className="w-full h-full object-cover" />
//               </div>
//               {/* Image 2 */}
//               <div className="w-[37px] h-[37px] rounded-full border-[2px] border-white overflow-hidden bg-gray-500">
//                 <img src="/Item (1).svg" alt="client" className="w-full h-full object-cover" />
//               </div>
//               {/* Image 3 */}
//               <div className="w-[37px] h-[37px] rounded-full border-[2px] border-white overflow-hidden bg-gray-500">
//                 <img src="/Item (3).svg" alt="client" className="w-full h-full object-cover" />
//               </div>
//               {/* Image 4 */}
//               <div className="w-[37px] h-[37px] rounded-full border-[2px] border-white overflow-hidden bg-gray-500">
//                 <img src="/Item (2).svg" alt="client" className="w-full h-full object-cover" />
//               </div>
//               {/* Image 5 */}
//               <div className="w-[37px] h-[37px] rounded-full border-[2px] border-white overflow-hidden bg-gray-500">
//                 <img src="/Item (4).svg" alt="client" className="w-full h-full object-cover" />
//               </div>
//             </div>
//             <span className="text-white text-[16px] font-[400] leading-[26px] font-['Lexend']">
//               and others
//             </span>
//           </div>
//           {/* --- IMAGES CODE END --- */}

//         </div>

//         {/* REGISTRATION BUTTON */}
//         <div className="relative z-30 mt-[40px] md:mt-0">
//           <button 
//             className="px-[32px] py-[12px] rounded-[32px] border border-white text-white text-[16px] font-[400] leading-[26px] font-['Lexend'] transition-all hover:bg-white/10"
//             style={{
//               background: `linear-gradient(99deg, rgba(170, 187, 198, 0.40) -25.81%, rgba(170, 187, 198, 0.20) 130.94%)`,
//               backdropFilter: 'blur(10px)'
//             }}
//           >
//             Registration
//           </button>
//         </div>

//         {/* --- 7 ELLIPSES (BACK BACKGROUND) --- */}
//         <div className="absolute right-[-3px] bottom-[-2px] z-10 pointer-events-none opacity-30">
//           <div className="relative flex items-center justify-center">
//             <div className="absolute w-[873.03px] h-[816px] rounded-full border-[4px] border-white shrink-0"></div>
//             <div className="absolute w-[735.29px] h-[687.26px] rounded-full border-[4px] border-white shrink-0"></div>
//             <div className="absolute w-[610.27px] h-[570.41px] rounded-full border-[4px] border-white shrink-0"></div>
//             <div className="absolute w-[491.61px] h-[459.50px] rounded-full border-[4px] border-white shrink-0"></div>
//             <div className="absolute w-[368.71px] h-[344.62px] rounded-full border-[4px] border-white shrink-0"></div>
//             <div className="absolute w-[277.13px] h-[259.03px] rounded-full border-[4px] border-white shrink-0"></div>
//             <div className="absolute w-[156.64px] h-[146.41px] rounded-full border-[4px] border-white shrink-0"></div>
//           </div>
//         </div>

//       </div>
//     </section>
//   );
// };

// export default HappyClientSection;




// "use client";

// import React from 'react';

// const HappyClientSection = () => {
//   return (
//     <section className="w-full flex flex-col items-center gap-[32px] pt-[20px] px-[16px] md:px-[20px] font-['Lexend'] bg-white overflow-hidden">
      
//       {/* 1. HEADER SECTION */}
//       <div className="flex flex-col items-center text-center w-full max-w-[764px] mx-auto">
//         <h3 className="text-[#0E2824] text-[30px] font-[700] tracking-[-0.8px] leading-normal font-['Lexend']">
//           What our happy <span className="text-[#FAC03A]">client say</span>
//         </h3>
//         <p className="text-[#0E2824] text-[16px] font-[400] leading-[26px] mt-[8px] opacity-90 font-['Lexend']">
//           Several selected clients, who already believe in our service.
//         </p>
//       </div>

//       {/* 2. BIG BOX - iPhone Responsive: p-[64px_16px], items-start, gap-[32px] */}
//       <div 
//         className="relative w-full max-w-[1500px] flex flex-col md:flex-row items-start md:items-center justify-between 
//                    p-[64px_16px] md:py-[64px] md:px-[100px] lg:px-[200px] gap-[32px] md:gap-0 rounded-[8px] overflow-hidden min-h-[300px]"
//         style={{
//           background: `radial-gradient(63.03% 100% at 0% 0%, #FBCD61 0%, #0D0D0D 100%)`,
//         }}
//       >
        
//         {/* --- LEFT SIDE CONTENT --- */}
//         <div className="relative z-20 flex flex-col items-start gap-[24px] self-stretch">
//           <div className="flex flex-col gap-2 self-stretch">
//             <h3 className="text-white text-[30px] font-[700] tracking-[-0.8px] leading-normal md:max-w-[355px] font-['Lexend']">
//               We will solve these problems for you. 😍
//             </h3>
//             <p className="text-white text-[16px] font-[400] leading-[26px] font-['Lexend'] self-stretch">
//               Join with more 1200+ happy customers
//             </p>
//           </div>

//           {/* User Icons */}
//           <div className="flex items-center gap-[12px]">
//             <div className="flex -space-x-[12px]">
//               <div className="w-[37px] h-[37px] rounded-full border-[2px] border-white overflow-hidden bg-gray-500">
//                 <img src="/Item.svg" alt="client" className="w-full h-full object-cover" />
//               </div>
//               <div className="w-[37px] h-[37px] rounded-full border-[2px] border-white overflow-hidden bg-gray-500">
//                 <img src="/Item (1).svg" alt="client" className="w-full h-full object-cover" />
//               </div>
//               <div className="w-[37px] h-[37px] rounded-full border-[2px] border-white overflow-hidden bg-gray-500">
//                 <img src="/Item (3).svg" alt="client" className="w-full h-full object-cover" />
//               </div>
//               <div className="w-[37px] h-[37px] rounded-full border-[2px] border-white overflow-hidden bg-gray-500">
//                 <img src="/Item (2).svg" alt="client" className="w-full h-full object-cover" />
//               </div>
//               <div className="w-[37px] h-[37px] rounded-full border-[2px] border-white overflow-hidden bg-gray-500">
//                 <img src="/Item (4).svg" alt="client" className="w-full h-full object-cover" />
//               </div>
//             </div>
//             <span className="text-white text-[16px] font-[400] leading-[26px] font-['Lexend']">
//               and others
//             </span>
//           </div>
//         </div>

//         {/* REGISTRATION BUTTON - iPhone spec: Height 58px, Padding 0 48px */}
//         <div className="relative z-30 w-full md:w-auto">
//           <button 
//             className="w-full md:w-auto flex h-[58px] px-[48px] justify-center items-center gap-[12px] rounded-[32px] border border-white text-white text-[16px] font-[400] font-['Lexend'] transition-all hover:bg-white/10"
//             style={{
//               background: `linear-gradient(99deg, rgba(170, 187, 198, 0.40) -25.81%, rgba(170, 187, 198, 0.20) 130.94%)`,
//               backdropFilter: 'blur(10px)'
//             }}
//           >
//             Registration
//           </button>
//         </div>

//         {/* --- 7 ELLIPSES (BACK BACKGROUND) --- */}
//         <div className="absolute right-[-100px] md:right-[-3px] bottom-[-50px] md:bottom-[-2px] z-10 pointer-events-none opacity-30">
//           <div className="relative flex items-center justify-center">
//             <div className="absolute w-[873.03px] h-[816px] rounded-full border-[4px] border-white shrink-0"></div>
//             <div className="absolute w-[735.29px] h-[687.26px] rounded-full border-[4px] border-white shrink-0"></div>
//             <div className="absolute w-[610.27px] h-[570.41px] rounded-full border-[4px] border-white shrink-0"></div>
//             <div className="absolute w-[491.61px] h-[459.50px] rounded-full border-[4px] border-white shrink-0"></div>
//             <div className="absolute w-[368.71px] h-[344.62px] rounded-full border-[4px] border-white shrink-0"></div>
//             <div className="absolute w-[277.13px] h-[259.03px] rounded-full border-[4px] border-white shrink-0"></div>
//             <div className="absolute w-[156.64px] h-[146.41px] rounded-full border-[4px] border-white shrink-0"></div>
//           </div>
//         </div>

//       </div>
//     </section>
//   );
// };

// export default HappyClientSection;



// "use client";

// import React from 'react';

// const HappyClientSection = () => {
//   return (
//     <section className="w-full flex flex-col items-center gap-[32px] pt-[20px] px-[16px] md:px-[20px] font-['Lexend'] bg-white overflow-hidden">
      
//       {/* 1. HEADER SECTION */}
//       <div className="flex flex-col items-center text-center w-full max-w-[764px] mx-auto">
//         <h3 className="text-[#0E2824] text-[30px] font-[700] tracking-[-0.8px] leading-[30px] font-['Lexend']">
//           What our happy <br /> <span className="text-[#FAC03A]">client say</span>
//         </h3>
//         <p className="text-[#0E2824] text-[16px] font-[400] leading-[26px] mt-[8px] opacity-90 font-['Lexend']">
//           Several selected clients, who already believe in our service.
//         </p>
//       </div>

//       {/* 2. BIG BOX - iPhone Responsive p-[64px_16px] */}
//       <div 
//         className="relative w-full max-w-[1500px] flex flex-col md:flex-row items-start md:items-center justify-between 
//                    p-[64px_16px] md:py-[64px] md:px-[100px] lg:px-[200px] gap-[32px] md:gap-0 rounded-[8px] overflow-hidden min-h-[320px]"
//         style={{
//           background: `radial-gradient(63.03% 100% at 0% 0%, #FBCD61 0%, #0D0D0D 100%)`,
//         }}
//       >
        
//         {/* --- LEFT SIDE CONTENT --- */}
//         <div className="relative z-20 flex flex-col items-start gap-[24px] self-stretch">
//           <div className="flex flex-col gap-2 self-stretch">
//             {/* Heading - iPhone-la 3 line-ah vara max-w-[240px] set panniyirukkaen */}
//             <h3 className="text-white text-[30px] font-[700] tracking-[-0.8px] leading-normal max-w-[240px] md:max-w-[355px] font-['Lexend']">
//               We will solve these problems for you. 😍
//             </h3>
//             {/* Subtext - iPhone-la 2 line-ah vara max-w-[200px] set panniyirukkaen */}
//             <p className="text-white text-[16px] font-[400] leading-[26px] font-['Lexend'] max-w-[200px] md:max-w-none">
//               Join with more 1200+ happy customers
//             </p>
//           </div>

//           {/* User Icons */}
//           <div className="flex items-center gap-[12px]">
//             <div className="flex -space-x-[12px]">
//               <div className="w-[37px] h-[37px] rounded-full border-[2px] border-white overflow-hidden bg-gray-500">
//                 <img src="/Item.svg" alt="client" className="w-full h-full object-cover" />
//               </div>
//               <div className="w-[37px] h-[37px] rounded-full border-[2px] border-white overflow-hidden bg-gray-500">
//                 <img src="/Item (1).svg" alt="client" className="w-full h-full object-cover" />
//               </div>
//               <div className="w-[37px] h-[37px] rounded-full border-[2px] border-white overflow-hidden bg-gray-500">
//                 <img src="/Item (3).svg" alt="client" className="w-full h-full object-cover" />
//               </div>
//               <div className="w-[37px] h-[37px] rounded-full border-[2px] border-white overflow-hidden bg-gray-500">
//                 <img src="/Item (2).svg" alt="client" className="w-full h-full object-cover" />
//               </div>
//               <div className="w-[37px] h-[37px] rounded-full border-[2px] border-white overflow-hidden bg-gray-500">
//                 <img src="/Item (4).svg" alt="client" className="w-full h-full object-cover" />
//               </div>
//             </div>
//             <span className="text-white text-[16px] font-[400] leading-[26px] font-['Lexend']">
//               and others
//             </span>
//           </div>
//         </div>

//        {/* --- REGISTRATION BUTTON - Width Fixed for iPhone --- */}
// <div className="relative z-30 w-fit md:w-auto"> {/* w-full-kku bathila w-fit mathiyachu */}
//   <button 
//     className="flex w-fit md:w-auto h-[58px] px-[48px] justify-center items-center gap-[12px] shrink-0 rounded-[32px] border border-white text-white text-[16px] font-[400] font-['Lexend'] transition-all hover:bg-white/10"
//     style={{
//       background: `linear-gradient(99deg, rgba(170, 187, 198, 0.40) -25.81%, rgba(170, 187, 198, 0.20) 130.94%)`,
//       backdropFilter: 'blur(10px)'
//     }}
//   >
//     Registration
//   </button>
// </div>

//         {/* --- 7 ELLIPSES (BACK BACKGROUND) --- */}
//         <div className="absolute right-[-100px] md:right-[-3px] bottom-[-50px] md:bottom-[-2px] z-10 pointer-events-none opacity-30">
//           <div className="relative flex items-center justify-center">
//             <div className="absolute w-[873.03px] h-[816px] rounded-full border-[4px] border-white shrink-0"></div>
//             <div className="absolute w-[735.29px] h-[687.26px] rounded-full border-[4px] border-white shrink-0"></div>
//             <div className="absolute w-[610.27px] h-[570.41px] rounded-full border-[4px] border-white shrink-0"></div>
//             <div className="absolute w-[491.61px] h-[459.50px] rounded-full border-[4px] border-white shrink-0"></div>
//             <div className="absolute w-[368.71px] h-[344.62px] rounded-full border-[4px] border-white shrink-0"></div>
//             <div className="absolute w-[277.13px] h-[259.03px] rounded-full border-[4px] border-white shrink-0"></div>
//             <div className="absolute w-[156.64px] h-[146.41px] rounded-full border-[4px] border-white shrink-0"></div>
//           </div>
//         </div>

//       </div>
//     </section>
//   );
// };

// export default HappyClientSection;



"use client";

import React from 'react';
import siteData from '../data/siteData.json';

const HappyClientSection = () => {
  const { mainHeader, ctaBox } = siteData.happyClientBanner;

  return (
    <section className="w-full flex flex-col items-center gap-[32px] pt-[20px] pb-[40px] px-[16px] md:px-[20px] font-['Lexend'] bg-white overflow-hidden">
      
      {/* 1. HEADER SECTION */}
      <div className="flex flex-col items-center text-center w-full max-w-[764px] mx-auto">
        {/* <h3 className="text-[#0E2824] text-[30px] font-[700] tracking-[-0.8px] leading-[30px] font-['Lexend']">
          {mainHeader.title} <br /> <span className="text-[#FAC03A]">{mainHeader.highlight}</span>
        </h3> */}
        <h3 className="text-[#0E2824] text-[30px] font-[700] tracking-[-0.8px] leading-[30px] md:leading-normal font-['Lexend']">
  {mainHeader.title} <br className="md:hidden" /> <span className="text-[#FAC03A]">{mainHeader.highlight}</span>
</h3>
        <p className="text-[#0E2824] text-[16px] font-[400] leading-[26px] mt-[8px] opacity-90 font-['Lexend']">
          {mainHeader.description}
        </p>
      </div>

      {/* 2. BIG BOX - iPad Optimized Padding (md:px-[60px]) */}
      <div 
        className="relative w-full max-w-[1700px] flex flex-col md:flex-row items-start md:items-center justify-between 
                   p-[64px_16px] md:py-[64px] md:px-[60px] lg:px-[150px] xl:px-[200px] gap-[32px] md:gap-10 rounded-[8px] overflow-hidden min-h-[320px]"
        style={{
          background: `radial-gradient(63.03% 100% at 0% 0%, #FBCD61 0%, #0D0D0D 100%)`,
        }}
      >
        
        {/* --- LEFT SIDE CONTENT --- */}
        <div className="relative z-20 flex flex-col items-start gap-[24px] self-stretch">
          <div className="flex flex-col gap-2 self-stretch">
            <h3 className="text-white text-[30px] font-[700] tracking-[-0.8px] leading-normal max-w-[240px] md:max-w-[320px] lg:max-w-[355px] font-['Lexend']">
              {ctaBox.title}
            </h3>
            <p className="text-white text-[16px] font-[400] leading-[26px] font-['Lexend'] max-w-[200px] md:max-w-none">
              {ctaBox.subtext}
            </p>
          </div>

          {/* User Icons mapping from JSON */}
          <div className="flex items-center gap-[12px]">
            <div className="flex -space-x-[12px]">
              {ctaBox.avatars.map((img, index) => (
                <div key={index} className="w-[37px] h-[37px] rounded-full border-[2px] border-white overflow-hidden bg-gray-500">
                  <img src={img} alt="client" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
            <span className="text-white text-[16px] font-[400] leading-[26px] font-['Lexend']">
              {ctaBox.otherText}
            </span>
          </div>
        </div>

<div className="relative z-30 w-fit md:w-auto md:transform md:translate-x-2">
  <button 
    className="flex w-fit md:w-auto h-[58px] px-[48px] justify-center items-center gap-[12px] shrink-0 rounded-[32px] border border-white text-white text-[16px] font-[400] font-['Lexend'] transition-all hover:bg-white/10"
    style={{
      background: `linear-gradient(99deg, rgba(170, 187, 198, 0.40) -25.81%, rgba(170, 187, 198, 0.20) 130.94%)`,
      backdropFilter: 'blur(10px)'
    }}
  >
    {ctaBox.buttonText}
  </button>
</div>

        {/* --- 7 ELLIPSES (BACK BACKGROUND) --- */}
        <div className="absolute right-[-100px] md:right-[-3px] bottom-[-50px] md:bottom-[-2px] z-10 pointer-events-none opacity-30">
          <div className="relative flex items-center justify-center">
            <div className="absolute w-[873.03px] h-[816px] rounded-full border-[4px] border-white shrink-0"></div>
            <div className="absolute w-[735.29px] h-[687.26px] rounded-full border-[4px] border-white shrink-0"></div>
            <div className="absolute w-[610.27px] h-[570.41px] rounded-full border-[4px] border-white shrink-0"></div>
            <div className="absolute w-[491.61px] h-[459.50px] rounded-full border-[4px] border-white shrink-0"></div>
            <div className="absolute w-[368.71px] h-[344.62px] rounded-full border-[4px] border-white shrink-0"></div>
            <div className="absolute w-[277.13px] h-[259.03px] rounded-full border-[4px] border-white shrink-0"></div>
            <div className="absolute w-[156.64px] h-[146.41px] rounded-full border-[4px] border-white shrink-0"></div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default HappyClientSection;