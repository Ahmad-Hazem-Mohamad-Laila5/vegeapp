import React, { useState } from "react";
import { bannerStyles } from "../assets/dummyStyles";
import { FiSearch, FiTruck } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import { features } from "../assets/Dummy";
import FoodBanner from "../assets/FoodBanner.png";
const BannerHome = ({ onSearch }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();
  const handleSearch = (e) => setSearchTerm(e.target.value);
  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedTerm = searchTerm.trim();
    if (trimmedTerm) {
      if (onSearch) {
        const searchWords = trimmedTerm.toLowerCase().split(/\s+/);
        onSearch(searchWords.join(" "));
      } else {
        navigate(`/items?search=${encodeURIComponent(trimmedTerm)}`);
      }
      setSearchTerm("");
    }
  };
  return (
    <div className=" relative overflow-hidden pt-16">
      {/* bg grandient */}
      <div className={bannerStyles.backgroundGradient}></div>
      {/* Decorative circles */}
      <div className="hidden sm:block absolute top-6 left-6 w-20 h-20 rounded-full bg-teal-100 opacity-30"></div>
      <div className="hidden md:block absolute bottom-12 right-28 w-32 h-32 rounded-full bg-seafoam-200 opacity-30"></div>
      <div className="hidden lg:block absolute top-1/3 right-1/4 w-16 h-16 rounded-full bg-mint-200 opacity-30"></div>
      <div className=" relative z-10 mt-8 sm:mt-12 max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-8 sm:py-12 md:py-16">
        <div className=" grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 items-center">
          {/* left content */}
          <div className="text-center md:text-left">
            <div className={bannerStyles.tag}>
              <span className="flex items-center text-sm sm:text-base">
                <FiTruck className="mr-2" />
                Free deleviery on ....500$
              </span>
            </div>
            <h1 className={bannerStyles.heading}>
              Fresh
              <span className={bannerStyles.headingItalic}>Groceries</span>
              <br />
              Delivered to Your Door
            </h1>
            <p className={bannerStyles.paragraph}>
              Discover the freshest produce, top‐quality meats, and pantry
              essentials—all delivered within 30 minutes.
            </p>
            <form onSubmit={handleSubmit} className={bannerStyles.form}>
              <input
                type="text"
                value={searchTerm}
                onChange={handleSearch}
                placeholder="search"
                className={bannerStyles.input}
              />
              <button className={bannerStyles.searchButton} type="submit">
                <FiSearch className="h-4 w-4 sm:h-5 sm:w-5" />
              </button>
            </form>
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4">
              {features.map((item, index) => (
                <div key={index} className={bannerStyles.featureItem}>
                  <div className="text-teal-600 mb-1">{item.icon}</div>
                  <span className={bannerStyles.featureText}>{item.text}</span>
                </div>
              ))}
            </div>
          </div>
          {/* right  image*/}
          <div className=" relative flex justify-center">
            <div className={bannerStyles.imageContainer}>
              <div className={bannerStyles.imageInner}>
                <img
                  src={FoodBanner}
                  alt="Banner"
                  className=" object-cover w-full h-full"
                />
              </div>
            </div>
            <div className="hidden sm:block absolute -top-4 -right-4 w-20 h-20 rounded-full bg-mint-200 opacity-20"></div>
            <div className="hidden md:block absolute -bottom-4 -left-4 w-28 h-28 rounded-full bg-teal-100 opacity-20"></div>
            <div className="hidden lg:block absolute top-1/4 -left-6 w-20 h-20 rounded-full bg-seafoam-100 opacity-20"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BannerHome;


// import React, { useState, useEffect } from "react";
// import { bannerStyles } from "../assets/dummyStyles";
// import { FiSearch, FiTruck } from "react-icons/fi";
// import { useNavigate } from "react-router-dom";
// import { features } from "../assets/Dummy";
// import FoodBanner from "../assets/FoodBanner.png";

// const BannerHome = ({ onSearch }) => {
//   const [searchTerm, setSearchTerm] = useState("");
//   const [showSuggestions, setShowSuggestions] = useState(false);
//   const [filteredSuggestions, setFilteredSuggestions] = useState([]);
//   const navigate = useNavigate();

//   // تحديث البحث مباشرة أثناء الكتابة (Live Search)
//   useEffect(() => {
//     const trimmedTerm = searchTerm.trim().toLowerCase();

//     if (trimmedTerm) {
//       if (onSearch) {
//         onSearch(trimmedTerm);
//       } else {
//         navigate(`/items?search=${encodeURIComponent(trimmedTerm)}`);
//       }
//     } else {
//       // إذا الحقل فارغ أعد النتائج الكاملة
//       if (onSearch) onSearch("");
//     }
//   }, [searchTerm, onSearch, navigate]);

//   // التعامل مع الكتابة في الحقل
//   const handleChange = (e) => {
//     setSearchTerm(e.target.value);
//     setShowSuggestions(true);
//     // تحديث الاقتراحات (مثال وهمي)
//     setFilteredSuggestions(
//       e.target.value
//         ? features
//             .map((f) => f.text)
//             .filter((item) =>
//               item.toLowerCase().includes(e.target.value.toLowerCase())
//             )
//         : []
//     );
//   };

//   // اختيار اقتراح من القائمة
//   const handleSelectSuggestion = (item) => {
//     setSearchTerm(item);
//     setShowSuggestions(false);
//     if (onSearch) onSearch(item.toLowerCase());
//   };

//   // دالة تفريغ البحث (Clear)
//   const handleClearSearch = () => {
//     setSearchTerm("");
//     setShowSuggestions(false);
//     if (onSearch) onSearch(""); // إعادة كل النتائج فوراً
//   };

//   return (
//     <div className="relative overflow-hidden pt-16">
//       {/* bg gradient */}
//       <div className={bannerStyles.backgroundGradient}></div>

//       {/* Decorative circles */}
//       <div className="hidden sm:block absolute top-6 left-6 w-20 h-20 rounded-full bg-teal-100 opacity-30"></div>
//       <div className="hidden md:block absolute bottom-12 right-28 w-32 h-32 rounded-full bg-seafoam-200 opacity-30"></div>
//       <div className="hidden lg:block absolute top-1/3 right-1/4 w-16 h-16 rounded-full bg-mint-200 opacity-30"></div>

//       <div className="relative z-10 mt-8 sm:mt-12 max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-8 sm:py-12 md:py-16">
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 items-center">
//           {/* left content */}
//           <div className="text-center md:text-left">
//             <div className={bannerStyles.tag}>
//               <span className="flex items-center text-sm sm:text-base">
//                 <FiTruck className="mr-2" />
//                 Free delivery on orders over $500
//               </span>
//             </div>
//             <h1 className={bannerStyles.heading}>
//               Fresh
//               <span className={bannerStyles.headingItalic}> Groceries</span>
//               <br />
//               Delivered to Your Door
//             </h1>
//             <p className={bannerStyles.paragraph}>
//               Discover the freshest produce, top‐quality meats, and pantry
//               essentials—all delivered within 30 minutes.
//             </p>

//             {/* البحث */}
//             <div className="relative w-full max-w-md">
//               <input
//                 type="text"
//                 value={searchTerm}
//                 onChange={handleChange}
//                 onFocus={() => setShowSuggestions(true)}
//                 placeholder="Search"
//                 className={bannerStyles.input}
//               />

//               {/* زر Clear */}
//               {searchTerm && (
//                 <button
//                   type="button"
//                   onClick={handleClearSearch}
//                   className="absolute right-10 top-1/2 -translate-y-1/2 text-slate-400 hover:text-red-500 transition"
//                 >
//                   ✕
//                 </button>
//               )}

//               <FiSearch className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400" />

//               {/* الاقتراحات */}
//               {showSuggestions && filteredSuggestions.length > 0 && (
//                 <ul className="absolute z-20 mt-2 w-full bg-white rounded-xl shadow-lg overflow-hidden">
//                   {filteredSuggestions.slice(0, 6).map((item, index) => (
//                     <li
//                       key={index}
//                       onClick={() => handleSelectSuggestion(item)}
//                       className="px-4 py-3 cursor-pointer hover:bg-emerald-50 text-slate-700"
//                     >
//                       {item}
//                     </li>
//                   ))}
//                 </ul>
//               )}
//             </div>

//             <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4 mt-6">
//               {features.map((item, index) => (
//                 <div key={index} className={bannerStyles.featureItem}>
//                   <div className="text-teal-600 mb-1">{item.icon}</div>
//                   <span className={bannerStyles.featureText}>{item.text}</span>
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* right image */}
//           <div className="relative flex justify-center">
//             <div className={bannerStyles.imageContainer}>
//               <div className={bannerStyles.imageInner}>
//                 <img
//                   src={FoodBanner}
//                   alt="Banner"
//                   className="object-cover w-full h-full"
//                 />
//               </div>
//             </div>
//             <div className="hidden sm:block absolute -top-4 -right-4 w-20 h-20 rounded-full bg-mint-200 opacity-20"></div>
//             <div className="hidden md:block absolute -bottom-4 -left-4 w-28 h-28 rounded-full bg-teal-100 opacity-20"></div>
//             <div className="hidden lg:block absolute top-1/4 -left-6 w-20 h-20 rounded-full bg-seafoam-100 opacity-20"></div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default BannerHome;
