// "use client";

// import React from 'react';
// import Image from 'next/image';
// import Link from 'next/link';

// const Footer = () => {
//   return (
//     /* Outer Footer: Full width and Background color */
//     <footer className="w-full bg-[#061210] font-['Lexend'] overflow-hidden">
      
//       {/* 
//           Inner Container: 
//           Desktop: max-width 1600px, px-100, py-64 (md: prefix use panniruken)
//           iPhone (Mobile): px-4 (16px), py-8 (32px), gap-32px
//       */}
//       <div className="max-w-[1600px] mx-auto px-4 py-8 md:px-[100px] md:py-[64px] flex flex-col items-center gap-[32px]">
        
//         {/* 1. LOGO SECTION */}
//         <div className="flex items-center justify-center gap-4">
//           {/* Emblem: 67.519px x 72px */}
//           <div className="relative w-[67.519px] h-[72px]">
//             <Image src="/logo.png" alt="Emblem" fill className="object-contain" />
//           </div>
//           {/* FAAVA Text Icon: Mobile (w-121.384 h-48) | Desktop (w-120 h-72) */}
//           <div className="relative w-[121.384px] h-[48px] md:w-[120px] md:h-[72px]"> 
//             <Image src="/faava.png" alt="FAAVA Properties" fill className="object-contain" />
//           </div>
//         </div>

//         {/* 2. DIVIDER LINE: height: 0; align-self: stretch; White Stroke */}
//         <div className="w-full h-0 border-t border-white self-stretch" />

//         {/* 3. MAIN CONTENT GRID 
//             Mobile: flex-col with gap-32
//             Desktop: md:flex-row md:justify-between md:gap-40
//         */}
//         <div className="w-full flex flex-col md:flex-row justify-between items-start gap-[32px] md:gap-[40px]">
          
//           {/* Reach us Column */}
//           <div className="flex flex-col gap-[20px] min-w-[280px] self-stretch">
//             <h5 className="text-white text-[20px] font-semibold leading-normal">
//               Reach us
//             </h5>
            
//             <div className="flex flex-col gap-4">
//               <div className="flex items-center gap-3">
//                 <Image src="/call-calling.svg" width={24} height={24} alt="Call" />
//                 <p className="flex-1 text-white text-[16px] font-normal leading-[26px]">
//                   +1012 3456 789
//                 </p>
//               </div>

//               <div className="flex items-center gap-3">
//                 <Image src="/sms.svg" width={24} height={24} alt="Email" />
//                 <p className="flex-1 text-white text-[16px] font-normal leading-[26px]">
//                   demo@gmail.com
//                 </p>
//               </div>

//               <div className="flex items-start gap-3">
//                 <Image src="/location (1).svg" width={24} height={24} alt="Location" className="mt-1" />
//                 <p className="flex-1 text-white text-[16px] font-normal leading-[26px] max-w-[220px]">
//                   132 Dartmouth Street Boston, Massachusetts 02156 United States
//                 </p>
//               </div>
//             </div>
//           </div>

//           {/* Mobile-il Company matrum Legal side-by-side vara intha Wrapper (Desktop contents) */}
//           <div className="flex flex-row md:contents gap-8 w-full justify-between md:justify-start">
//               {/* Company Column */}
//               <div className="flex flex-col gap-[20px]">
//                 <h5 className="text-white text-[20px] font-semibold">Company</h5>
//                 <ul className="flex flex-col gap-3 text-white text-[16px] font-normal opacity-90">
//                   <li><Link href="#" className="hover:opacity-100">About</Link></li>
//                   <li><Link href="#" className="hover:opacity-100">Contact</Link></li>
//                   <li><Link href="#" className="hover:opacity-100">Blogs</Link></li>
//                 </ul>
//               </div>

//               {/* Legal Column */}
//               <div className="flex flex-col gap-[20px]">
//                 <h5 className="text-white text-[20px] font-semibold">Legal</h5>
//                 <ul className="flex flex-col gap-3 text-white text-[16px] font-normal opacity-90">
//                   <li><Link href="#" className="hover:opacity-100">Privacy Policy</Link></li>
//                   <li><Link href="#" className="hover:opacity-100">Terms & Services</Link></li>
//                   <li><Link href="#" className="hover:opacity-100">Terms of Use</Link></li>
//                   <li><Link href="#" className="hover:opacity-100">Refund Policy</Link></li>
//                 </ul>
//               </div>
//           </div>

//           {/* Quick Links Column */}
//           <div className="flex flex-col gap-[20px] w-full md:w-auto">
//             <h5 className="text-white text-[20px] font-semibold">Quick Links</h5>
//             <ul className="flex flex-col gap-3 text-white text-[16px] font-normal opacity-90">
//               <li><Link href="#" className="hover:opacity-100">Techlabz Keybox</Link></li>
//               <li><Link href="#" className="hover:opacity-100">Downloads</Link></li>
//               <li><Link href="#" className="hover:opacity-100">Forum</Link></li>
//             </ul>
//           </div>

//           {/* 4. MAP SECTION: flex: 1 0 0; align-self: stretch; */}
//           <div 
//             className="flex-[1_0_0] self-stretch min-h-[180px] rounded-md relative"
//             style={{
//               background: "url('/Rectangle.png') lightgray 50% / cover no-repeat"
//             }}
//           >
//               {/* Red Marker Icon
//                   width: 27px; height: 43px; 
//                   position: absolute; left: 128.75px; bottom: 42px; 
//               */}
//               <div 
//                 className="absolute"
//                 style={{ left: '128.75px', bottom: '42px', width: '27px', height: '43px' }}
//               >
//                 <Image 
//                   src="/Spotlight Marker.svg" // Unga download panna marker icon path
//                   alt="Marker"
//                   width={27}
//                   height={43}
//                 />
//               </div>
//           </div>

//         </div>
//       </div>
//     </footer>
//   );
// };

// export default Footer;




// "use client";

// import React from 'react';
// import Image from 'next/image';
// import Link from 'next/link';

// const Footer = () => {
//   return (
//     <footer className="w-full bg-[#061210] font-['Lexend'] overflow-hidden">
      
//       <div className="max-w-[1600px] mx-auto px-4 py-8 md:px-10 lg:px-[80px] xl:px-[100px] md:py-12 lg:py-[64px] flex flex-col items-center gap-[32px]">
        
//         {/* 1. LOGO SECTION */}
//         <div className="flex items-center justify-center gap-4">
//           <div className="relative w-[67.519px] h-[72px]">
//             <Image src="/logo.png" alt="Emblem" fill className="object-contain" />
//           </div>
//           <div className="relative w-[121.384px] h-[48px] md:w-[120px] md:h-[72px]"> 
//             <Image src="/faava.png" alt="FAAVA Properties" fill className="object-contain" />
//           </div>
//         </div>

//         {/* 2. DIVIDER LINE */}
//         <div className="w-full h-0 border-t border-white self-stretch" />

//         {/* 3. MAIN CONTENT GRID */}
//         {/* iPad Landscape (lg) மற்றும் Portrait (md) இரண்டிற்கும் ஏற்றவாறு flex-wrap மாற்றப்பட்டுள்ளது */}
//         <div className="w-full flex flex-col md:flex-row md:flex-wrap lg:flex-nowrap justify-between items-start gap-[40px] lg:gap-8">
          
//           {/* Reach us Column */}
//           <div className="flex flex-col gap-[20px] min-w-[250px] md:w-[45%] lg:w-auto self-stretch">
//             <h5 className="text-white text-[20px] font-semibold leading-normal">Reach us</h5>
//             <div className="flex flex-col gap-4">
//               <div className="flex items-center gap-3">
//                 <Image src="/call-calling.svg" width={24} height={24} alt="Call" />
//                 <p className="flex-1 text-white text-[16px] font-normal leading-[26px]">+1012 3456 789</p>
//               </div>
//               <div className="flex items-center gap-3">
//                 <Image src="/sms.svg" width={24} height={24} alt="Email" />
//                 <p className="flex-1 text-white text-[16px] font-normal leading-[26px]">demo@gmail.com</p>
//               </div>
//               <div className="flex items-start gap-3">
//                 <Image src="/location (1).svg" width={24} height={24} alt="Location" className="mt-1" />
//                 <p className="flex-1 text-white text-[16px] font-normal leading-[26px] max-w-[220px]">
//                   132 Dartmouth Street Boston, Massachusetts 02156 United States
//                 </p>
//               </div>
//             </div>
//           </div>

//           {/* Company & Legal Wrapper */}
//           <div className="flex flex-row md:contents gap-8 w-full justify-between md:justify-start">
//               <div className="flex flex-col gap-[20px] md:min-w-[120px]">
//                 <h5 className="text-white text-[20px] font-semibold">Company</h5>
//                 <ul className="flex flex-col gap-3 text-white text-[16px] font-normal opacity-90">
//                   <li><Link href="#" className="hover:opacity-100">About</Link></li>
//                   <li><Link href="#" className="hover:opacity-100">Contact</Link></li>
//                   <li><Link href="#" className="hover:opacity-100">Blogs</Link></li>
//                 </ul>
//               </div>

//               <div className="flex flex-col gap-[20px] md:min-w-[150px]">
//                 <h5 className="text-white text-[20px] font-semibold">Legal</h5>
//                 <ul className="flex flex-col gap-3 text-white text-[16px] font-normal opacity-90">
//                   <li><Link href="#" className="hover:opacity-100">Privacy Policy</Link></li>
//                   <li><Link href="#" className="hover:opacity-100">Terms & Services</Link></li>
//                   <li><Link href="#" className="hover:opacity-100">Terms of Use</Link></li>
//                   <li><Link href="#" className="hover:opacity-100">Refund Policy</Link></li>
//                 </ul>
//               </div>
//           </div>

//           {/* Quick Links Column */}
//           <div className="flex flex-col gap-[20px] w-full md:w-[45%] lg:w-auto">
//             <h5 className="text-white text-[20px] font-semibold">Quick Links</h5>
//             <ul className="flex flex-col gap-3 text-white text-[16px] font-normal opacity-90">
//               <li><Link href="#" className="hover:opacity-100">Techlabz Keybox</Link></li>
//               <li><Link href="#" className="hover:opacity-100">Downloads</Link></li>
//               <li><Link href="#" className="hover:opacity-100">Forum</Link></li>
//             </ul>
//           </div>

//           {/* 4. MAP SECTION - FIXED FOR IPAD ROTATION */}
//           <div 
//             className="w-full lg:flex-1 self-stretch min-h-[220px] md:min-h-[280px] lg:min-h-[200px] rounded-md relative"
//             style={{
//               background: "url('/Rectangle.png')",
//               backgroundSize: "cover",
//               backgroundPosition: "center",
//               backgroundRepeat: "no-repeat"
//             }}
//           >
//               {/* Marker Position: iPad-ல் மேப் அகலமாகும் போது மார்க்கர் நடுவில் தெரியும்படி md:left-[45%] மாற்றப்பட்டுள்ளது */}
//               <div 
//                 className="absolute left-[128px] md:left-[45%] lg:left-[128px] bottom-[42px]"
//                 style={{ width: '27px', height: '43px' }}
//               >
//                 <Image src="/Spotlight Marker.svg" alt="Marker" width={27} height={43} />
//               </div>
//           </div>

//         </div>
//       </div>
//     </footer>
//   );
// };

// export default Footer;



// "use client";

// import React from 'react';
// import Image from 'next/image';
// import Link from 'next/link';
// import siteData from '../data/siteData.json';

// const Footer = () => {
//   const { logos, reachUs, companyLinks, legalLinks, quickLinks, map } = siteData.footer;

//   return (
//     <footer className="w-full bg-[#061210] font-['Lexend'] overflow-hidden">
      
//       <div className="max-w-[1900px] mx-auto px-4 py-8 md:px-10 lg:px-[80px] xl:px-[100px] md:py-12 lg:py-[64px] flex flex-col items-center gap-[32px]">
        
//         {/* 1. LOGO SECTION */}
//         <div className="flex items-center justify-center gap-4">
//           <div className="relative w-[67px] h-[72px]">
//             <Image src={logos.emblem} alt="Emblem" fill className="object-contain" />
//           </div>
//           <div className="relative w-[121px] h-[48px] md:w-[120px] md:h-[72px]"> 
//             <Image src={logos.brandName} alt="FAAVA Properties" fill className="object-contain" />
//           </div>
//         </div>

//         {/* 2. DIVIDER LINE */}
//         <div className="w-full h-0 border-t border-white self-stretch opacity-30" />

//         {/* 3. MAIN CONTENT GRID */}
//         <div className="w-full flex flex-col md:flex-row md:flex-wrap lg:flex-nowrap justify-between items-start gap-[40px] lg:gap-8">
          
//           {/* Reach us Column */}
//           <div className="flex flex-col gap-[20px] min-w-[250px] md:w-[45%] lg:w-auto self-stretch">
//             <h5 className="text-white text-[20px] font-semibold leading-normal">Reach us</h5>
//             <div className="flex flex-col gap-4">
//               {reachUs.map((info, index) => (
//                 <div key={index} className={`flex ${info.isAddress ? 'items-start' : 'items-center'} gap-3`}>
//                   <Image src={info.icon} width={24} height={24} alt={info.alt} className={info.isAddress ? 'mt-1' : ''} />
//                   <p className={`flex-1 text-white text-[16px] font-normal leading-[26px] ${info.isAddress ? 'max-w-[220px]' : ''}`}>
//                     {info.value}
//                   </p>
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Company & Legal Wrapper */}
//           <div className="flex flex-row md:contents gap-8 w-full justify-between md:justify-start">
//               {/* Company Column */}
//               <div className="flex flex-col gap-[20px] md:min-w-[120px]">
//                 <h5 className="text-white text-[20px] font-semibold">Company</h5>
//                 <ul className="flex flex-col gap-3 text-white text-[16px] font-normal opacity-90">
//                   {companyLinks.map((link, index) => (
//                     <li key={index}><Link href={link.path} className="hover:text-[#FAC03A] transition-colors">{link.label}</Link></li>
//                   ))}
//                 </ul>
//               </div>

//               {/* Legal Column */}
//               <div className="flex flex-col gap-[20px] md:min-w-[150px]">
//                 <h5 className="text-white text-[20px] font-semibold">Legal</h5>
//                 <ul className="flex flex-col gap-3 text-white text-[16px] font-normal opacity-90">
//                   {legalLinks.map((link, index) => (
//                     <li key={index}><Link href={link.path} className="hover:text-[#FAC03A] transition-colors">{link.label}</Link></li>
//                   ))}
//                 </ul>
//               </div>
//           </div>

//           {/* Quick Links Column */}
//           <div className="flex flex-col gap-[20px] w-full md:w-[45%] lg:w-auto">
//             <h5 className="text-white text-[20px] font-semibold">Quick Links</h5>
//             <ul className="flex flex-col gap-3 text-white text-[16px] font-normal opacity-90">
//               {quickLinks.map((link, index) => (
//                 <li key={index}><Link href={link.path} className="hover:text-[#FAC03A] transition-colors">{link.label}</Link></li>
//               ))}
//             </ul>
//           </div>

//           {/* 4. MAP SECTION - Optimized with JSON Data */}
//           <div 
//             className="w-full lg:flex-1 self-stretch min-h-[220px] md:min-h-[280px] lg:min-h-[200px] rounded-md relative shadow-inner"
//             style={{
//               background: `url('${map.bg}')`,
//               backgroundSize: "cover",
//               backgroundPosition: "center",
//               backgroundRepeat: "no-repeat"
//             }}
//           >
//               <div 
//                 className="absolute left-[128px] md:left-[45%] lg:left-[128px] bottom-[42px]"
//                 style={{ width: '27px', height: '43px' }}
//               >
//                 <Image src={map.marker} alt="Marker" width={27} height={43} />
//               </div>
//           </div>

//         </div>
//       </div>
//     </footer>
//   );
// };

// export default Footer;


"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import siteData from '../data/siteData.json';

const Footer = () => {
  const { logos, reachUs, companyLinks, legalLinks, quickLinks, map } = siteData.footer;

  return (
    <footer className="w-full bg-[#061210] font-['Lexend'] overflow-hidden">
      
      <div className="max-w-[1700px] mx-auto px-6 py-10 md:px-10 lg:px-12 lg:py-[64px] flex flex-col">
        
        {/* 1. LOGO SECTION */}
        <div className="flex items-center justify-center gap-4 mb-8">
          <div className="relative w-[55px] h-[60px] md:w-[67px] md:h-[72px]">
            <Image src={logos.emblem} alt="Emblem" fill className="object-contain" />
          </div>
          <div className="relative w-[110px] h-[45px] md:w-[120px] md:h-[72px]"> 
            <Image src={logos.brandName} alt="FAAVA Properties" fill className="object-contain" />
          </div>
        </div>

        {/* 2. DIVIDER LINE */}
        <div className="w-full h-[1px] bg-white opacity-20 mb-12" />

        {/* 3. MAIN CONTENT GRID */}
        <div className="w-full flex flex-col md:flex-row flex-wrap lg:flex-nowrap justify-between items-start gap-10 md:gap-y-12 lg:gap-6">
          
          {/* Reach us Column */}
          <div className="flex flex-col gap-5 w-full md:w-[45%] lg:w-auto min-w-[240px]">
            <h5 className="text-white text-[18px] md:text-[20px] font-semibold">Reach us</h5>
            <div className="flex flex-col gap-5">
              {reachUs.map((info, index) => (
                <div key={index} className={`flex ${info.isAddress ? 'items-start' : 'items-center'} gap-4`}>
                  <div className="w-6 h-6 shrink-0 relative mt-1">
                    <Image src={info.icon} fill alt={info.alt} className="object-contain" />
                  </div>
                  <p className={`text-white text-[14px] md:text-[15px] font-normal leading-[1.5] ${info.isAddress ? 'max-w-[250px]' : ''}`}>
                    {info.value}
                  </p>
                </div>
              ))}
            </div>
          </div>

      {/* justify-between-ah justify-start-ah mathi, gap-10 kuduthurukkaen */}
<div className="flex flex-row w-full md:contents justify-start gap-10 md:gap-4">
    {/* Company Column */}
    <div className="flex flex-col gap-5 md:w-auto">
        <h5 className="text-white text-[18px] md:text-[20px] font-semibold">Company</h5>
        <ul className="flex flex-col gap-4 text-white text-[14px] md:text-[15px] font-normal opacity-80">
            {companyLinks.map((link, index) => (
                <li key={index}><Link href={link.path} className="hover:text-[#FAC03A] transition-colors">{link.label}</Link></li>
            ))}
        </ul>
    </div>

    {/* Legal Column */}
    <div className="flex flex-col gap-5 md:w-auto">
        <h5 className="text-white text-[18px] md:text-[20px] font-semibold">Legal</h5>
        <ul className="flex flex-col gap-4 text-white text-[14px] md:text-[15px] font-normal opacity-80">
            {legalLinks.map((link, index) => (
                <li key={index}><Link href={link.path} className="hover:text-[#FAC03A] transition-colors">{link.label}</Link></li>
            ))}
        </ul>
    </div>
</div>
          {/* Quick Links Column */}
          <div className="flex flex-col gap-5 w-full md:w-auto">
            <h5 className="text-white text-[18px] md:text-[20px] font-semibold">Quick Links</h5>
            <ul className="flex flex-col gap-4 text-white text-[14px] md:text-[15px] font-normal opacity-80">
              {quickLinks.map((link, index) => (
                <li key={index}><Link href={link.path} className="hover:text-[#FAC03A] transition-colors">{link.label}</Link></li>
              ))}
            </ul>
          </div>

          {/* 4. MAP SECTION - Figma-வில் உள்ளது போன்ற துல்லியமான அளவு */}
          <div className="w-full md:w-[350px] lg:w-[313px] h-[200px] md:h-[188px]  overflow-hidden relative shadow-lg shrink-0 mt-2 md:mt-0">
             <Image 
                src={map.bg} 
                alt="Map Background" 
                fill 
                className="object-cover"
             />
              <div className="absolute left-[50%] bottom-[40%] -translate-x-1/2 w-[27px] h-[43px]">
                <Image src={map.marker} alt="Marker" width={27} height={43} />
              </div>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;