"use client";

import React from "react";
import svgPaths from "@/lib/svg-paths";

const imgImage794 = "/assets/01131b44f12e04e021c9bc26bb3fd2b4d98082ad.png";
const imgImages = "/assets/112df36985332dae79fb5373293dcbded0f6dd99.png";
const imgImages1 = "/assets/7cc5222a2ec1f8340316cd24de9f354985244a84.png";
const imgImages2 = "/assets/e0c96448a0013b934db27bbe9a2cd38087191c9c.png";
const imgImages3 = "/assets/3e419c5486572c6aac8ce5103f34116f34237a57.png";
const imgImages4 = "/assets/5ee59432778e0bb49155b8298735553a309266c1.png";
const imgImages5 = "/assets/780a15be37d97dd46c2d04ff1fcc636eefa8b5d9.png";
const imgImages6 = "/assets/9347756ccb99db58b7254dc4be893259b82b1c22.png";
const imgImages7 = "/assets/b6b92f9a6dd9f91b428401384f53a1401007322c.png";
const imgImages8 = "/assets/104ace1f2b3c52da084bf09809a901161840ffcc.png";

interface Episode {
  id: number;
  title: string;
  guest: string;
  description: string;
  duration: string;
  date: string;
  thumbnail: string;
  youtubeId: string;
}

const episodes: Episode[] = [
  {
    id: 1,
    title: "Communication Lessons from Jayden (Account Manager @ Pearl Lemon)",
    guest: "101 Views",
    description:
      "In this episode, Iâ€™m joined by Jayden, an Account Manager at @PearlLemonOfficial. We talked about the communication principles that really make a difference in client relationships, how those same skills carry into everyday life, and what sheâ€™s learned so far about building trust, managing expectations, and navigating challenges in her role. If you work with clients or just want to sharpen how you communicate with people, this conversation is packed with insights you can use right away.",
    duration: "26:31",
    date: "Aug 16, 2025",
    thumbnail: "https://img.youtube.com/vi/MOMrolTvsJs/maxresdefault.jpg",
    youtubeId: "MOMrolTvsJs",
  },
  {
    id: 2,
    title: "From Stuttering to a Native Speaker in English",
    guest: "254 Views",
    description:
      "In this episode, Anirban and Devajit share their experience with improving English in a way so that it becomes a natural part of your life rather than something that youâ€™d be chasing relentlessly without reaching any conclusion. They discuss practical strategies that you can leverage from today rather than the cliche that youâ€™re been hearing all the time. You can subscribe to the Outliers Podcast to view more content like this.",
    duration: "27:57",
    date: "Mar 31, 2025",
    thumbnail: "https://img.youtube.com/vi/xyYKjHRljLM/maxresdefault.jpg",
    youtubeId: "xyYKjHRljLM",
  },
  {
    id: 3,
    title: "How DEBATING Can Help You Think Better",
    guest: "334 Views",
    description:
      "In this episode, I sit down with Sanjida Mariam Abonty, the Joint Secretary of a debate club, to talk about her journey in building confidence and finding her voice in a society where speaking upâ€”especially for girlsâ€”can be challenging. Sanjida shares how she overcame self-doubt, embraced debating, and grew into a strong, outspoken individual. We discuss the power of communication, the role of debating in personal growth, and how anyone can become more confident in expressing their opinions. Tune in if you want to improve your public appearance. And donâ€™t forget to subscribe for more inspiring conversations!",
    duration: "29:32",
    date: "Feb 17, 2025",
    thumbnail: "https://img.youtube.com/vi/EeNe3lZx9zo/maxresdefault.jpg",
    youtubeId: "EeNe3lZx9zo",
  },
  {
    id: 4,
    title: "How to Manage Your Time Effectively : Practical guidelines on Productivity",
    guest: "Anirban Biswas and Devajit Mutsuddy",
    description:
      "In this episode, Anirban Biswas and Devajit Mutsuddy, who both founded NoteRoom, which is an online education-based collaborative platform for students, share practical ways to manage time, organize work, and reduce stress through realistic planning methods.",
    duration: "44:40",
    date: "Feb 9, 2025",
    thumbnail: "https://img.youtube.com/vi/20rcmdglOYE/maxresdefault.jpg",
    youtubeId: "20rcmdglOYE",
  },
  {
    id: 5,
    title: "Step Out of The SSC/HSC Competition",
    guest: "Anirban and Devajit",
    description:
      "In this episode, hosts Anirban Biswas and Devajit Mutsuddy have an honest and insightful discussion about the highly competitive environment in Bangladesh, sharing personal experiences and practical strategies for staying sane and motivated.",
    duration: "31:53",
    date: "Jan 24, 2025",
    thumbnail: "https://img.youtube.com/vi/NdqPg_wPYyA/maxresdefault.jpg",
    youtubeId: "NdqPg_wPYyA",
  },
  {
    id: 6,
    title: "Breaking Bad Habits : How to get out of the rut",
    guest: "Anirban and Devajit",
    description:
      "Join hosts Devajit and Anirban as they tackle the challenge of breaking bad habits, dive into the science of habit formation, and share actionable strategies to reprogram unproductive routines.",
    duration: "41:57",
    date: "Jan 15, 2025",
    thumbnail: "https://img.youtube.com/vi/cmNdkf4KuQc/maxresdefault.jpg",
    youtubeId: "cmNdkf4KuQc",
  },
  {
    id: 7,
    title: "Foundations of Mind: Building Blocks for a Stronger You",
    guest: "Anirban and Devajit",
    description:
      "Foundations of Mind dives deep into the principles and values that shape who we are and how we navigate life, breaking down the habits and mindsets that have helped the hosts grow and build meaningful lives.",
    duration: "1:04:31",
    date: "Jan 9, 2025",
    thumbnail: "https://img.youtube.com/vi/9ElKavwDDl0/maxresdefault.jpg",
    youtubeId: "9ElKavwDDl0",
  },
];

function Shadow() {
  return (
    <div className="absolute h-[8069px] left-[-704px] top-[-361px] w-[3082px]" data-name="Shadow">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 3082 8069">
        <g id="Shadow">
          <circle cx="2335" cy="747" fill="url(#paint0_radial_1_209)" id="Ellipse 1" opacity="0.05" r="747" />
          <circle cx="913.5" cy="2466.5" fill="url(#paint1_radial_1_209)" id="Ellipse 2" opacity="0.05" r="913.5" />
          <circle cx="1886.5" cy="4446.5" fill="url(#paint2_radial_1_209)" id="Ellipse 3" opacity="0.05" r="913.5" />
          <circle cx="1630.5" cy="7155.5" fill="url(#paint3_radial_1_209)" id="Ellipse 4" opacity="0.05" r="913.5" />
        </g>
        <defs>
          <radialGradient cx="0" cy="0" gradientTransform="translate(2335 747) rotate(90) scale(747)" gradientUnits="userSpaceOnUse" id="paint0_radial_1_209" r="1">
            <stop stopColor="#F45F35" />
            <stop offset="1" stopColor="#F45F35" stopOpacity="0" />
          </radialGradient>
          <radialGradient cx="0" cy="0" gradientTransform="translate(913.5 2466.5) rotate(90) scale(913.5)" gradientUnits="userSpaceOnUse" id="paint1_radial_1_209" r="1">
            <stop stopColor="#FFD926" />
            <stop offset="1" stopColor="#F45F35" stopOpacity="0" />
          </radialGradient>
          <radialGradient cx="0" cy="0" gradientTransform="translate(1886.5 4446.5) rotate(90) scale(913.5)" gradientUnits="userSpaceOnUse" id="paint2_radial_1_209" r="1">
            <stop stopColor="#F45F35" />
            <stop offset="1" stopColor="#F45F35" stopOpacity="0" />
          </radialGradient>
          <radialGradient cx="0" cy="0" gradientTransform="translate(1630.5 7155.5) rotate(90) scale(913.5)" gradientUnits="userSpaceOnUse" id="paint3_radial_1_209" r="1">
            <stop stopColor="#F45F35" />
            <stop offset="1" stopColor="#F45F35" stopOpacity="0" />
          </radialGradient>
        </defs>
      </svg>
    </div>
  );
}

function Frame8() {
  return (
    <div className="content-stretch flex gap-[11.609px] items-center justify-center relative shrink-0">
      <div className="h-[57.002px] relative shrink-0 w-[55.716px]" data-name="image 794">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage794} />
      </div>
      <p className="capitalize font-['Poppins:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#ffd926] text-[39.472px] text-center">Outliers Show</p>
    </div>
  );
}

function Group4() {
  return (
    <div className="flex flex-col">
      <p className="font-['Poppins:Medium',sans-serif] text-[#e2e2e2] text-[20px] mb-[20px]">Menu</p>
      <div className="flex flex-col gap-[12px]">
        <a href="#" className="font-['Poppins:Regular',sans-serif] text-[#e2e2e2] text-[16px] opacity-70 hover:opacity-100 hover:text-[#ffd926] transition-colors">About Us</a>
        <a href="#" className="font-['Poppins:Regular',sans-serif] text-[#e2e2e2] text-[16px] opacity-70 hover:opacity-100 hover:text-[#ffd926] transition-colors">Services</a>
        <a href="#" className="font-['Poppins:Regular',sans-serif] text-[#e2e2e2] text-[16px] opacity-70 hover:opacity-100 hover:text-[#ffd926] transition-colors">Why Choose</a>
        <a href="#" className="font-['Poppins:Regular',sans-serif] text-[#e2e2e2] text-[16px] opacity-70 hover:opacity-100 hover:text-[#ffd926] transition-colors">Portfolio</a>
        <a href="#" className="font-['Poppins:Regular',sans-serif] text-[#e2e2e2] text-[16px] opacity-70 hover:opacity-100 hover:text-[#ffd926] transition-colors">Blog</a>
      </div>
    </div>
  );
}

function Group3() {
  return (
    <div className="flex flex-col">
      <p className="font-['Poppins:Medium',sans-serif] text-[#e2e2e2] text-[20px] mb-[20px]">Contact</p>
      <div className="flex flex-col gap-[12px]">
        <p className="font-['Poppins:Regular',sans-serif] text-[#e2e2e2] text-[16px] opacity-70">Jl. Lorem Ipsum, City, Location</p>
        <a href="tel:+1234567890" className="font-['Poppins:Regular',sans-serif] text-[#e2e2e2] text-[16px] opacity-70 hover:opacity-100 hover:text-[#ffd926] transition-colors">+ 123 456 7890</a>
        <a href="mailto:support@regcre.com" className="font-['Poppins:Regular',sans-serif] text-[#e2e2e2] text-[16px] opacity-70 hover:opacity-100 hover:text-[#ffd926] transition-colors">support@regcre.com</a>
      </div>
    </div>
  );
}

function Frame6() {
  return (
    <div className="flex gap-[120px] items-start">
      <Group4 />
      <Group3 />
    </div>
  );
}

function Frame44() {
  return (
    <div className="absolute content-stretch flex gap-[421px] h-[300.074px] items-start left-[205px] pb-[38.719px] top-[4610.75px] w-[1510px]">
      <div aria-hidden="true" className="absolute border-b-[0.968px] border-solid border-white inset-0 pointer-events-none" />
      <Frame8 />
      <Frame6 />
    </div>
  );
}

function Frame45() {
  return (
    <div className="flex items-center gap-[40px]">
      <a href="#" className="font-['Poppins:Regular',sans-serif] text-[#e2e2e2] text-[16px] hover:text-[#ffd926] transition-colors cursor-pointer">Home</a>
      <a href="#" className="font-['Poppins:Regular',sans-serif] text-[#e2e2e2] text-[16px] hover:text-[#ffd926] transition-colors cursor-pointer">Discover</a>
      <a href="#" className="font-['Poppins:Regular',sans-serif] text-[#e2e2e2] text-[16px] hover:text-[#ffd926] transition-colors cursor-pointer">About Us</a>
      <a href="#" className="font-['Poppins:Regular',sans-serif] text-[#e2e2e2] text-[16px] hover:text-[#ffd926] transition-colors cursor-pointer">Features</a>
      <a href="#" className="font-['Poppins:Regular',sans-serif] text-[#e2e2e2] text-[16px] hover:text-[#ffd926] transition-colors cursor-pointer">Community</a>
    </div>
  );
}

function Frame46() {
  return (
    <div className="absolute capitalize content-stretch flex font-['Poppins:Regular',sans-serif] gap-[424.943px] h-[29.039px] items-center leading-[normal] left-[205px] not-italic text-[#e2e2e2] text-[19.36px] top-[4959.23px] w-[1461.649px]">
      <p className="relative shrink-0">Copyright © 2026 Outliers Show</p>
      <Frame45 />
    </div>
  );
}

function Footer() {
  return (
    <div className="absolute left-[205px] top-[5200px] w-[1461.649px]" data-name="Footer">
      {/* Main Footer Content */}
      <div className="relative bg-gradient-to-b from-[#1a1a1a] to-[#0f0f0f] rounded-[14.52px] p-[60px] border border-[#2a2a2a]">
        {/* CTA Section */}
        <div className="text-center mb-[50px]">
          <p className="font-['Poppins:Regular',sans-serif] leading-[1.2] text-[#e2e2e2] text-[36px] mb-[20px]">
            Join Thousands of Creators on Outliers Show
          </p>
        </div>
        
        {/* Footer Content */}
        <div className="flex items-start justify-between pb-[40px] mb-[40px] border-b border-[#2a2a2a]">
          <Frame8 />
          <Frame6 />
        </div>
        
        {/* Bottom Section */}
        <div className="flex items-center justify-between">
          <p className="font-['Poppins:Regular',sans-serif] text-[#e2e2e2] text-[16px] opacity-70">
            Copyright Â© 2026 Outliers Show
          </p>
          <Frame45 />
        </div>
      </div>
    </div>
  );
}

function Frame13() {
  return (
    <div className="bg-[#ffd926] hover:bg-[#f2c300] transition-colors content-stretch flex h-[55px] items-center justify-center p-[10px] relative rounded-[100px] shrink-0 w-[212px] cursor-pointer">
      <a
        href="https://youtube.com/playlist?list=PLl0IODXQEKYUBsBGLzh5T2DByYUvFBkoF&si=VWWBOU_GMukqSEiX"
        target="_blank"
        rel="noopener noreferrer"
        className="font-['Poppins:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[20px] text-black no-underline"
      >
        Join Now
      </a>
    </div>
  );
}

function ArrowOutward() {
  return (
    <div className="relative shrink-0 size-[29.455px]" data-name="arrow_outward">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 29.4545 29.4545">
        <g id="arrow_outward">
          <mask height="30" id="mask0_1_223" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="30" x="0" y="0">
            <rect fill="var(--fill-0, #D9D9D9)" height="29.4545" id="Bounding box" width="29.4545" />
          </mask>
          <g mask="url(#mask0_1_223)">
            <path d={svgPaths.p26eb8b00} fill="var(--fill-0, black)" id="arrow_outward_2" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Frame14() {
  return (
    <div className="bg-[#ffd926] content-stretch flex items-center p-[12.273px] relative rounded-[100px] shrink-0">
      <ArrowOutward />
    </div>
  );
}

function Frame43() {
  return (
    <div className="absolute content-stretch flex items-center left-[1449px] top-[4915px]">
      <Frame13 />
      <Frame14 />
    </div>
  );
}

function Frame() {
  return (
    <div className="flex items-center justify-between pb-[5px] pt-[5px] relative w-full border-b border-[#e2e2e2]">
      <p className="font-['Poppins:Regular',sans-serif] leading-[normal] not-italic text-[#e2e2e2] text-[22px]">01.</p>
      <p className="font-['Poppins:Regular',sans-serif] leading-[normal] not-italic text-[#e2e2e2] text-[23px]">What Does The HR See In Your CV</p>
    </div>
  );
}

function Frame1() {
  return (
    <div className="flex items-center justify-between pb-[5px] pt-[5px] relative w-full border-b border-[#e2e2e2]">
      <p className="font-['Poppins:Regular',sans-serif] leading-[normal] not-italic text-[#e2e2e2] text-[23px]">Logical Fallacies And Debating</p>
      <p className="font-['Poppins:Regular',sans-serif] leading-[normal] not-italic text-[#e2e2e2] text-[22px]">02.</p>
    </div>
  );
}

function Frame2() {
  return (
    <div className="flex items-center justify-between pb-[5px] pt-[5px] relative w-full border-b border-[#e2e2e2]">
      <p className="font-['Poppins:Regular',sans-serif] leading-[normal] not-italic text-[#e2e2e2] text-[22px]">03.</p>
      <p className="font-['Poppins:Regular',sans-serif] leading-[normal] not-italic text-[#e2e2e2] text-[23px]">Are You Too Conscious?</p>
    </div>
  );
}

function Frame4() {
  return (
    <div className="flex items-center justify-between pb-[5px] pt-[5px] relative w-full border-b border-[#e2e2e2]">
      <p className="font-['Poppins:Regular',sans-serif] leading-[normal] not-italic text-[#e2e2e2] text-[23px]">What Really Is Education?</p>
      <p className="font-['Poppins:Regular',sans-serif] leading-[normal] not-italic text-[#e2e2e2] text-[22px]">04.</p>
    </div>
  );
}

function Frame3() {
  return (
    <div className="absolute content-stretch flex flex-col h-[334px] items-start justify-between left-[1160px] top-[4410px] w-[546px]">
      <Frame />
      <Frame1 />
      <Frame2 />
      <Frame4 />
    </div>
  );
}

function Community() {
  return (
    <div className="absolute contents left-[205px] top-[4410px]" data-name="Community">
      <p className="absolute font-['Poppins:Regular',sans-serif] leading-[normal] left-[752px] not-italic text-[#e2e2e2] text-[64px] top-[4840px] w-[594px] whitespace-pre-wrap">Your Next Favorite Episode Is Here</p>
      <div className="absolute bg-[#d9d9d9] h-[571px] left-[205px] rounded-[10px] top-[4410px] w-[470px]" data-name="Images" />
      <div className="absolute bg-[#d9d9d9] h-[334px] left-[752px] rounded-[10px] top-[4410px] w-[340px]" data-name="Images" />
      <Frame43 />
      <Frame3 />
    </div>
  );
}

function Frame15() {
  return (
    <div className="bg-[#ffd926] hover:bg-[#f2c300] transition-colors content-stretch flex h-[55px] items-center justify-center p-[10px] relative rounded-[100px] shrink-0 w-[212px] cursor-pointer">
      <a
        href="https://youtube.com/playlist?list=PLl0IODXQEKYUBsBGLzh5T2DByYUvFBkoF&si=VWWBOU_GMukqSEiX"
        target="_blank"
        rel="noopener noreferrer"
        className="font-['Poppins:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[20px] text-black no-underline"
      >
        Join Now
      </a>
    </div>
  );
}

function ArrowOutward1() {
  return (
    <div className="relative shrink-0 size-[29.455px]" data-name="arrow_outward">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 29.4545 29.4545">
        <g id="arrow_outward">
          <mask height="30" id="mask0_1_223" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="30" x="0" y="0">
            <rect fill="var(--fill-0, #D9D9D9)" height="29.4545" id="Bounding box" width="29.4545" />
          </mask>
          <g mask="url(#mask0_1_223)">
            <path d={svgPaths.p26eb8b00} fill="var(--fill-0, black)" id="arrow_outward_2" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Frame16() {
  return (
    <div className="bg-[#ffd926] content-stretch flex items-center p-[12.273px] relative rounded-[100px] shrink-0">
      <ArrowOutward1 />
    </div>
  );
}

function Frame30() {
  return (
    <div className="absolute content-stretch flex items-center left-[1449px] top-[3330px]">
      <Frame15 />
      <Frame16 />
    </div>
  );
}

function OurPodcast() {
  return (
    <div className="absolute contents left-[205px] top-[3242px]" data-name="Our Podcast">
      <Frame30 />
      <p className="absolute font-['Poppins:Regular',sans-serif] leading-[normal] left-[205px] not-italic text-[#e2e2e2] text-[64px] top-[3242px] w-[638px] whitespace-pre-wrap">Discover Stories Worth Listening To</p>
      <div className="absolute flex h-[552.149px] items-center justify-center left-[725px] top-[3575px] w-[471.275px]" style={{ "--transform-inner-width": "1184.796875", "--transform-inner-height": "21.59375" } as React.CSSProperties}>
        <div className="flex-none rotate-[7.29deg]">
          <div className="h-[504.133px] relative rounded-[15px] w-[410.646px]" data-name="Images">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[15px] size-full" src={imgImages} />
          </div>
        </div>
      </div>
      <div className="absolute bg-[#d9d9d9] h-[262px] left-[1245px] rounded-[15px] top-[3865px] w-[223px]" data-name="Images" />
      <div className="absolute h-[270px] left-[440px] rounded-[15px] top-[3603px] w-[230px] overflow-hidden" data-name="Images">
        <img alt="" className="w-full h-full object-cover object-right rounded-[15px]" src={imgImages1} />
      </div>
      <div className="absolute bg-[#d9d9d9] h-[262px] left-[1496px] rounded-[15px] top-[3865px] w-[219px]" data-name="Images" />
      <div className="absolute h-[270px] left-[200px] rounded-[15px] top-[3603px] w-[220px] overflow-hidden" data-name="Images">
        <img alt="" className="w-full h-full object-cover object-right rounded-[15px]" src={imgImages2} />
      </div>
      <p className="absolute font-['Poppins:Regular',sans-serif] leading-[30px] left-[1246px] not-italic opacity-80 text-[#e2e2e2] text-[18px] top-[3733px] w-[469px] whitespace-pre-wrap">Sharing bits and bobs into how people are navigating through their professional and personal life</p>
      <p className="absolute font-['Poppins:Regular',sans-serif] leading-[30px] left-[205px] not-italic opacity-80 text-[#e2e2e2] text-[18px] top-[3910px] w-[469px] whitespace-pre-wrap">Working on startups while working remotely in freelance agencies</p>
      <p className="absolute font-['Poppins:Regular',sans-serif] leading-[normal] left-[1246px] not-italic text-[#ffd926] text-[24px] top-[3655px] w-[469px] whitespace-pre-wrap">How people have reached where they are today</p>
    </div>
  );
}

function Group() {
  return (
    <div className="relative shrink-0 top-[5px] right-[10px] size-[26px]">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 26 26">
        <g id="Group 1">
          <circle cx="13" cy="13" id="Ellipse 5" r="12.5" stroke="var(--stroke-0, #E2E2E2)" />
          <path d={svgPaths.p38916200} fill="var(--fill-0, #E2E2E2)" id="Polygon 1" />
        </g>
      </svg>
    </div>
  );
}

// Top text overlay for first card
function Frame19({ episode }: { episode: Episode }) {
  return (
    <div className="content-stretch flex items-start justify-between relative shrink-0 w-full">
      <p className="font-['Poppins:Regular',sans-serif] text-[20px] leading-snug not-italic text-[#ffd926] pr-4">
        {episode.title}
      </p>
      <Group />
    </div>
  );
}

function Frame20({ episode }: { episode: Episode }) {
  return (
    <div className="mt-[4px] content-stretch flex items-center justify-between font-['Poppins:Regular',sans-serif] leading-[normal] not-italic shrink-0 text-[#e2e2e2] text-[16px] w-full">
      <p className="truncate">{episode.guest}</p>
      <p className="shrink-0 text-right mr-[10px]">{episode.duration}</p>
    </div>
  );
}

function Frame21({ episode }: { episode: Episode }) {
  return (
    <div className="absolute content-stretch flex flex-col gap-[8px] items-start left-[20px] top-[313px] w-[498px]">
      <Frame19 episode={episode} />
      <Frame20 episode={episode} />
    </div>
  );
}

function Frame47() {
  const episode = episodes[0];
  return (
    <a
      href={`https://www.youtube.com/watch?v=${episode.youtubeId}`}
      target="_blank"
      rel="noopener noreferrer"
      className="h-[417px] relative shrink-0 w-[518px]"
    >
      <div className="absolute bg-[#1d1b18] h-[417px] left-0 rounded-[15px] top-0 w-[517px]" />
      <div className="absolute h-[290px] left-0 rounded-tl-[15px] rounded-tr-[15px] top-0 w-[518px]" data-name="Images">
        <img
          alt={episode.title}
          className="absolute inset-0 max-w-none object-contain pointer-events-none rounded-tl-[15px] rounded-tr-[15px] size-full"
          src={episode.thumbnail}
        />
      </div>
      <Frame21 episode={episode} />
    </a>
  );
}

function Group1() {
  return (
    <div className="relative shrink-0 top-[5px] right-[10px] size-[26px]">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 26 26">
        <g id="Group 1">
          <circle cx="13" cy="13" id="Ellipse 5" r="12.5" stroke="var(--stroke-0, #E2E2E2)" />
          <path d={svgPaths.p38916200} fill="var(--fill-0, #E2E2E2)" id="Polygon 1" />
        </g>
      </svg>
    </div>
  );
}

// Second card overlay â€“ same layout, uses Group1
function Frame23({ episode }: { episode: Episode }) {
  return (
    <div className="content-stretch flex items-start justify-between relative shrink-0 w-full">
      <p className="font-['Poppins:Regular',sans-serif] text-[20px] leading-snug not-italic text-[#ffd926] pr-4">
        {episode.title}
      </p>
      <Group1 />
    </div>
  );
}

function Frame24({ episode }: { episode: Episode }) {
  return (
    <div className="mt-[30px] content-stretch flex items-center justify-between font-['Poppins:Regular',sans-serif] leading-[normal] not-italic shrink-0 text-[#e2e2e2] text-[16px] w-full">
      <p className="truncate">{episode.guest}</p>
      <p className="shrink-0 text-right mr-[10px]">{episode.duration}</p>
    </div>
  );
}

function Frame22({ episode }: { episode: Episode }) {
  return (
    <div className="absolute content-stretch flex flex-col gap-[8px] items-start left-[20px] top-[313px] w-[498px]">
      <Frame23 episode={episode} />
      <Frame24 episode={episode} />
    </div>
  );
}

function Frame48() {
  const episode = episodes[1];
  return (
    <a
      href={`https://www.youtube.com/watch?v=${episode.youtubeId}`}
      target="_blank"
      rel="noopener noreferrer"
      className="h-[417px] relative shrink-0 w-[518px]"
    >
      <div className="absolute bg-[#1d1b18] h-[417px] left-0 rounded-[15px] top-0 w-[517px]" />
      <div className="absolute h-[290px] left-0 rounded-tl-[15px] rounded-tr-[15px] top-0 w-[518px]" data-name="Images">
        <img
          alt={episode.title}
          className="absolute inset-0 max-w-none object-contain pointer-events-none rounded-tl-[15px] rounded-tr-[15px] size-full"
          src={episode.thumbnail}
        />
      </div>
      <Frame22 episode={episode} />
    </a>
  );
}

function Group2() {
  return (
    <div className="relative shrink-0 top-[5px] right-[10px] size-[26px]">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 26 26">
        <g id="Group 1">
          <circle cx="13" cy="13" id="Ellipse 5" r="12.5" stroke="var(--stroke-0, #E2E2E2)" />
          <path d={svgPaths.p38916200} fill="var(--fill-0, #E2E2E2)" id="Polygon 1" />
        </g>
      </svg>
    </div>
  );
}

// Third card overlay â€“ same layout, uses Group2
function Frame26({ episode }: { episode: Episode }) {
  return (
    <div className="content-stretch flex items-start justify-between relative shrink-0 w-full">
      <p className="font-['Poppins:Regular',sans-serif] text-[20px] leading-snug not-italic text-[#ffd926] pr-4">
        {episode.title}
      </p>
      <Group2 />
    </div>
  );
}

function Frame27({ episode }: { episode: Episode }) {
  return (
    <div className="mt-[30px] content-stretch flex items-center justify-between font-['Poppins:Regular',sans-serif] leading-[normal] not-italic shrink-0 text-[#e2e2e2] text-[16px] w-full">
      <p className="truncate">{episode.guest}</p>
      <p className="shrink-0 text-right mr-[10px]">{episode.duration}</p>
    </div>
  );
}

function Frame25({ episode }: { episode: Episode }) {
  return (
    <div className="absolute content-stretch flex flex-col gap-[8px] items-start left-[20px] top-[313px] w-[498px]">
      <Frame26 episode={episode} />
      <Frame27 episode={episode} />
    </div>
  );
}

function Frame50() {
  const episode = episodes[2];
  return (
    <a
      href={`https://www.youtube.com/watch?v=${episode.youtubeId}`}
      target="_blank"
      rel="noopener noreferrer"
      className="h-[417px] relative shrink-0 w-[518px]"
    >
      <div className="absolute bg-[#1d1b18] h-[417px] left-0 rounded-[15px] top-0 w-[517px]" />
      <div className="absolute h-[290px] left-0 rounded-tl-[15px] rounded-tr-[15px] top-0 w-[518px]" data-name="Images">
        <img
          alt={episode.title}
          className="absolute inset-0 max-w-none object-contain pointer-events-none rounded-tl-[15px] rounded-tr-[15px] size-full"
          src={episode.thumbnail}
        />
      </div>
      <Frame25 episode={episode} />
    </a>
  );
}

// Episode 4 components
function Group7() {
  return (
    <div className="relative shrink-0 top-[5px] right-[10px] size-[26px]">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 26 26">
        <g id="Group 1">
          <circle cx="13" cy="13" id="Ellipse 5" r="12.5" stroke="var(--stroke-0, #E2E2E2)" />
          <path d={svgPaths.p38916200} fill="var(--fill-0, #E2E2E2)" id="Polygon 1" />
        </g>
      </svg>
    </div>
  );
}

function Frame51Title({ episode }: { episode: Episode }) {
  return (
    <div className="content-stretch flex items-start justify-between relative shrink-0 w-full">
      <p className="font-['Poppins:Regular',sans-serif] text-[20px] leading-snug not-italic text-[#ffd926] pr-4">
        {episode.title}
      </p>
      <Group7 />
    </div>
  );
}

function Frame51Info({ episode }: { episode: Episode }) {
  return (
    <div className="mt-[2px] content-stretch flex items-center justify-between font-['Poppins:Regular',sans-serif] leading-[normal] not-italic shrink-0 text-[#e2e2e2] text-[16px] w-full">
      <p className="truncate">{episode.guest}</p>
      <p className="shrink-0 text-right mr-[10px]">{episode.duration}</p>
    </div>
  );
}

function Frame51Overlay({ episode }: { episode: Episode }) {
  return (
    <div className="absolute content-stretch flex flex-col gap-[8px] items-start left-[20px] top-[313px] w-[498px]">
      <Frame51Title episode={episode} />
      <Frame51Info episode={episode} />
    </div>
  );
}

function Frame51() {
  const episode = episodes[3];
  return (
    <a
      href={`https://www.youtube.com/watch?v=${episode.youtubeId}`}
      target="_blank"
      rel="noopener noreferrer"
      className="h-[417px] relative shrink-0 w-[518px]"
    >
      <div className="absolute bg-[#1d1b18] h-[417px] left-0 rounded-[15px] top-0 w-[517px]" />
      <div className="absolute h-[290px] left-0 rounded-tl-[15px] rounded-tr-[15px] top-0 w-[518px]" data-name="Images">
        <img
          alt={episode.title}
          className="absolute inset-0 max-w-none object-contain pointer-events-none rounded-tl-[15px] rounded-tr-[15px] size-full"
          src={episode.thumbnail}
        />
      </div>
      <Frame51Overlay episode={episode} />
    </a>
  );
}

// Episode 5 components
function Group8() {
  return (
    <div className="relative shrink-0 top-[5px] right-[10px] size-[26px]">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 26 26">
        <g id="Group 1">
          <circle cx="13" cy="13" id="Ellipse 5" r="12.5" stroke="var(--stroke-0, #E2E2E2)" />
          <path d={svgPaths.p38916200} fill="var(--fill-0, #E2E2E2)" id="Polygon 1" />
        </g>
      </svg>
    </div>
  );
}

function Frame52Title({ episode }: { episode: Episode }) {
  return (
    <div className="content-stretch flex items-start justify-between relative shrink-0 w-full">
      <p className="font-['Poppins:Regular',sans-serif] text-[20px] leading-snug not-italic text-[#ffd926] pr-4">
        {episode.title}
      </p>
      <Group8 />
    </div>
  );
}

function Frame52Info({ episode }: { episode: Episode }) {
  return (
    <div className="mt-[30px] content-stretch flex items-center justify-between font-['Poppins:Regular',sans-serif] leading-[normal] not-italic shrink-0 text-[#e2e2e2] text-[16px] w-full">
      <p className="truncate">{episode.guest}</p>
      <p className="shrink-0 text-right mr-[10px]">{episode.duration}</p>
    </div>
  );
}

function Frame52Overlay({ episode }: { episode: Episode }) {
  return (
    <div className="absolute content-stretch flex flex-col gap-[8px] items-start left-[20px] top-[313px] w-[498px]">
      <Frame52Title episode={episode} />
      <Frame52Info episode={episode} />
    </div>
  );
}

function Frame52() {
  const episode = episodes[4];
  return (
    <a
      href={`https://www.youtube.com/watch?v=${episode.youtubeId}`}
      target="_blank"
      rel="noopener noreferrer"
      className="h-[417px] relative shrink-0 w-[518px]"
    >
      <div className="absolute bg-[#1d1b18] h-[417px] left-0 rounded-[15px] top-0 w-[517px]" />
      <div className="absolute h-[290px] left-0 rounded-tl-[15px] rounded-tr-[15px] top-0 w-[518px]" data-name="Images">
        <img
          alt={episode.title}
          className="absolute inset-0 max-w-none object-contain pointer-events-none rounded-tl-[15px] rounded-tr-[15px] size-full"
          src={episode.thumbnail}
        />
      </div>
      <Frame52Overlay episode={episode} />
    </a>
  );
}

// Episode 6 components
function Group9() {
  return (
    <div className="relative shrink-0 top-[5px] right-[10px] size-[26px]">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 26 26">
        <g id="Group 1">
          <circle cx="13" cy="13" id="Ellipse 5" r="12.5" stroke="var(--stroke-0, #E2E2E2)" />
          <path d={svgPaths.p38916200} fill="var(--fill-0, #E2E2E2)" id="Polygon 1" />
        </g>
      </svg>
    </div>
  );
}

function Frame53Title({ episode }: { episode: Episode }) {
  return (
    <div className="content-stretch flex items-start justify-between relative shrink-0 w-full">
      <p className="font-['Poppins:Regular',sans-serif] text-[20px] leading-snug not-italic text-[#ffd926] pr-4">
        {episode.title}
      </p>
      <Group9 />
    </div>
  );
}

function Frame53Info({ episode }: { episode: Episode }) {
  return (
    <div className="mt-[30px] content-stretch flex items-center justify-between font-['Poppins:Regular',sans-serif] leading-[normal] not-italic shrink-0 text-[#e2e2e2] text-[16px] w-full">
      <p className="truncate">{episode.guest}</p>
      <p className="shrink-0 text-right mr-[10px]">{episode.duration}</p>
    </div>
  );
}

function Frame53Overlay({ episode }: { episode: Episode }) {
  return (
    <div className="absolute content-stretch flex flex-col gap-[8px] items-start left-[20px] top-[313px] w-[498px]">
      <Frame53Title episode={episode} />
      <Frame53Info episode={episode} />
    </div>
  );
}

function Frame53() {
  const episode = episodes[5];
  return (
    <a
      href={`https://www.youtube.com/watch?v=${episode.youtubeId}`}
      target="_blank"
      rel="noopener noreferrer"
      className="h-[417px] relative shrink-0 w-[518px]"
    >
      <div className="absolute bg-[#1d1b18] h-[417px] left-0 rounded-[15px] top-0 w-[517px]" />
      <div className="absolute h-[290px] left-0 rounded-tl-[15px] rounded-tr-[15px] top-0 w-[518px]" data-name="Images">
        <img
          alt={episode.title}
          className="absolute inset-0 max-w-none object-contain pointer-events-none rounded-tl-[15px] rounded-tr-[15px] size-full"
          src={episode.thumbnail}
        />
      </div>
      <Frame53Overlay episode={episode} />
    </a>
  );
}

// Episode 7 components
function Group10() {
  return (
    <div className="relative shrink-0 top-[5px] right-[10px] size-[26px]">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 26 26">
        <g id="Group 1">
          <circle cx="13" cy="13" id="Ellipse 5" r="12.5" stroke="var(--stroke-0, #E2E2E2)" />
          <path d={svgPaths.p38916200} fill="var(--fill-0, #E2E2E2)" id="Polygon 1" />
        </g>
      </svg>
    </div>
  );
}

function Frame54Title({ episode }: { episode: Episode }) {
  return (
    <div className="content-stretch flex items-start justify-between relative shrink-0 w-full">
      <p className="font-['Poppins:Regular',sans-serif] text-[20px] leading-snug not-italic text-[#ffd926] pr-4">
        {episode.title}
      </p>
      <Group10 />
    </div>
  );
}

function Frame54Info({ episode }: { episode: Episode }) {
  return (
    <div className="mt-[2px] content-stretch flex items-center justify-between font-['Poppins:Regular',sans-serif] leading-[normal] not-italic shrink-0 text-[#e2e2e2] text-[16px] w-full">
      <p className="truncate">{episode.guest}</p>
      <p className="shrink-0 text-right mr-[10px]">{episode.duration}</p>
    </div>
  );
}

function Frame54Overlay({ episode }: { episode: Episode }) {
  return (
    <div className="absolute content-stretch flex flex-col gap-[8px] items-start left-[20px] top-[313px] w-[498px]">
      <Frame54Title episode={episode} />
      <Frame54Info episode={episode} />
    </div>
  );
}

function Frame54() {
  const episode = episodes[6];
  return (
    <a
      href={`https://www.youtube.com/watch?v=${episode.youtubeId}`}
      target="_blank"
      rel="noopener noreferrer"
      className="h-[417px] relative shrink-0 w-[518px]"
    >
      <div className="absolute bg-[#1d1b18] h-[417px] left-0 rounded-[15px] top-0 w-[517px]" />
      <div className="absolute h-[290px] left-0 rounded-tl-[15px] rounded-tr-[15px] top-0 w-[518px]" data-name="Images">
        <img
          alt={episode.title}
          className="absolute inset-0 max-w-none object-contain pointer-events-none rounded-tl-[15px] rounded-tr-[15px] size-full"
          src={episode.thumbnail}
        />
      </div>
      <Frame54Overlay episode={episode} />
    </a>
  );
}

function Frame49() {
  return (
    <>
      <div className="absolute content-stretch flex gap-[31px] items-center left-[181px] top-[1670px]">
        <Frame47 />
        <Frame48 />
        <Frame50 />
      </div>
      <div className="absolute content-stretch flex gap-[31px] items-center left-[181px] top-[2120px]">
        <Frame51 />
        <Frame52 />
        <Frame53 />
      </div>
      <div className="absolute content-stretch flex gap-[31px] items-center left-[181px] top-[2570px]">
        <Frame54 />
      </div>
    </>
  );
}

function Frame28() {
  return (
    <div className="bg-[#ffd926] flex items-center justify-center px-[24px] h-[38px] relative rounded-[100px] shrink-0 w-auto">
      <p className="font-['Poppins:Regular',sans-serif] leading-none not-italic text-[22px] text-black text-center">
        All
      </p>
    </div>
  );
}

function Frame31() {
  return (
    <div className="bg-[#1d1b18] flex items-center justify-center px-[24px] h-[38px] relative rounded-[100px] shrink-0 w-auto">
      <p className="font-['Poppins:Regular',sans-serif] leading-none not-italic text-[22px] text-[#e2e2e2] text-center">Business</p>
    </div>
  );
}

function Frame32() {
  return (
    <div className="bg-[#1d1b18] flex items-center justify-center px-[24px] h-[38px] relative rounded-[100px] shrink-0 w-auto">
      <p className="font-['Poppins:Regular',sans-serif] leading-none not-italic text-[22px] text-[#e2e2e2] text-center">Philosophy</p>
    </div>
  );
}

function Frame33() {
  return (
    <div className="bg-[#1d1b18] flex items-center justify-center px-[24px] h-[38px] relative rounded-[100px] shrink-0 w-auto">
      <p className="font-['Poppins:Regular',sans-serif] leading-none not-italic text-[22px] text-[#e2e2e2] text-center">Health</p>
    </div>
  );
}

function Frame34() {
  return (
    <div className="bg-[#1d1b18] flex items-center justify-center px-[24px] h-[38px] relative rounded-[100px] shrink-0 w-auto">
      <p className="font-['Poppins:Regular',sans-serif] leading-none not-italic text-[22px] text-[#e2e2e2] text-center">Productivity</p>
    </div>
  );
}

function Frame29() {
  return (
    <div className="absolute content-stretch flex gap-[30px] items-center justify-center left-[570px] top-[1530px]">
      <Frame28 />
      <Frame31 />
      <Frame32 />
      <Frame33 />
      <Frame34 />
      <div className="h-[15px] relative shrink-0 w-[12px]">
        <div className="absolute inset-[-4.24%_-11.79%_-4.24%_-3.31%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.8126 16.272">
            <path d={svgPaths.p4249c00} id="Vector 2" stroke="var(--stroke-0, #E2E2E2)" strokeWidth="1.5" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function PopularPodcast() {
  return (
    <div className="absolute contents left-[181px] top-[1330px]" data-name="Popular Podcast">
      <div className="-translate-x-1/2 absolute font-['Poppins:Regular',sans-serif] leading-[normal] left-[960px] not-italic text-[#e2e2e2] text-[64px] text-center top-[1330px] w-[762px] whitespace-pre-wrap">
        <p className="mb-0">{`Explore hundreds `}</p>
        <p className="">of Independent Voices</p>
      </div>
      <Frame49 />
      <Frame29 />
    </div>
  );
}

function Frame12() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-[237px]">
      <div className="relative shrink-0 size-[61px]" data-name="Images">
        <img alt="" className="block max-w-none size-full" height="61" src={imgImages5} width="61" />
      </div>
      <div className="relative shrink-0 size-[61px]" data-name="Images">
        <img alt="" className="block max-w-none size-full" height="61" src={imgImages6} width="61" />
      </div>
      <div className="relative shrink-0 size-[61px]" data-name="Images">
        <img alt="" className="block max-w-none size-full" height="61" src={imgImages7} width="61" />
      </div>
      <div className="relative shrink-0 size-[61px]" data-name="Images">
        <img alt="" className="block max-w-none size-full" height="61" src={imgImages8} width="61" />
      </div>
    </div>
  );
}

function Frame11() {
  return (
    <div className="content-stretch flex flex-col font-['Poppins:Regular',sans-serif] h-[67px] w-[190px] items-start justify-between leading-[normal] not-italic relative shrink-0 text-[#161412]">
      <p className="relative shrink-0 text-[36px] right-[-14px]">1K+</p>
      <p className="relative shrink-0 text-[16px] right-[-14px] whitespace-nowrap">Active Listeners</p>
    </div>
  );
}

function Frame9() {
  return (
    <div className="absolute bg-[#e2e2e2] content-stretch flex h-[83px] items-center justify-between left-[1213px] pl-[12px] pr-[29px] rounded-[100px] top-[1015px] w-[410px]">
      <Frame12 />
      <Frame11 />
    </div>
  );
}

function Frame10() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[15px] items-end justify-center left-[1631px] top-[208px]">
      <p className="font-['Poppins:Light',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#e2e2e2] text-[32px] text-center">4.9/5</p>
      <div className="relative shrink-0 size-[31px]">
        <div className="absolute inset-[0_2.45%_9.55%_2.45%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 29.4827 28.0398">
            <path d={svgPaths.p1909c180} fill="var(--fill-0, #E2E2E2)" id="Star 1" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Frame17() {
  return (
    <div className="bg-[#ffd926] hover:bg-[#f2c300] transition-colors content-stretch flex h-[54px] items-center justify-center p-[2px] relative rounded-[100px] shrink-0 w-[212px] cursor-pointer">
      <a
        href="https://youtube.com/playlist?list=PLl0IODXQEKYUBsBGLzh5T2DByYUvFBkoF&si=VWWBOU_GMukqSEiX"
        target="_blank"
        rel="noopener noreferrer"
        className="font-['Poppins:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#161412] text-[20px] no-underline"
      >
        Visit the show
      </a>
    </div>
  );
}

function ArrowOutward2() {
  return (
    <div className="relative shrink-0 size-[29.455px]" data-name="arrow_outward">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 29.4545 29.4545">
        <g id="arrow_outward">
          <mask height="30" id="mask0_1_223" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="30" x="0" y="0">
            <rect fill="var(--fill-0, #D9D9D9)" height="29.4545" id="Bounding box" width="29.4545" />
          </mask>
          <g mask="url(#mask0_1_223)">
            <path d={svgPaths.p26eb8b00} fill="var(--fill-0, black)" id="arrow_outward_2" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Frame35() {
  return (
    <div className="bg-[#ffd926] content-stretch flex items-center p-[12.273px] relative rounded-[100px] shrink-0">
      <ArrowOutward2 />
    </div>
  );
}

function Frame18() {
  return (
    <div className="absolute content-stretch flex items-center left-[205px] top-[852px]">
      <Frame17 />
      <Frame35 />
    </div>
  );
}

function Search({ className }: { className?: string }) {
  return (
    <div className={`relative shrink-0 size-[24px] ${className || ""}`} data-name="search">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="search">
          <mask height="24" id="mask0_1_234" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="24" x="0" y="0">
            <rect fill="var(--fill-0, #D9D9D9)" height="24" id="Bounding box" width="24" />
          </mask>
          <g mask="url(#mask0_1_234)">
            <path d={svgPaths.pc423380} fill="var(--fill-0, #E2E2E2)" id="search_2" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Frame36() {
  return (
    <div className="absolute left-[595px] top-[859px] z-20">
  <div className="flex items-center justify-between w-[306px] pb-[15px] border-b border-white/30">
    <p className="text-[24px] text-[#e2e2e2] font-normal tracking-wide">
      Podcast Discovery
    </p>

    <Search className="w-5 h-5 text-white/80" />
  </div>
</div>


  );
}

function Frame38() {
  return (
    <div className="content-stretch flex gap-[40px] items-center leading-[0] relative shrink-0 text-[20px] w-[578px] whitespace-nowrap">
      <ul className="block relative shrink-0">
        <li className="list-disc ms-[30px] whitespace-pre-wrap">
          <a
            href="https://facebook.com/profile.php?id=61558992303361"
            target="_blank"
            rel="noopener noreferrer"
            className="leading-[normal] no-underline"
            style={{ color: "#ffffff" }}
          >
            Facebook
          </a>
        </li>
      </ul>
      <ul className="block relative shrink-0">
        <li className="list-disc ms-[30px] whitespace-pre-wrap">
          <a
            href="https://x.com/devajitrohit"
            target="_blank"
            rel="noopener noreferrer"
            className="leading-[normal] no-underline"
            style={{ color: "#ffffff" }}
          >
            X (Twitter)
          </a>
        </li>
      </ul>
    </div>
  );
}

function Frame37() {
  return (
    <div className="absolute content-stretch flex font-['Poppins:Regular',sans-serif] gap-[56px] items-center justify-center left-[205px] not-italic text-[#e2e2e2] top-[1036px]">
      <p className="leading-[normal] relative shrink-0 text-[36px]">Visit More</p>
      <Frame38 />
    </div>
  );
}

function Home() {
  return (
    <div className="absolute contents left-0 top-0" data-name="Home">
      <div className="absolute bg-[#161412] h-[1154px] left-0 top-0 w-[1920px]" />
      <div className="absolute h-[752.659px] left-[1132px] top-[208px] w-[582.734px]" data-name="Images">
        <img alt="" className="block max-w-none size-full" height="752.659" src={imgImages4} width="582.734" />
      </div>
      <p className="absolute font-['Poppins:Regular',sans-serif] leading-[115px] left-[205px] not-italic text-[#e2e2e2] text-[96px] top-[215px] w-[889px] whitespace-pre-wrap">Things that you <br />don&apos;t hear <br />elsewhere</p>
      <div className="absolute h-[153px] left-[1423px] top-[886px] w-0">
        <div className="absolute inset-[-2.61%_-4px]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 8 161">
            <path d={svgPaths.p1ec6a800} fill="var(--stroke-0, #E2E2E2)" id="Vector 1" />
          </svg>
        </div>
      </div>
      <Frame9 />
      <Frame10 />
      <p className="absolute font-['Poppins:Light',sans-serif] leading-[30px] left-[205px] not-italic opacity-80 text-[#e2e2e2] text-[18px] top-[590px] w-[778px] whitespace-pre-wrap">{`On Outliers, Anirban and Devajit dive into an unfiltered conversation that challenge the norms. They discuss everything from entrepreneurship to philosophy, and the foundations that shape how we live, learn, and grow. `}</p>
      <Frame18 />
      <Frame36 />
      <Frame37 />
    </div>
  );
}

function Frame7() {
  return (
    <div className="content-stretch flex gap-[10px] items-center justify-center relative shrink-0">
      <div className="h-[49.1px] relative shrink-0 w-[47.992px]" data-name="image 794">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage794} />
      </div>
      <p className="capitalize font-['Poppins:Medium',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#ffd926] text-[34px] text-center">Outliers Show</p>
    </div>
  );
}

function Frame5() {
  return (
    <div className="capitalize content-stretch flex font-['Poppins:Regular',sans-serif] items-center justify-between leading-[normal] not-italic relative shrink-0 text-[#e2e2e2] text-[20px] w-[661px]">
      <p className="relative shrink-0">Home</p>
      <p className="relative shrink-0">Discover</p>
      <p className="relative shrink-0">About Us</p>
      <p className="relative shrink-0">features</p>
      <p className="relative shrink-0">Community</p>
    </div>
  );
}

function Frame40() {
  return (
    <div className="bg-[#ffd926] hover:bg-[#f2c300] transition-colors content-stretch flex h-[54px] items-center justify-center p-[2px] relative rounded-[100px] shrink-0 w-[212px] cursor-pointer">
      <a
        href="https://youtube.com/playlist?list=PLl0IODXQEKYUBsBGLzh5T2DByYUvFBkoF&si=VWWBOU_GMukqSEiX"
        target="_blank"
        rel="noopener noreferrer"
        className="font-['Poppins:Regular',sans-serif] leading-[normal] not-italic relative shrink-0 text-[#161412] text-[20px] no-underline"
      >
        Visit the show
      </a>
    </div>
  );
}

function ArrowOutward3() {
  return (
    <div className="relative shrink-0 size-[29.455px]" data-name="arrow_outward">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 29.4545 29.4545">
        <g id="arrow_outward">
          <mask height="30" id="mask0_1_203" maskUnits="userSpaceOnUse" style={{ maskType: "alpha" }} width="30" x="0" y="0">
            <rect fill="var(--fill-0, #D9D9D9)" height="29.4545" id="Bounding box" width="29.4545" />
          </mask>
          <g mask="url(#mask0_1_203)">
            <path d={svgPaths.p26eb8b00} fill="var(--fill-0, #161412)" id="arrow_outward_2" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Frame41() {
  return (
    <div className="bg-[#ffd926] content-stretch flex items-center p-[12.273px] relative rounded-[100px] shrink-0">
      <ArrowOutward3 />
    </div>
  );
}

function Frame39() {
  return (
    <div className="content-stretch flex items-center relative shrink-0">
      <Frame40 />
      <Frame41 />
    </div>
  );
}

function Header() {
  return (
    <div className="absolute content-stretch flex items-center justify-between left-[205px] top-[55px] w-[1510px]" data-name="Header">
      <Frame7 />
      <Frame5 />
      <Frame39 />
    </div>
  );
}

function Frame42() {
  return (
    <div className="absolute h-[18px] left-[1522px] top-[4200px] w-[78px]">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 78 18">
        <g id="Frame 77">
          <circle cx="4.5" cy="9" id="Ellipse 9" r="3.75" stroke="var(--stroke-0, #E2E2E2)" strokeWidth="1.5" />
          <circle cx="19.5" cy="9" id="Ellipse 10" r="3.75" stroke="var(--stroke-0, #E2E2E2)" strokeWidth="1.5" />
          <circle cx="39" cy="9" fill="var(--fill-0, #E2E2E2)" id="Ellipse 6" r="9" />
          <circle cx="58.5" cy="9" id="Ellipse 7" r="3.75" stroke="var(--stroke-0, #E2E2E2)" strokeWidth="1.5" />
          <circle cx="73.5" cy="9" id="Ellipse 8" r="3.75" stroke="var(--stroke-0, #E2E2E2)" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

export default function PoplayPodcastPlatformWebsite() {
  return (
    <div className="bg-[#161412] relative size-full" data-name="Poplay - Podcast Platform Website">
      <Shadow />
      <Footer />
      <Community />
      <OurPodcast />
      <PopularPodcast />
      <Home />
      <Header />
      <p className="-translate-x-1/2 absolute font-['Poppins:Regular',sans-serif] font-['Red_Hat_Display:Regular',sans-serif] font-normal leading-[0] left-[1423.5px] not-italic text-[#e2e2e2] text-[0px] text-center text-white top-[4180px] uppercase">
        <span className="leading-[normal] text-[40px]">{`01 `}</span>
        <span className="leading-[normal] text-[20px]">/ 09</span>
      </p>
      <Frame42 />
    </div>
  );
}
