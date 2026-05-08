// "use client";

// import React, { useState } from 'react';

// const FAQSection = () => {
//   // Accordion state - entha kelvi open-ah irukanum nu track panna
//   const [openIndex, setOpenIndex] = useState(0);

//   const faqData = [
//     {
//       question: "What features come with Designer Search?",
//       answer: "With the Job Board you have access to one job posting and you can easily swap out listings as many times as you need to. If you’d like to have multiple postings up at the same time, you are able to purchase multiple Job Board subscriptions."
//     },
//     {
//       question: "What features come with the Job Board?",
//       answer: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium."
//     },
//     {
//       question: "How many jobs can I post with the Job Board?",
//       answer: "Totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae."
//     },
//     {
//       question: "What comes with the Job Board and Designer Search bundle?",
//       answer: "Vitae dicta sunt explicabo lorem Ipsum is simply dummy text of the printing and typesetting."
//     },
//     {
//       question: "Is this a monthly subscription?",
//       answer: "Yes, it is a monthly subscription that you can cancel anytime."
//     },
//     {
//       question: "How do I make a purchase?",
//       answer: "You can make a purchase through our secure payment gateway using credit cards or digital wallets."
//     }
//   ];

//   return (
//     <section className="w-full flex flex-col items-center gap-[32px] self-stretch py-[80px] px-[20px] md:px-[100px] lg:px-[240px] bg-white">
      
//       {/* 1. TOP HEADER - Width: 764px */}
//       <div className="flex flex-col items-center text-center w-full max-w-[764px] mx-auto">
//         <h3 className="text-[#0E2824] text-[30px] font-[700] tracking-[-0.8px] leading-normal font-['Lexend']">
//           What our happy <span className="text-[#FAC03A]">client say</span>
//         </h3>
//         <p className="text-[#0E2824] text-[16px] font-[400] leading-[26px] mt-[8px] font-['Lexend']">
//           Several selected clients, who already believe in our service.
//         </p>
//       </div>

//       {/* 2. INTRO SECTION - Montserrat Font */}
//       <div className="flex flex-col items-start gap-[16px] self-stretch text-left">
//         <h4 className="text-[#061210] text-[24px] font-[500] leading-normal font-['Montserrat']">
//           You asked, we answered! ✋
//         </h4>
//         <p className="text-[#061210] text-[16px] font-[400] leading-normal font-['Montserrat'] self-stretch">
//           Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, 
//           totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae 
//           dicta sunt explicabo lorem Ipsum is simply dummy text of the printing and typesetting.
//         </p>
//       </div>

//       {/* 3. ACCORDION (FAQ) LIST */}
//       <div className="flex flex-col items-start self-stretch w-full">
//         {faqData.map((item, index) => (
//           <div 
//             key={index} 
//             className="w-full border-b border-[#061210]/10 py-[24px] cursor-pointer"
//             onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
//           >
//             {/* Question Header */}
//             <div className="flex justify-between items-center w-full gap-4">
//               <h5 className="flex-1 text-[#061210] text-[20px] font-[400] leading-normal font-['Lexend']">
//                 {item.question}
//               </h5>
              
//               {/* Arrow Icons (Replace with your downloaded SVGs) */}
//               <div className="shrink-0">
//                 {openIndex === index ? (
//                   <img src="/chevron-up.svg" alt="up" className="w-[24px] h-[24px]" />
//                 ) : (
//                   <img src="/chevron-down (1).svg" alt="down" className="w-[24px] h-[24px]" />
//                 )}
//               </div>
//             </div>

//             {/* Answer Content - Show only if open */}
//             {openIndex === index && (
//               <div className="mt-[16px] animate-fadeIn">
//                 <p className="text-[#061210] text-[14px] font-[400] leading-normal font-['Open_Sans'] opacity-80 max-w-[90%]">
//                   {item.answer}
//                 </p>
//               </div>
//             )}
//           </div>
//         ))}
//       </div>

//       {/* Custom CSS for Animation */}
//       <style jsx>{`
//         @keyframes fadeIn {
//           from { opacity: 0; transform: translateY(-5px); }
//           to { opacity: 1; transform: translateY(0); }
//         }
//         .animate-fadeIn {
//           animation: fadeIn 0.3s ease-out forwards;
//         }
//       `}</style>
//     </section>
//   );
// };

// export default FAQSection;



// "use client";

// import React, { useState } from 'react';

// const FAQSection = () => {
//   // Accordion state - entha kelvi open-ah irukanum nu track panna
//   const [openIndex, setOpenIndex] = useState(0);

//   const faqData = [
//     {
//       question: "What features come with Designer Search?",
//       answer: "With the Job Board you have access to one job posting and you can easily swap out listings as many times as you need to. If you’d like to have multiple postings up at the same time, you are able to purchase multiple Job Board subscriptions."
//     },
//     {
//       question: "What features come with the Job Board?",
//       answer: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium."
//     },
//     {
//       question: "How many jobs can I post with the Job Board?",
//       answer: "Totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae."
//     },
//     {
//       question: "What comes with the Job Board and Designer Search bundle?",
//       answer: "Vitae dicta sunt explicabo lorem Ipsum is simply dummy text of the printing and typesetting."
//     },
//     {
//       question: "Is this a monthly subscription?",
//       answer: "Yes, it is a monthly subscription that you can cancel anytime."
//     },
//     {
//       question: "How do I make a purchase?",
//       answer: "You can make a purchase through our secure payment gateway using credit cards or digital wallets."
//     }
//   ];

//   return (
//     <section className="w-full flex flex-col items-center gap-[32px] self-stretch py-[80px] px-[20px] md:px-[100px] lg:px-[240px] bg-white">
      
//       {/* 1. TOP HEADER - Width: 764px */}
//       <div className="flex flex-col items-center text-center w-full max-w-[764px] mx-auto">
//         <h3 className="text-[#0E2824] text-[30px] font-[700] tracking-[-0.8px] leading-normal font-['Lexend']">
//          Frequently asked <span className="text-[#FAC03A]">“questions” </span>
//         </h3>
//         {/* <p className="text-[#0E2824] text-[16px] font-[400] leading-[26px] mt-[8px] font-['Lexend']">
//           Several selected clients, who already believe in our service.
//         </p> */}
//       </div>

//       {/* 2. INTRO SECTION - Montserrat Font */}
//       {/* <div className="flex flex-col items-start gap-[16px] self-stretch text-left">
//         <h4 className="text-[#061210] text-[24px] font-[500] leading-normal font-['Montserrat']">
//           You asked, we answered! ✋
//         </h4>
//         <p className="text-[#061210] text-[16px] font-[400] leading-normal font-['Montserrat'] self-stretch">
//           Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, 
//           totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae 
//           dicta sunt explicabo lorem Ipsum is simply dummy text of the printing and typesetting.
//         </p>
//       </div> */}

//       {/* 3. ACCORDION (FAQ) LIST - Line (border-b) removed here */}
//       <div className="flex flex-col items-start self-stretch w-full gap-[8px]">
//         {faqData.map((item, index) => (
//           <div 
//             key={index} 
//             className="w-full py-[12px] cursor-pointer"
//             onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
//           >
//             {/* Question Header */}
//             <div className="flex justify-between items-center w-full gap-4">
//               <h5 className="flex-1 text-[#061210] text-[20px] font-[400] leading-normal font-['Lexend']">
//                 {item.question}
//               </h5>
              
//               {/* Arrow Icons */}
//               <div className="shrink-0">
//                 {openIndex === index ? (
//                   <img src="/chevron-up.svg" alt="up" className="w-[24px] h-[24px]" />
//                 ) : (
//                   <img src="/chevron-down (1).svg" alt="down" className="w-[24px] h-[24px]" />
//                 )}
//               </div>
//             </div>

//             {/* Answer Content - Show only if open */}
//             {openIndex === index && (
//               <div className="mt-[16px] animate-fadeIn">
//                 <p className="text-[#061210] text-[14px] font-[400] leading-normal font-['Open_Sans'] opacity-80 max-w-[90%]">
//                   {item.answer}
//                 </p>
//               </div>
//             )}
//           </div>
//         ))}
//       </div>

//       {/* Custom CSS for Animation */}
//       <style jsx>{`
//         @keyframes fadeIn {
//           from { opacity: 0; transform: translateY(-5px); }
//           to { opacity: 1; transform: translateY(0); }
//         }
//         .animate-fadeIn {
//           animation: fadeIn 0.3s ease-out forwards;
//         }
//       `}</style>
//     </section>
//   );
// };

// export default FAQSection;



// "use client";

// import React, { useState } from 'react';

// const FAQSection = () => {
//   // Accordion state - entha kelvi open-ah irukanum nu track panna
//   const [openIndex, setOpenIndex] = useState(0);

//   const faqData = [
//     {
//       question: "What features come with Designer Search?",
//       answer: "With the Job Board you have access to one job posting and you can easily swap out listings as many times as you need to. If you’d like to have multiple postings up at the same time, you are able to purchase multiple Job Board subscriptions."
//     },
//     {
//       question: "What features come with the Job Board?",
//       answer: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium."
//     },
//     {
//       question: "How many jobs can I post with the Job Board?",
//       answer: "Totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae."
//     },
//     {
//       question: "What comes with the Job Board and Designer Search bundle?",
//       answer: "Vitae dicta sunt explicabo lorem Ipsum is simply dummy text of the printing and typesetting."
//     },
//     {
//       question: "Is this a monthly subscription?",
//       answer: "Yes, it is a monthly subscription that you can cancel anytime."
//     },
//     {
//       question: "How do I make a purchase?",
//       answer: "You can make a purchase through our secure payment gateway using credit cards or digital wallets."
//     }
//   ];

//   return (
//     <section className="w-full flex flex-col items-center gap-[32px] self-stretch py-[80px] px-[20px] md:px-[100px] lg:px-[240px] bg-white">
      
//       {/* 1. TOP HEADER - Width: 764px */}
//       <div className="flex flex-col items-center text-center w-full max-w-[764px] mx-auto">
//         <h3 className="text-[#0E2824] text-[30px] font-[700] tracking-[-0.8px] leading-[40px] font-['Lexend']">
//           Frequently asked  <span className="text-[#FAC03A]">“questions”</span>
//         </h3>
//         {/* <p className="text-[#0E2824] text-[16px] font-[400] leading-[26px] mt-[8px] font-['Lexend']">
//           Several selected clients, who already believe in our service.
//         </p> */}
//       </div>

//       {/* 2. INTRO SECTION - Montserrat Font */}
//       {/* <div className="flex flex-col items-start gap-[16px] self-stretch text-left">
//         <h4 className="text-[#061210] text-[24px] font-[500] leading-normal font-['Montserrat']">
//           You asked, we answered! ✋
//         </h4>
//         <p className="text-[#061210] text-[16px] font-[400] leading-normal font-['Montserrat'] self-stretch">
//           Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, 
//           totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae 
//           dicta sunt explicabo lorem Ipsum is simply dummy text of the printing and typesetting.
//         </p>
//       </div> */}

//       {/* 3. ACCORDION (FAQ) LIST - Line (border-b) removed here */}
//       <div className="flex flex-col items-start self-stretch w-full gap-[8px]">
//         {faqData.map((item, index) => (
//           <div 
//             key={index} 
//             className="w-full py-[12px] cursor-pointer"
//             onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
//           >
//             {/* Question Header */}
//             <div className="flex justify-between items-center w-full gap-4">
//               <h5 className="flex-1 text-[#061210] text-[20px] font-[400] leading-normal font-['Lexend']">
//                 {item.question}
//               </h5>
              
//               {/* Arrow Icons */}
//               <div className="shrink-0">
//                 {openIndex === index ? (
//                   <img src="/chevron-up.svg" alt="up" className="w-[24px] h-[24px]" />
//                 ) : (
//                   <img src="/chevron-down (1).svg" alt="down" className="w-[24px] h-[24px]" />
//                 )}
//               </div>
//             </div>

//             {/* Answer Content - Show only if open */}
//             {openIndex === index && (
//               <div className="mt-[16px] animate-fadeIn">
//                 <p className="text-[#061210] text-[14px] font-[400] leading-normal font-['Open_Sans'] opacity-80 max-w-[90%]">
//                   {item.answer}
//                 </p>
//               </div>
//             )}
//           </div>
//         ))}
//       </div>

//       {/* Custom CSS for Animation */}
//       <style jsx>{`
//         @keyframes fadeIn {
//           from { opacity: 0; transform: translateY(-5px); }
//           to { opacity: 1; transform: translateY(0); }
//         }
//         .animate-fadeIn {
//           animation: fadeIn 0.3s ease-out forwards;
//         }
//       `}</style>
//     </section>
//   );
// };

// export default FAQSection;


"use client";

import React, { useState } from 'react';
import siteData from '../data/siteData.json';

const FAQSection = () => {
  // Accordion state
  const [openIndex, setOpenIndex] = useState<number>(0);
  
  const { header, items } = siteData.faqSection;

  return (
<section className="w-full flex flex-col items-center gap-[32px] self-stretch py-[60px] md:py-[80px] px-[20px] md:px-[60px] lg:px-[80px] xl:px-[100px] bg-white">      
      {/* 1. TOP HEADER */}
      <div className="flex flex-col items-center text-center w-full max-w-[764px] mx-auto">
        <h3 className="text-[#0E2824] text-[30px] font-[700] tracking-[-0.8px] leading-[40px] font-['Lexend']">
          {header.title} <span className="text-[#FAC03A]">{header.highlight}</span>
        </h3>
      </div>

      {/* 2. ACCORDION (FAQ) LIST */}
            <div className="flex flex-col items-start self-stretch w-full max-w-[1800px] mx-auto gap-[8px]">
  {items.map((item, index) => (
    <div 
      key={index} 
      className="w-full py-[16px] cursor-pointer" // இங்கே இருந்த border-b நீக்கப்பட்டுவிட்டது
      onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
    >
      {/* Question Header */}
      <div className="flex justify-between items-center w-full gap-4">
        <h5 className="flex-1 text-[#061210] text-[18px] md:text-[20px] font-[400] leading-normal font-['Lexend']">
          {item.question}
        </h5>
        
        <div className="shrink-0 transition-transform duration-300">
          {openIndex === index ? (
            <img src="/chevron-up.svg" alt="up" className="w-[24px] h-[24px]" />
          ) : (
            <img src="/chevron-down (1).svg" alt="down" className="w-[24px] h-[24px]" />
          )}
        </div>
      </div>

      {/* Answer Content */}
      {openIndex === index && (
        <div className="mt-[16px] animate-fadeIn">
          <p className="text-[#061210] text-[14px] md:text-[15px] font-[400] leading-relaxed font-['Open_Sans'] opacity-80 max-w-[95%]">
            {item.answer}
          </p>
        </div>
      )}
    </div>
  ))}
</div>
      {/* Custom CSS for Animation */}
      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.4s ease-out forwards;
        }
      `}</style>
    </section>
  );
};

export default FAQSection;