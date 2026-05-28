// "use client";
// import { Great_Vibes, Montserrat } from 'next/font/google';

// // Load fonts for the premium certificate look
// const scriptFont = Great_Vibes({
//   weight: '400',
//   subsets: ['latin'],
//   variable: '--font-script',
// });

// const sansFont = Montserrat({
//   subsets: ['latin'],
//   variable: '--font-sans',
// });

// export default function Certificate() {
//   return (
//     <div className={`${sansFont.variable} ${scriptFont.variable} font-sans flex items-center justify-center min-h-screen bg-gray-100 p-4`}>
//       {/* Certificate Outer Container */}
//       <div className="relative w-full max-w-[842px] h-[595px] bg-white shadow-2xl overflow-hidden p-12 border border-gray-200 flex flex-col justify-between select-none">
        
//         {/* --- TOP LEFT GEOMETRIC BORDERS --- */}
//         <div className="absolute top-0 left-0 w-48 h-48 pointer-events-none">
//           {/* Dark Blue Chevron */}
//           <div 
//             className="absolute top-0 left-0 w-32 h-32 bg-[#0d2a4a]" 
//             style={{ clipPath: 'polygon(0 0, 100% 0, 65% 100%, 0 100%)' }}
//           />
//           {/* Gold Accent Stripe */}
//           <div 
//             className="absolute top-0 left-6 w-40 h-28 bg-[#dfb76c]" 
//             style={{ clipPath: 'polygon(35% 0, 100% 0, 68% 100%, 3% 100%)' }}
//           />
//         </div>

//         {/* --- TOP RIGHT GEOMETRIC BORDER --- */}
//         <div 
//           className="absolute top-0 right-0 w-72 h-10 bg-[#0d2a4a] pointer-events-none"
//           style={{ clipPath: 'polygon(15% 0, 100% 0, 100% 100%, 0 100%)' }}
//         />

//         {/* --- BOTTOM RIGHT GEOMETRIC BORDERS --- */}
//         <div className="absolute bottom-0 right-0 w-80 h-44 pointer-events-none">
//           {/* Dark Blue Outer Polygon */}
//           <div 
//             className="absolute bottom-0 right-0 w-48 h-36 bg-[#0d2a4a]" 
//             style={{ clipPath: 'polygon(40% 0, 100% 35%, 100% 100%, 0 100%)' }}
//           />
//           {/* Gold Accent Middle Polygon */}
//           <div 
//             className="absolute bottom-0 right-20 w-40 h-28 bg-[#dfb76c]" 
//             style={{ clipPath: 'polygon(45% 0, 100% 0, 55% 100%, 0 100%)' }}
//           />
//           {/* Dark Blue Inner Polygon */}
//           <div 
//             className="absolute bottom-0 right-48 w-32 h-16 bg-[#0d2a4a]" 
//             style={{ clipPath: 'polygon(45% 0, 100% 0, 100% 100%, 0 100%)' }}
//           />
//         </div>

//         {/* --- INNER THIN LINE BORDER --- */}
//         <div 
//           className="absolute inset-8 border border-gray-400 pointer-events-none"
//           style={{ clipPath: 'polygon(0 0, 100% 0, 100% 75%, 65% 75%, 55% 100%, 0 100%)' }}
//         />

//         {/* --- MAIN CONTENT LAYER --- */}
//         <div className="relative z-10 grid grid-cols-12 h-full items-center">
          
//           {/* Left / Center Text Column */}
//           <div className="col-span-8 flex flex-col justify-center pl-6">
//             {/* Header */}
//             <h1 className="font-script text-6xl text-[#0d2a4a] tracking-wide mb-1">
//               Certificate
//             </h1>
//             <p className="text-sm font-semibold tracking-[0.2em] text-gray-600 uppercase mb-4 border-b border-gray-400 pb-2 max-w-xs">
//               Of Appreciation
//             </p>

//             {/* Presentation Line */}
//             <p className="italic text-xs font-semibold text-gray-700 mb-6">
//               This Certificate is proudly presented to:
//             </p>

//             {/* Recipient Name */}
//             <div className="mb-6">
//               <h2 className="text-3xl font-bold text-[#111111] tracking-wide border-b border-gray-400 pb-2 max-w-md">
//                 Your Name Here
//               </h2>
//             </div>

//             {/* Dummy Description Text */}
//             <p className="text-[10px] text-gray-400 leading-relaxed max-w-sm">
//               Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat volutpat. Ut wisi enim ad minim veniam.
//             </p>

//             {/* Signatures & Date Row */}
//             <div className="flex gap-16 mt-12 pt-4">
//               <div className="w-32 text-center">
//                 <div className="border-t border-gray-400 pt-1">
//                   <p className="text-xs font-bold text-gray-700">Date</p>
//                 </div>
//               </div>
//               <div className="w-42 text-center">
//                 <div className="border-t border-gray-400 pt-1">
//                   <p className="text-xs font-bold text-gray-700">Signature</p>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Right Badge Column */}
//           <div className="col-span-4 flex justify-center items-center pr-6">
//             {/* Gold and Blue Badge Ribbon */}
//             <div className="relative w-36 h-36 flex items-center justify-center drop-shadow-xl">
              
//               {/* Ribbon Tails */}
//               <div className="absolute bottom-[-24px] left-6 w-10 h-20 bg-[#0d2a4a] border-r-2 border-l-2 border-[#dfb76c]" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 50% 80%, 0 100%)' }} />
//               <div className="absolute bottom-[-24px] right-6 w-10 h-20 bg-[#0d2a4a] border-r-2 border-l-2 border-[#dfb76c]" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 50% 80%, 0 100%)' }} />

//               {/* Rosette Outer Scalloped Circle */}
//               <div className="absolute inset-0 bg-[#0d2a4a] rounded-full flex items-center justify-center animate-spin-slow">
//                 {/* Simulated scalloped edge using stacked rotational properties or standard radial patterns */}
//                 <div className="w-full h-full rounded-full border-4 border-dashed border-[#dfb76c] opacity-80" />
//               </div>

//               {/* Rosette Inner Gold Elements */}
//               <div className="absolute w-[80%] h-[80%] bg-[#dfb76c] rounded-full p-1 flex items-center justify-center shadow-inner">
//                 <div className="w-full h-full bg-[#dfb76c] border-2 border-[#0d2a4a] rounded-full" />
//               </div>
              
//             </div>
//           </div>

//         </div>

//       </div>
//     </div>
//   );
// }

"use client";

export default function Certificate() {
  return (
    <div className="min-h-screen bg-gray-200 flex items-center justify-center p-8">
      {/* Certificate Container */}
      <div
        className="relative bg-white overflow-hidden"
        style={{
          width: "800px",
          height: "520px",
          boxShadow: "0 20px 60px rgba(0,0,0,0.25)",
        }}
      >
        {/* ── TOP-LEFT dark navy geometric block ── */}
        <div
          className="absolute top-0 left-0"
          style={{ width: "220px", height: "160px" }}
        >
          {/* Main navy rectangle */}
          <div
            className="absolute top-0 left-0"
            style={{
              width: "180px",
              height: "130px",
              background: "#1a2a4a",
              clipPath: "polygon(0 0, 100% 0, 85% 100%, 0 100%)",
            }}
          />
          {/* Gold accent strip */}
          <div
            className="absolute"
            style={{
              top: "30px",
              left: "0px",
              width: "160px",
              height: "18px",
              background: "linear-gradient(90deg, #b8922a, #f0d060, #b8922a)",
              clipPath: "polygon(0 0, 100% 0, 92% 100%, 0 100%)",
            }}
          />
          {/* Second gold accent */}
          <div
            className="absolute"
            style={{
              top: "56px",
              left: "0px",
              width: "130px",
              height: "12px",
              background: "linear-gradient(90deg, #b8922a, #f0d060, #b8922a)",
              clipPath: "polygon(0 0, 100% 0, 88% 100%, 0 100%)",
            }}
          />
        </div>

        {/* ── BOTTOM-LEFT dark navy geometric block ── */}
        <div
          className="absolute bottom-0 left-0"
          style={{ width: "180px", height: "140px" }}
        >
          <div
            className="absolute bottom-0 left-0"
            style={{
              width: "160px",
              height: "120px",
              background: "#1a2a4a",
              clipPath: "polygon(0 0, 85% 0, 100% 100%, 0 100%)",
            }}
          />
          {/* Gold accent */}
          <div
            className="absolute"
            style={{
              bottom: "28px",
              left: "0px",
              width: "130px",
              height: "14px",
              background: "linear-gradient(90deg, #b8922a, #f0d060, #b8922a)",
              clipPath: "polygon(0 0, 90% 0, 100% 100%, 0 100%)",
            }}
          />
        </div>

        {/* ── TOP-RIGHT dark navy geometric block ── */}
        <div
          className="absolute top-0 right-0"
          style={{ width: "200px", height: "100px" }}
        >
          <div
            className="absolute top-0 right-0"
            style={{
              width: "180px",
              height: "90px",
              background: "#1a2a4a",
              clipPath: "polygon(15% 0, 100% 0, 100% 100%, 0 100%)",
            }}
          />
          {/* Gold bar */}
          <div
            className="absolute"
            style={{
              bottom: "10px",
              right: "0px",
              width: "145px",
              height: "14px",
              background: "linear-gradient(90deg, #b8922a, #f0d060, #b8922a)",
              clipPath: "polygon(8% 0, 100% 0, 100% 100%, 0 100%)",
            }}
          />
        </div>

        {/* ── BOTTOM-RIGHT dark navy geometric block ── */}
        <div
          className="absolute bottom-0 right-0"
          style={{ width: "220px", height: "160px" }}
        >
          <div
            className="absolute bottom-0 right-0"
            style={{
              width: "200px",
              height: "140px",
              background: "#1a2a4a",
              clipPath: "polygon(15% 0, 100% 0, 100% 100%, 0 100%)",
            }}
          />
          {/* Gold accent */}
          <div
            className="absolute"
            style={{
              bottom: "40px",
              right: "0px",
              width: "160px",
              height: "16px",
              background: "linear-gradient(90deg, #b8922a, #f0d060, #b8922a)",
              clipPath: "polygon(10% 0, 100% 0, 100% 100%, 0 100%)",
            }}
          />
          {/* Second gold accent */}
          <div
            className="absolute"
            style={{
              bottom: "66px",
              right: "0px",
              width: "120px",
              height: "10px",
              background: "linear-gradient(90deg, #b8922a, #f0d060)",
              clipPath: "polygon(12% 0, 100% 0, 100% 100%, 0 100%)",
            }}
          />
        </div>

        {/* ── Thin diagonal gold line (bottom-right area) ── */}
        <div
          className="absolute"
          style={{
            bottom: "100px",
            right: "50px",
            width: "180px",
            height: "2px",
            background: "linear-gradient(90deg, transparent, #c8a94a)",
            transform: "rotate(-30deg)",
            transformOrigin: "right center",
          }}
        />
        <div
          className="absolute"
          style={{
            bottom: "80px",
            right: "40px",
            width: "140px",
            height: "1.5px",
            background: "linear-gradient(90deg, transparent, #c8a94a)",
            transform: "rotate(-30deg)",
            transformOrigin: "right center",
          }}
        />

        {/* ── MEDAL / BADGE (top-right area) ── */}
        <div
          className="absolute flex flex-col items-center"
          style={{ top: "90px", right: "70px" }}
        >
          {/* Outer ring */}
          <div
            style={{
              width: "110px",
              height: "110px",
              borderRadius: "50%",
              background: "#1a2a4a",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              position: "relative",
            }}
          >
            {/* Scalloped edge effect via box-shadow */}
            <div
              style={{
                position: "absolute",
                inset: "4px",
                borderRadius: "50%",
                border: "3px solid #c8a94a",
                background: "transparent",
              }}
            />
            {/* Gold circle center */}
            <div
              style={{
                width: "70px",
                height: "70px",
                borderRadius: "50%",
                background:
                  "radial-gradient(circle at 35% 30%, #f5e070, #c8a94a 60%, #8a6a10)",
                zIndex: 1,
              }}
            />
            {/* Notched border simulation */}
            {Array.from({ length: 24 }).map((_, i) => (
              <div
                key={i}
                style={{
                  position: "absolute",
                  width: "6px",
                  height: "6px",
                  background: "#1a2a4a",
                  borderRadius: "50%",
                  top: "50%",
                  left: "50%",
                  transform: `rotate(${i * 15}deg) translateY(-52px) translateX(-3px)`,
                  transformOrigin: "3px 52px",
                }}
              />
            ))}
          </div>
          {/* Ribbon left */}
          <div style={{ display: "flex", gap: "6px", marginTop: "-2px" }}>
            <div
              style={{
                width: "22px",
                height: "50px",
                background: "#1a2a4a",
                clipPath: "polygon(0 0, 100% 0, 100% 85%, 50% 100%, 0 85%)",
              }}
            />
            <div
              style={{
                width: "22px",
                height: "50px",
                background: "#1a2a4a",
                clipPath: "polygon(0 0, 100% 0, 100% 85%, 50% 100%, 0 85%)",
              }}
            />
          </div>
        </div>

        {/* ── MAIN TEXT CONTENT ── */}
        <div
          className="absolute"
          style={{ top: "50px", left: "160px", right: "200px" }}
        >
          {/* "Certificate" in script */}
          <div
            style={{
              fontFamily: "'Dancing Script', 'Brush Script MT', cursive",
              fontSize: "52px",
              color: "#1a2a4a",
              fontWeight: "700",
              lineHeight: "1",
              marginBottom: "4px",
            }}
          >
            Certificate
          </div>

          {/* "Of Appreciation" */}
          <div
            style={{
              fontFamily: "'Georgia', serif",
              fontSize: "16px",
              color: "#1a2a4a",
              letterSpacing: "3px",
              textTransform: "uppercase",
              marginBottom: "24px",
            }}
          >
            Of Appreciation
          </div>

          {/* Divider line */}
          <div
            style={{
              height: "1px",
              background: "#c8a94a",
              marginBottom: "18px",
              width: "100%",
            }}
          />

          {/* Presented to label */}
          <div
            style={{
              fontFamily: "'Georgia', serif",
              fontSize: "13px",
              color: "#555",
              fontStyle: "italic",
              fontWeight: "600",
              marginBottom: "6px",
            }}
          >
            This Certificate is proudly presented to:
          </div>

          {/* Recipient name */}
          <div
            style={{
              fontFamily: "'Georgia', 'Times New Roman', serif",
              fontSize: "34px",
              color: "#1a2a4a",
              fontWeight: "700",
              marginBottom: "18px",
              letterSpacing: "0.5px",
            }}
          >
            Your Name Here
          </div>

          {/* Description text */}
          <div
            style={{
              fontFamily: "'Georgia', serif",
              fontSize: "12px",
              color: "#777",
              lineHeight: "1.7",
              maxWidth: "380px",
              marginBottom: "28px",
            }}
          >
            Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam
            nonummy nibh euismod tincidunt ut laoreet dolore magna aliquam erat
            volutpat. Ut wisi enim ad minim veniam.
          </div>

          {/* Date and Signature line */}
          <div
            style={{
              display: "flex",
              gap: "80px",
              alignItems: "flex-end",
            }}
          >
            {/* Date */}
            <div style={{ textAlign: "center" }}>
              <div
                style={{
                  width: "120px",
                  height: "1px",
                  background: "#1a2a4a",
                  marginBottom: "6px",
                }}
              />
              <div
                style={{
                  fontFamily: "'Georgia', serif",
                  fontSize: "12px",
                  color: "#444",
                  letterSpacing: "1px",
                }}
              >
                Date
              </div>
            </div>

            {/* Signature */}
            <div style={{ textAlign: "center" }}>
              <div
                style={{
                  width: "120px",
                  height: "1px",
                  background: "#1a2a4a",
                  marginBottom: "6px",
                }}
              />
              <div
                style={{
                  fontFamily: "'Georgia', serif",
                  fontSize: "12px",
                  color: "#444",
                  letterSpacing: "1px",
                }}
              >
                Signature
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}