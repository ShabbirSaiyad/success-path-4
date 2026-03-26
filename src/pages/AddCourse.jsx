
import { useState } from "react";
import { db } from "../config/firebase";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import toast from "react-hot-toast";

const AddCourse = () => {
  const [form, setForm] = useState({
    title: "",
    lessons: "",
    level: "Beginner",
    domain: ""
  });

  const [image, setImage] = useState(null);
  const [video, setVideo] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [loading, setLoading] = useState(false);

  const uploadToCloudinary = async (file, type) => {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", "rwtvfcvi");

    const url =
      type === "video"
        ? `https://api.cloudinary.com/v1_1/dd2ytfo60/video/upload`
        : `https://api.cloudinary.com/v1_1/dd2ytfo60/image/upload`;

    const res = await fetch(url, {
      method: "POST",
      body: formData
    });

    const data = await res.json();
    // console.log("Cloudinary response:", data);
    return data.secure_url;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (!image) {

        toast.error("Image is required!");
        return;
      }

      const imageUrl = await uploadToCloudinary(image, "image");

      let videoUrl = "";
      if (video) {
        videoUrl = await uploadToCloudinary(video, "video");
      }

      await addDoc(collection(db, "courses"), {
        ...form,
        lessons: Number(form.lessons),
        imageUrl,
        videoUrl,
        createdAt: serverTimestamp()
      });

      toast.success("Course is successfully added!");

      setForm({ title: "", lessons: "", level: "Beginner", domain: "" });
      setImage(null);
      setVideo(null);
      setImagePreview(null);

    } catch (err) {
      //   console.error(err);
      toast.error("Upload fails!");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex justify-center items-center">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-lg space-y-5"
      >
        <h2 className="text-2xl font-bold text-center"> Add New Course</h2>


        <div>
          <label className="block text-sm font-medium">Course Title <p className="text-red-500 inline">*</p></label>
          <input
            type="text"
            name="title"
            value={form.title}
            onChange={(e) =>
              setForm({ ...form, title: e.target.value })
            }
            className="w-full border p-2 rounded mt-1 focus:ring-2 focus:ring-blue-400"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium">Lessons <p className="text-red-500 inline">*</p></label>
          <input
            type="number"
            name="lessons"
            value={form.lessons}
            onChange={(e) =>
              setForm({ ...form, lessons: e.target.value })
            }
            className="w-full border p-2 rounded mt-1"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium">Level <p className="text-red-500 inline">*</p></label>
          <select
            value={form.level}
            onChange={(e) =>
              setForm({ ...form, level: e.target.value })
            }
            className="w-full border p-2 rounded mt-1"
          >
            <option>Beginner</option>
            <option>Intermediate</option>
            <option>Advanced</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium">Domain <p className="text-red-500 inline">*</p></label>
          <input
            type="text"
            value={form.domain}
            onChange={(e) =>
              setForm({ ...form, domain: e.target.value })
            }
            className="w-full border p-2 rounded mt-1"
          />
        </div>


        <div className="space-y-2">
          <label className="block text-sm font-semibold text-gray-700">
            Course Image <p className="text-red-500 inline">*</p>
          </label>

          <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 transition">
            <span className="text-gray-500 text-sm">
              Click to upload image
            </span>
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files[0];
                setImage(file);
                setImagePreview(URL.createObjectURL(file));
              }}
            />
          </label>

          {imagePreview && (
            <div className="relative">
              <img
                src={imagePreview}
                className="mt-2 h-44 w-full object-cover rounded-lg shadow-md border"
              />
              <button
                onClick={() => {
                  setImage(null);
                  setImagePreview(null);
                }}
                className="absolute top-2 right-2 bg-white p-1 rounded-full shadow hover:bg-red-100"
              >
                ❌
              </button>
            </div>
          )}
        </div>

        {/* VIDEO UPLOAD */}
        <div className="space-y-2">
          <label className="block text-sm font-semibold text-gray-700">
            Course Video (Optional)
          </label>

          <label className="flex flex-col items-center justify-center w-full h-28 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 transition">
            <span className="text-gray-500 text-sm">
              Click to upload video
            </span>
            <input
              type="file"
              accept="video/*"
              className="hidden"
              onChange={(e) => setVideo(e.target.files[0])}
            />
          </label>

          {video && (
            <div className="flex items-center justify-between bg-gray-100 p-2 rounded-md">
              <span className="text-sm text-gray-700 truncate">
                🎥 {video.name}
              </span>
              <button
                onClick={() => setVideo(null)}
                className="text-red-500 hover:text-red-700"
              >
                Remove
              </button>
            </div>
          )}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition"
        >
          {loading ? "Uploading..." : "Add Course"}
        </button>
      </form>
    </div>
  );
};

export default AddCourse;