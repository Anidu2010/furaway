// "use client";

// import React from "react";
// import { useRouter } from "next/navigation";
// import Link from "next/link";

// const BuyingCard = ({
//   title,
//   price,
//   discount = 0,
//   features,
//   buttonText,
//   name,
// }) => {
//   const router = useRouter();
//   const numericPrice = parseFloat(price.replace(/[^0-9.]/g, ""));
//   const discountedPrice =
//     discount > 0
//       ? numericPrice - numericPrice * (discount / 100)
//       : numericPrice;

//   return (
//     <div className="relative bg-[#0A0F1D] text-white shadow-lg rounded-2xl p-6 text-center border border-blue-500 hover:shadow-blue-500/50 transition-all duration-300">
//       {/* Discount Badge */}
//       {discount > 0 && (
//         <div className="absolute top-4 right-4 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
//           -{discount}% OFF
//         </div>
//       )}

//       {/* Card Title */}
//       <h2 className="text-3xl font-semibold text-[#00AEEF] drop-shadow-md">
//         {title}
//       </h2>

//       {/* Pricing Display */}
//       <p className="text-xl mt-2">
//         {discount > 0 ? (
//           <div className="flex flex-col items-center">
//             <span className="relative text-gray-400 text-lg font-medium line-through">
//               ${numericPrice.toFixed(2)}
//             </span>
//             <span className="text-green-400 text-2xl font-bold drop-shadow-lg">
//               ${discountedPrice.toFixed(2)}
//             </span>
//             <span className="text-sm text-gray-400">
//               (You save ${(numericPrice - discountedPrice).toFixed(2)})
//             </span>
//           </div>
//         ) : (
//           <span className="text-white text-2xl font-bold">
//             ${numericPrice.toFixed(2)}
//           </span>
//         )}
//       </p>

//       {/* Features List */}
//       <ul className="mt-4 space-y-2 text-gray-300">
//         {features.map((feature, index) => (
//           <li key={index} className="flex items-center justify-center gap-2">
//             <span className="text-blue-400">✔</span> {feature}
//           </li>
//         ))}
//       </ul>

//       {/* Call to Action Button */}
//       <Link href={`/${name.toLowerCase()}`}>
//         <button className="mt-6 w-full bg-[#00AEEF] text-black font-bold px-6 py-3 rounded-lg hover:bg-[#4CA8FF] transition-all duration-300 shadow-lg shadow-blue-500/30">
//           {buttonText}
//         </button>
//       </Link>
//     </div>
//   );
// };

// export default BuyingCard;
