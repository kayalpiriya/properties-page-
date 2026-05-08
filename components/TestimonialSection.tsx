// "use client";

// import React from 'react';
// import Image from 'next/image';

// const TestimonialSection = () => {
//   return (
//     <section className="flex flex-col items-center gap-[48px] self-stretch pt-0 pb-20 px-4 md:px-10 bg-white w-full overflow-hidden">
      
//       {/* HEADER SECTION - Centered */}
//       <div className="max-w-[720px] w-full flex flex-col items-center gap-4 text-center mx-auto self-stretch">
//         <h3 className="font-['Lexend'] text-[30px] font-bold tracking-[0] text-[#0E2824] leading-[40px]">
//           Latest offplan projects in <span className="text-[#FAC03A]">Dubai</span>
//         </h3>
//         <p className="font-['Lexend'] text-[16px] font-normal leading-[26px] text-[#8C9291] self-stretch px-2 md:px-0">
//           Whether you're selling, renting, buying, or seeking property valuation services, we are here to assist you every step of the way. Contact us today for exceptional real estate solutions.
//         </p>
//       </div>

//       {/* BOXES SECTION: iPhone-la gap-4, Desktop-la max-width for 4-line wrap */}
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-[24px] w-full max-w-[1500px] mx-auto items-stretch ">
        
//         {/* BOX 1 */}
//         <div className="flex flex-col items-start gap-[20px] py-4 md:py-[28px] self-stretch rounded-[8px]">
//           <div className="flex w-[56px] h-[56px] justify-center items-center gap-[10px] rounded-[12px] border border-[#FBCD61] shrink-0">
//             <Image src="/feather_activity.svg" alt="Activity" width={24} height={24} />
//           </div>
//           <h5 className="font-['Lexend'] text-[24px] font-semibold tracking-[-0.8px] text-[#061210] self-stretch uppercase leading-normal">
//             OUR PHILOSHOPY
//           </h5>
//           <p className="font-['Open_Sans'] text-[14px] font-normal text-[#061210] self-stretch leading-normal line-clamp-5 lg:line-clamp-4 overflow-hidden text-ellipsis">
//             At the core of our business philosophy lie our strengths and competitive advantages that set us apart in the real estate industry. With years of experience in the vibrant Dubai and UAE real estate market, we have honed our expertise and knowledge in various areas, including secondary and off-plan property sales.
//           </p>
//         </div>

//         {/* BOX 2: HIGHLIGHTED BOX */}
//         <div className="relative">
//           {/* Decorative Box Desktop-la mattum */}
//           <div className="absolute z-0 hidden md:block" style={{ width: '200px', height: '100px', left: '-40px', bottom: '-30px', borderRadius: '30px 0 10px 0', opacity: 0.48, background: '#E7EAE9' }} />
          
//           <div className="relative z-10 flex flex-col items-start gap-[20px] p-[20px] self-stretch rounded-[12px] bg-white shadow-[0_8px_24px_0_rgba(56,65,64,0.12)] h-full">
//             <div className="flex w-[56px] h-[56px] justify-center items-center gap-[10px] rounded-[12px] border border-[#FBCD61] shrink-0">
//               <Image src="/feather_command.svg" alt="Vision" width={24} height={24} />
//             </div>
//             <h5 className="font-['Lexend'] text-[24px] font-semibold tracking-[-0.8px] text-[#061210] self-stretch uppercase leading-normal">
//               OUR VISION & MISSION
//             </h5>
//             <p className="font-['Open_Sans'] text-[14px] font-normal text-[#061210] self-stretch leading-normal line-clamp-5 lg:line-clamp-4 overflow-hidden text-ellipsis">
//               Our vision is to offer exclusive after-sales client services which helps our company to create well-established client network in our key markets. Our intention is to be the leading real estate company in Dubai, known for our exceptional quality and consistency.
//             </p>
//           </div>
//         </div>

//         {/* BOX 3 */}
//         <div className="flex flex-col items-start gap-[20px] py-4 md:py-[28px] self-stretch rounded-[8px]">
//           <div className="flex w-[56px] h-[56px] justify-center items-center gap-[10px] rounded-[12px] border border-[#FBCD61] shrink-0">
//             <Image src="/feather_navigation.svg" alt="Expertise" width={24} height={24} />
//           </div>
//           <h5 className="font-['Lexend'] text-[24px] font-semibold tracking-[-0.8px] text-[#061210] self-stretch uppercase leading-normal">
//             OUR EXPERTISE
//           </h5>
//           <p className="font-['Open_Sans'] text-[14px] font-normal text-[#061210] self-stretch leading-normal line-clamp-5 lg:line-clamp-4 overflow-hidden text-ellipsis">
//             What truly differentiates us from the competition is our commitment to providing premium and comprehensive after-sales client services. We understand that our clients' journey doesn't end with the property purchase, so we provide end-to-end support.
//           </p>
//         </div>

//         {/* BOX 4 */}
//         <div className="flex flex-col items-start gap-[20px] py-4 md:py-[28px] self-stretch rounded-[8px]">
//           <div className="flex w-[56px] h-[56px] justify-center items-center gap-[10px] rounded-[12px] border border-[#FBCD61] shrink-0">
//             <Image src="/feather_trending-up.svg" alt="Consultant" width={24} height={24} />
//           </div>
//           <h5 className="font-['Lexend'] text-[24px] font-semibold tracking-[-0.8px] text-[#061210] self-stretch uppercase leading-normal">
//             PROPERTY ONSULTANT
//           </h5>
//           <p className="font-['Open_Sans'] text-[14px] font-normal text-[#061210] self-stretch leading-normal line-clamp-5 lg:line-clamp-4 overflow-hidden text-ellipsis">
//             Buyown House Properties is currently seeking talented individuals to join our thriving team as Property Consultants. As we continue to expand and achieve remarkable success, we are excited to welcome new members to our professional family.
//           </p>
//         </div>

//       </div>

//     {/* STATS SECTION */}
// <div className="flex flex-col md:flex-row w-full max-w-[1500px] border-t border-b border-[#E7EAE9] mt-[20px] md:mt-[40px] items-center justify-center">
//   <StatBox label="PRODUCT" value="10,0000+" />
//   <StatBox label="LIKES" value="45600" />
//   <StatBox label="SALE" value="576864" />
//   <StatBox label="CUSTOMERS" value="947444" />
// </div>
//     </section>
//   );
// };

// const StatBox = ({ label, value }: { label: string; value: string }) => (
//   <div className="flex flex-col h-[200px] w-full md:flex-1 justify-center items-center gap-[11px] self-stretch border-b md:border-b-0 md:border-r border-[#E7EAE9] last:border-none text-center">
//     <span className="font-['Lexend'] text-[16px] font-normal leading-[26px] text-[#8C9291] uppercase">
//       {label}
//     </span>
//     <h4 className="font-['Lexend'] text-[24px] font-semibold tracking-[-0.8px] text-[#0E2824] leading-normal">
//       {value}
//     </h4>
//   </div>
// );

// export default TestimonialSection;



// "use client";

// import React from 'react';
// import Image from 'next/image';

// const TestimonialSection = () => {
//   return (
//     // <section className="flex flex-col items-center gap-[48px] self-stretch pt-0 pb-20 px-6 md:px-10 lg:px-20 bg-white w-full overflow-hidden">
// <section className="flex flex-col items-center gap-[48px] self-stretch pt-0 pb-10 px-6 md:px-10 lg:px-20 bg-white w-full overflow-hidden">
//       {/* HEADER SECTION - Centered */}
//       <div className="max-w-[720px] w-full flex flex-col items-center gap-4 text-center mx-auto self-stretch">
//         <h3 className="font-['Lexend'] text-[28px] md:text-[30px] font-bold tracking-[0] text-[#0E2824] leading-[38px] md:leading-[40px]">
//           Latest offplan projects in <span className="text-[#FAC03A]">Dubai</span>
//         </h3>
//         <p className="font-['Lexend'] text-[15px] md:text-[16px] font-normal leading-[24px] md:leading-[26px] text-[#8C9291] self-stretch px-2 md:px-0">
//           Whether you're selling, renting, buying, or seeking property valuation services, we are here to assist you every step of the way. Contact us today for exceptional real estate solutions.
//         </p>
//       </div>

//       {/* BOXES SECTION: iPad-ல் 2 காலம்களாகவும் (md:grid-cols-2), Desktop-ல் 4 காலம்களாகவும் இருக்கும் (lg:grid-cols-4) */}
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-[24px] w-full max-w-[1500px] mx-auto items-stretch">
        
//         {/* BOX 1 */}
//         <div className="flex flex-col items-start gap-[20px] py-4 md:py-[28px] self-stretch rounded-[8px]">
//           <div className="flex w-[56px] h-[56px] justify-center items-center gap-[10px] rounded-[12px] border border-[#FBCD61] shrink-0">
//             <Image src="/feather_activity.svg" alt="Activity" width={24} height={24} />
//           </div>
//           <h5 className="font-['Lexend'] text-[22px] md:text-[24px] font-semibold tracking-[-0.8px] text-[#061210] self-stretch uppercase leading-normal">
//             OUR PHILOSHOPY
//           </h5>
//           <p className="font-['Open_Sans'] text-[14px] font-normal text-[#061210] self-stretch leading-normal line-clamp-5 lg:line-clamp-4 overflow-hidden text-ellipsis">
//             At the core of our business philosophy lie our strengths and competitive advantages that set us apart in the real estate industry. With years of experience in the vibrant Dubai and UAE real estate market.
//           </p>
//         </div>

//         {/* BOX 2: HIGHLIGHTED BOX */}
//         <div className="relative">
//           {/* Decorative Box: iPad-லும் Desktop-லும் மட்டும் தெரியும் */}
//           <div className="absolute z-0 hidden md:block" style={{ width: '150px', height: '80px', left: '-20px', bottom: '-20px', borderRadius: '30px 0 10px 0', opacity: 0.48, background: '#E7EAE9' }} />
          
//           <div className="relative z-10 flex flex-col items-start gap-[20px] p-[20px] self-stretch rounded-[12px] bg-white shadow-[0_8px_24px_0_rgba(56,65,64,0.12)] h-full border border-gray-50 md:border-none">
//             <div className="flex w-[56px] h-[56px] justify-center items-center gap-[10px] rounded-[12px] border border-[#FBCD61] shrink-0">
//               <Image src="/feather_command.svg" alt="Vision" width={24} height={24} />
//             </div>
//             <h5 className="font-['Lexend'] text-[22px] md:text-[24px] font-semibold tracking-[-0.8px] text-[#061210] self-stretch uppercase leading-normal">
//               OUR VISION & MISSION
//             </h5>
//             <p className="font-['Open_Sans'] text-[14px] font-normal text-[#061210] self-stretch leading-normal line-clamp-5 lg:line-clamp-4 overflow-hidden text-ellipsis">
//               Our vision is to offer exclusive after-sales client services which helps our company to create well-established client network in our key markets.
//             </p>
//           </div>
//         </div>

//         {/* BOX 3 */}
//         <div className="flex flex-col items-start gap-[20px] py-4 md:py-[28px] self-stretch rounded-[8px]">
//           <div className="flex w-[56px] h-[56px] justify-center items-center gap-[10px] rounded-[12px] border border-[#FBCD61] shrink-0">
//             <Image src="/feather_navigation.svg" alt="Expertise" width={24} height={24} />
//           </div>
//           <h5 className="font-['Lexend'] text-[22px] md:text-[24px] font-semibold tracking-[-0.8px] text-[#061210] self-stretch uppercase leading-normal">
//             OUR EXPERTISE
//           </h5>
//           <p className="font-['Open_Sans'] text-[14px] font-normal text-[#061210] self-stretch leading-normal line-clamp-5 lg:line-clamp-4 overflow-hidden text-ellipsis">
//             What truly differentiates us from the competition is our commitment to providing premium and comprehensive after-sales client services.
//           </p>
//         </div>

//         {/* BOX 4 */}
//         <div className="flex flex-col items-start gap-[20px] py-4 md:py-[28px] self-stretch rounded-[8px]">
//           <div className="flex w-[56px] h-[56px] justify-center items-center gap-[10px] rounded-[12px] border border-[#FBCD61] shrink-0">
//             <Image src="/feather_trending-up.svg" alt="Consultant" width={24} height={24} />
//           </div>
//           <h5 className="font-['Lexend'] text-[22px] md:text-[24px] font-semibold tracking-[-0.8px] text-[#061210] self-stretch uppercase leading-normal">
//             PROPERTY CONSULTANT
//           </h5>
//           <p className="font-['Open_Sans'] text-[14px] font-normal text-[#061210] self-stretch leading-normal line-clamp-5 lg:line-clamp-4 overflow-hidden text-ellipsis">
//             Buyown House Properties is currently seeking talented individuals to join our thriving team as Property Consultants.
//           </p>
//         </div>

//       </div>

//       {/* STATS SECTION: iPad-ல் (md) 4 பாக்ஸ்களும் வரிசையாக இருக்கும் (flex-row) */}
//       <div className="flex flex-col md:flex-row w-full max-w-[1500px] border-t border-b border-[#E7EAE9] mt-[20px] md:mt-[40px] items-center justify-center">
//         <StatBox label="PRODUCT" value="10,0000+" />
//         <StatBox label="LIKES" value="45600" />
//         <StatBox label="SALE" value="576864" />
//         <StatBox label="CUSTOMERS" value="947444" />
//       </div>
//     </section>
//   );
// };

// const StatBox = ({ label, value }: { label: string; value: string }) => (
//   <div className="flex flex-col h-[150px] md:h-[180px] lg:h-[200px] w-full md:flex-1 justify-center items-center gap-[8px] md:gap-[11px] self-stretch border-b md:border-b-0 md:border-r border-[#E7EAE9] last:border-none text-center px-2">
//     <span className="font-['Lexend'] text-[14px] md:text-[15px] lg:text-[16px] font-normal leading-normal text-[#8C9291] uppercase">
//       {label}
//     </span>
//     <h4 className="font-['Lexend'] text-[20px] md:text-[22px] lg:text-[24px] font-semibold tracking-[-0.8px] text-[#0E2824] leading-normal">
//       {value}
//     </h4>
//   </div>
// );

// export default TestimonialSection;



// "use client";

// import React from 'react';
// import Image from 'next/image';
// import siteData from '../data/siteData.json';

// const TestimonialSection = () => {
//   // JSON-லிருந்து டேட்டாவை எடுக்கிறோம்
//   const { header, cards, stats } = siteData.aboutSection;

//   return (
//     <section className="flex flex-col items-center gap-[48px] self-stretch pt-0 pb-10 px-6 md:px-10 lg:px-20 bg-white w-full overflow-hidden">
      
//       {/* HEADER SECTION - Centered */}
//       <div className="max-w-[720px] w-full flex flex-col items-center gap-4 text-center mx-auto self-stretch">
//         <h3 className="font-['Lexend'] text-[28px] md:text-[30px] font-bold tracking-[0] text-[#0E2824] leading-[38px] md:leading-[40px]">
//           {header.title} <span className="text-[#FAC03A]">{header.highlight}</span>
//         </h3>
//         <p className="font-['Lexend'] text-[15px] md:text-[16px] font-normal leading-[24px] md:leading-[26px] text-[#8C9291] self-stretch px-2 md:px-0">
//           {header.description}
//         </p>
//       </div>

//       {/* BOXES SECTION: iPad (md) - 2 columns, Desktop (lg) - 4 columns */}
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-[24px] w-full max-w-[1500px] mx-auto items-stretch">
//         {cards.map((card) => (
//           <div key={card.id} className="relative h-full">
//             {/* Box 2-க்கு மட்டும் வரும் Decorative Background */}
//             {card.isHighlighted && (
//               <div className="absolute z-0 hidden md:block" style={{ width: '150px', height: '80px', left: '-20px', bottom: '-20px', borderRadius: '30px 0 10px 0', opacity: 0.48, background: '#E7EAE9' }} />
//             )}
            
//             <div className={`relative z-10 flex flex-col items-start gap-[20px] p-[20px] self-stretch rounded-[12px] h-full transition-all ${card.isHighlighted ? 'bg-white shadow-[0_8px_24px_0_rgba(56,65,64,0.12)] border border-gray-50 md:border-none' : 'py-4 md:py-[28px] rounded-[8px]'}`}>
//               <div className="flex w-[56px] h-[56px] justify-center items-center gap-[10px] rounded-[12px] border border-[#FBCD61] shrink-0">
//                 <Image src={card.icon} alt={card.title} width={24} height={24} />
//               </div>
//               <h5 className="font-['Lexend'] text-[22px] md:text-[24px] font-semibold tracking-[-0.8px] text-[#061210] self-stretch uppercase leading-normal">
//                 {card.title}
//               </h5>
//               <p className="font-['Open_Sans'] text-[14px] font-normal text-[#061210] self-stretch leading-normal line-clamp-5 lg:line-clamp-4 overflow-hidden text-ellipsis">
//                 {card.description}
//               </p>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* STATS SECTION */}
//       <div className="flex flex-col md:flex-row w-full max-w-[1500px] border-t border-b border-[#E7EAE9] mt-[20px] md:mt-[40px] items-center justify-center">
//         {stats.map((stat, index) => (
//           <StatBox key={index} label={stat.label} value={stat.value} />
//         ))}
//       </div>
//     </section>
//   );
// };

// /* 
//    StatBox Component: 
// */
// const StatBox = ({ label, value }: { label: string; value: string }) => (
//   <div className="flex flex-col h-[150px] md:h-[180px] lg:h-[200px] w-full md:flex-1 justify-center items-center gap-[8px] md:gap-[11px] self-stretch border-b md:border-b-0 md:border-r border-[#E7EAE9] last:border-none text-center px-2">
//     <span className="font-['Lexend'] text-[14px] md:text-[15px] lg:text-[16px] font-normal leading-normal text-[#8C9291] uppercase">
//       {label}
//     </span>
//     <h4 className="font-['Lexend'] text-[20px] md:text-[22px] lg:text-[24px] font-semibold tracking-[-0.8px] text-[#0E2824] leading-normal">
//       {value}
//     </h4>
//   </div>
// );

// export default TestimonialSection;



"use client";

import React from 'react';
import Image from 'next/image';
import siteData from '../data/siteData.json';

const TestimonialSection = () => {
  const { header, cards, stats } = siteData.aboutSection;

  return (
    <section className="flex flex-col items-center gap-[48px] self-stretch pt-0 pb-10 px-6 md:px-10 lg:px-20 bg-white w-full overflow-hidden">
      
      {/* HEADER SECTION */}
      <div className="max-w-[720px] w-full flex flex-col items-center gap-4 text-center mx-auto self-stretch">
        <h3 className="font-['Lexend'] text-[28px] md:text-[30px] font-bold tracking-[0] text-[#0E2824] leading-[38px] md:leading-[40px] mt-5">
          {header.title} <span className="text-[#FAC03A]">{header.highlight}</span>
        </h3>
        <p className="font-['Lexend'] text-[15px] md:text-[16px] font-normal leading-[24px] md:leading-[26px] text-[#8C9291] self-stretch px-2 md:px-0 mt-[-5px]">
          {header.description}
        </p>
      </div>

      {/* BOXES SECTION */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-[24px] w-full max-w-[1800px] mx-auto items-stretch">
        {cards.map((card) => (
          <div key={card.id} className="relative h-full group">
            
            <div 
              className="absolute z-0 opacity-0 group-hover:opacity-48 group-active:opacity-48 transition-all duration-300" 
              style={{ 
                width: '120px', 
                height: '70px', 
                left: '-10px', 
                bottom: '-10px', 
                borderRadius: '20px 0 10px 0', 
                background: '#E7EAE9' 
              }} 
            />
            
            <div className="relative z-10 flex flex-col items-start gap-[20px] p-[20px] md:py-[28px] self-stretch rounded-[12px] h-full transition-all duration-300 border border-transparent bg-transparent hover:bg-white active:bg-white hover:shadow-[0_8px_24px_0_rgba(56,65,64,0.12)] active:shadow-[0_8px_24px_0_rgba(56,65,64,0.12)] hover:border-gray-50 active:border-gray-50">
              
              <div className="flex w-[56px] h-[56px] justify-center items-center gap-[10px] rounded-[12px] border border-[#FBCD61] shrink-0 bg-white md:bg-transparent">
                <Image src={card.icon} alt={card.title} width={24} height={24} />
              </div>

              <h5 className="font-['Lexend'] text-[22px] md:text-[24px] font-semibold tracking-[-0.8px] text-[#061210] self-stretch uppercase leading-normal">
                {card.title}
              </h5>

              <p className="font-['Open_Sans'] text-[14px] font-normal text-[#061210] self-stretch leading-normal line-clamp-5 lg:line-clamp-4 overflow-hidden text-ellipsis">
                {card.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* STATS SECTION */}
      <div className="flex flex-col md:flex-row w-full max-w-[1700px] border-t border-b border-[#E7EAE9] mt-[20px] md:mt-0 items-center justify-center">
        {stats.map((stat, index) => (
          <StatBox key={index} label={stat.label} value={stat.value} />
        ))}
      </div>
    </section>
  );
};

/* TypeScript Fix for StatBox */
const StatBox = ({ label, value }: { label: string; value: string }) => (
  <div className="flex flex-col h-[150px] md:h-[180px] lg:h-[200px] w-full md:flex-1 justify-center items-center gap-[8px] md:gap-[11px] self-stretch border-b md:border-b-0 md:border-r border-[#E7EAE9] last:border-none text-center px-2">
    <span className="font-['Lexend'] text-[14px] md:text-[15px] lg:text-[16px] font-normal leading-normal text-[#8C9291] uppercase">
      {label}
    </span>
    <h4 className="font-['Lexend'] text-[20px] md:text-[22px] lg:text-[24px] font-semibold tracking-[-0.8px] text-[#0E2824] leading-normal">
      {value}
    </h4>
  </div>
);

export default TestimonialSection;