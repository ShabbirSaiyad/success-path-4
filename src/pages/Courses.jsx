// import { useEffect, useState } from "react";
// import { db } from "../config/firebase";
// import { collection, getDocs } from "firebase/firestore";
// import { IoClose } from "react-icons/io5";

// const Courses = () => {
//   const [courses, setCourses] = useState([]);
//   const [selectedVideo, setSelectedVideo] = useState(null);

//   useEffect(() => {
//     const fetchCourses = async () => {
//       const snapshot = await getDocs(collection(db, "courses"));
//       const data = snapshot.docs.map(doc => ({
//         id: doc.id,
//         ...doc.data()
//       }));
//       setCourses(data);
//     };

//     fetchCourses();
//   }, []);

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 p-6">
//       <h1 className="text-3xl font-bold mb-8">📚 Explore Courses</h1>

//       {/* GRID */}
//       <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
//         {courses.map(course => (
//           <div
//             key={course.id}
//             onClick={() => course.videoUrl && setSelectedVideo(course.videoUrl)}
//             className="bg-white rounded-2xl shadow-md overflow-hidden cursor-pointer hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
//           >
//             {/* IMAGE + PLAY ICON */}
//             <div className="relative">
//               <img
//                 src={course.imageUrl}
//                 className="w-full h-44 object-cover"
//               />

//               {course.videoUrl && (
//                 <div className="absolute inset-0 flex items-center justify-center">
//                   <div className="bg-white/80 backdrop-blur-sm rounded-full p-4 text-2xl shadow">
//                     ▶
//                   </div>
//                 </div>
//               )}
//             </div>

//             {/* CONTENT */}
//             <div className="p-4 space-y-2">
//               <h2 className="font-semibold text-lg">
//                 {course.title}
//               </h2>

//               <p className="text-sm text-gray-500">
//                 {course.domain} • {course.level}
//               </p>

//               <p className="text-sm text-gray-700">
//                 📖 {course.lessons} lessons
//               </p>
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* 🎥 VIDEO MODAL */}
//      {selectedVideo && (
//   <div
//     className="fixed inset-0 bg-black/70 flex items-center justify-center z-50"
//     onClick={() => setSelectedVideo(null)} // 👈 close on outside click
//   >
//     <div
//       className="relative bg-white rounded-xl w-[90%] max-w-3xl p-4 shadow-2xl"
//       onClick={(e) => e.stopPropagation()} // 👈 prevent closing when clicking inside
//     >
//       {/* CLOSE BUTTON */}
//       <button
//         onClick={(e) => {
//           e.stopPropagation(); // 👈 VERY IMPORTANT
//           setSelectedVideo(null);
//         }}
//         className="absolute top-3 right-3 bg-gray-100 hover:bg-red-100 p-2 rounded-full text-xl z-10"
//       >
//         <IoClose />
//       </button>

//       {/* VIDEO */}
//       <video
//         src={selectedVideo}
//         controls
//         autoPlay
//         className="w-full rounded-lg"
//       />
//     </div>
//   </div>
// )}
//     </div>
//   );
// };

// export default Courses;

import { useEffect, useState } from "react";
import { db } from "../config/firebase";
import { collection, getDocs } from "firebase/firestore";
import { IoClose } from "react-icons/io5";
import { VscOpenPreview } from "react-icons/vsc";
import { useNavigate } from "react-router-dom";


const Courses = () => {
  const [courses, setCourses] = useState([]);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCourses = async () => {
      const snapshot = await getDocs(collection(db, "courses"));
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setCourses(data);
    };
    fetchCourses();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 p-6">
      <div className="flex justify-between items-center mb-8">
  <h1 className="text-3xl font-bold">📚 Explore Courses</h1>

  <button
    onClick={() => navigate("/add")}
    className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg shadow-md transition flex items-center gap-2"
  >
   Add Course
  </button>
</div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
  {courses.map(course => (
    <div
      key={course.id}
      className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
    >
      
      <img
        src={course.imageUrl}
        className="w-full h-52 object-cover"
      />

      <div className="p-4 space-y-2">
        <h2 className="font-semibold text-lg">{course.title}</h2>

        <p className="text-sm text-gray-500">
          {course.domain} • {course.level}
        </p>

        <p className="text-sm text-gray-700">
          📖 {course.lessons} lessons
        </p>

        <div className="pt-3">
          {course.videoUrl ? (
            <button
              onClick={() => setSelectedVideo(course.videoUrl)}
              className="w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg transition flex items-center justify-center gap-2"
            >
              <VscOpenPreview /> Watch Preview
            </button>
          ) : (
            <div className="w-full text-center text-sm text-gray-400 border border-dashed py-2 rounded-lg">
              No preview available
            </div>
          )}
        </div>
      </div>
    </div>
  ))}
</div>

   
      {selectedVideo && (
  <div
    className="fixed inset-0 bg-black/70 flex items-center justify-center z-50"
    onClick={() => setSelectedVideo(null)} 
  >
    <div
      className="relative bg-white rounded-xl w-[90%] max-w-3xl p-4"
      onClick={(e) => e.stopPropagation()} 
    >
      <button
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation(); 
          setSelectedVideo(null);
        }}
        className="absolute top-3 right-3 bg-gray-100 hover:bg-red-100 p-2 rounded-full text-xl z-50"
      >
        <IoClose />
      </button>


      <video
        src={selectedVideo}
        controls
        autoPlay
        className="w-full rounded-lg"
      />
    </div>
  </div>
)}
    </div>
  );
};

export default Courses;