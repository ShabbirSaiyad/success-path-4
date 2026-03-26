// import { useState } from "react";

// const Tile = ({ tile }) => {
//   const [showVideo, setShowVideo] = useState(false);

//   const handleClick = () => {
//     if (tile.type === "youtube") {
//       setShowVideo(true);
//     }
//   };

//   return (
//     <>
//       <div
//         onClick={handleClick}
//         className="bg-white rounded-xl shadow-md overflow-hidden cursor-pointer hover:scale-105 transition-transform duration-200"
//       >
//         <div className="h-28 w-full">
//           <img
//             src={tile.image}
//             alt={tile.title}
//             className="w-full h-full object-cover"
//           />
//         </div>

//         <div className="p-2 text-sm font-medium text-gray-700">
//           {tile.title}
//         </div>
//       </div>

//       {showVideo && (
//         <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
//           <div className="bg-white p-4 rounded-lg w-[90%] max-w-2xl">
//             <button
//               onClick={() => setShowVideo(false)}
//               className="mb-2 text-red-500 font-bold"
//             >
//               ✖ Close
//             </button>

//             <iframe
//               width="100%"
//               height="400"
//               src={tile.link.replace("watch?v=", "embed/")}
//               title="YouTube video"
//               allowFullScreen
//             ></iframe>
//           </div>
//         </div>
//       )}
//     </>
//   );
// };

// export default Tile;


import { useState } from "react";
import { IoClose } from "react-icons/io5";

const Tile = ({ tile }) => {
  const [showVideo, setShowVideo] = useState(false);

  const getEmbedUrl = (url) => {
    const videoId = url.split("v=")[1]?.split("&")[0];
    return `https://www.youtube.com/embed/${videoId}?autoplay=1`;
  };

  return (
    <>
      {/* Tile Card */}
      <div
        onClick={() => tile.type === "youtube" && setShowVideo(true)}
        className="bg-white rounded-xl shadow-md overflow-hidden cursor-pointer hover:shadow-xl hover:-translate-y-1 transition-all duration-200"
      >
        <div className="relative h-28 w-full">
          <img
            src={tile.image}
            alt={tile.title}
            className="w-full h-full object-cover"
          />

          {/* YouTube Play Icon */}
          {tile.type === "youtube" && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="bg-white/80 rounded-full p-3 text-lg">
                ▶
              </div>
            </div>
          )}
        </div>

        <div className="p-2 text-sm font-medium text-gray-700">
          {tile.title}
        </div>
      </div>

      {/* Modal */}
      {showVideo && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
          <div className="bg-white relative rounded-lg w-[90%] max-w-2xl p-4">
            <button
              onClick={() => setShowVideo(false)}
              className="absolute top-2 right-2 mb-2 font-bold text-gray-600 hover:text-red-500"
            >
              <IoClose />
            </button>

            <iframe
              width="100%"
              height="400"
              src={getEmbedUrl(tile.link)}
              title="YouTube video"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      )}
    </>
  );
};

export default Tile;