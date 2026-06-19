import dataScienceImg from "../assets/datascience.png";
import analysisImg from "../assets/Master data Analysis.png";
import marketingImg from "../assets/Grow your own business.png";
import softwareImg from "../assets/Become full stack developer.png";
function FeaturedCourses() { 

  const courses = [
  {
    title: "Data Science",
    image: dataScienceImg,
    rating: "4.8",
  },
  {
    title: "Data Analysis",
    image: analysisImg,
    rating: "4.7",
  },
  {
    title: "Digital Marketing",
    image: marketingImg,
    rating: "4.9",
  },
  {
    title: "Software Development",
    image: softwareImg,
    rating: "5.0",
  },
];
  
  return (
     <section className="relative min-h-screen overflow-hidden bg-gradient-to-b from-white via-orange-50 to-white py-20">

      <div className="absolute top-20 right-20 w-72 h-72 bg-orange-300 opacity-20 blur-[120px] rounded-full"></div>

      <div className="absolute bottom-20 left-20 w-80 h-80 bg-purple-300 opacity-20 blur-[150px] rounded-full"></div>

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-orange-200 opacity-10 blur-[180px] rounded-full"></div>


      <div className="max-w-[1500px] mx-auto px-6">

        <div className="flex justify-center mb-4">
          <span className="bg-orange-100 text-orange-600 px-6 py-2 rounded-full font-semibold">
            ⭐ LEARN. GROW. SUCCEED
          </span>
        </div>

        <h1 className="text-center text-6xl font-bold">
          Featured{" "}
          <span className="bg-gradient-to-r from-orange-500 to-yellow-400 bg-clip-text text-transparent">
          Courses
          </span>
        </h1>

        <p className="text-center text-gray-500 text-xl mt-4">
          Handpicked courses to accelerate your career and personal growth
        </p>
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

{/* CARD 1 */}
<div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-lg p-6 border border-gray-100 min-h-[520px] hover:-translate-y-2 hover:shadow-2xl transition-all duration-500">
  <div className="flex justify-between mb-4">
    <span className="bg-purple-100 text-purple-600 px-4 py-2 rounded-full text-sm">
      Data Science
    </span>
    <span className="font-bold">⭐ 4.8</span>
  </div>

  <img src={dataScienceImg} alt="" className="w-full h-52 object-cover rounded-2xl" />

  <h2 className="text-2xl font-bold mt-4">Data Science</h2>

  <p className="text-gray-500 mt-2 min-h-[60px]">
    Build models and extract insights from real-world data.
  </p>

  <hr className="my-4" />

  <div className="flex justify-between">
    <div>
      <p className="font-semibold">👨‍🎓 150.3K+</p>
      <p className="text-sm text-gray-500">Students Enrolled</p>
    </div>

    <div>
      <p className="font-semibold">⏱ 45 Hours</p>
      <p className="text-sm text-gray-500">Duration</p>
    </div>
  </div>

  <div className="mt-4">
    <span className="bg-orange-100 text-orange-600 px-4 py-2 rounded-full text-sm">
      Intermediate
    </span>
  </div>

  <button className="w-full mt-6 bg-orange-500 text-white py-4 rounded-xl">
    Start Learning →
  </button>
</div>

{/* CARD 2 */}
<div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-lg p-6 border border-gray-100 min-h-[520px] hover:-translate-y-2 hover:shadow-2xl transition-all duration-500">
  <div className="flex justify-between mb-4">
    <span className="bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm">
      Data Analysis
    </span>
    <span className="font-bold">⭐ 4.7</span>
  </div>

  <img src={analysisImg} alt="" className="w-full h-52 object-cover rounded-2xl" />

  <h2 className="text-2xl font-bold mt-4">Data Analysis</h2>

  <p className="text-gray-500 mt-2 min-h-[60px]">
    Clean, visualize and analyze data.
  </p>

  <hr className="my-4" />

  <div className="flex justify-between">
    <div>
      <p className="font-semibold">👨‍🎓 98.5K+</p>
      <p className="text-sm text-gray-500">Students Enrolled</p>
    </div>

    <div>
      <p className="font-semibold">⏱ 35 Hours</p>
      <p className="text-sm text-gray-500">Duration</p>
    </div>
  </div>

  <div className="mt-4">
    <span className="bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm">
      Beginner
    </span>
  </div>

  <button className="w-full mt-6 bg-orange-500 text-white py-4 rounded-xl">
    Start Learning →
  </button>
</div>

{/* CARD 3 */}
<div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-lg p-6 border border-gray-100 min-h-[520px] hover:-translate-y-2 hover:shadow-2xl transition-all duration-500">
  <div className="flex justify-between mb-4">
    <span className="bg-green-100 text-green-600 px-4 py-2 rounded-full text-sm">
      Digital Marketing
    </span>
    <span className="font-bold">⭐ 4.9</span>
  </div>

  <img src={marketingImg} alt="" className="w-full h-52 object-cover rounded-2xl" />

  <h2 className="text-2xl font-bold mt-4">Digital Marketing</h2>

  <p className="text-gray-500 mt-2 min-h-[60px]">
    Grow with SEO and social media ads.
  </p>

  <hr className="my-4" />

  <div className="flex justify-between">
    <div>
      <p className="font-semibold">👨‍🎓 265.7K+</p>
      <p className="text-sm text-gray-500">Students Enrolled</p>
    </div>

    <div>
      <p className="font-semibold">⏱ 40 Hours</p>
      <p className="text-sm text-gray-500">Duration</p>
    </div>
  </div>

  <div className="mt-4">
    <span className="bg-green-100 text-green-600 px-4 py-2 rounded-full text-sm">
      Beginner
    </span>
  </div>

  <button className="w-full mt-6 bg-orange-500 text-white py-4 rounded-xl">
    Start Learning →
  </button>
</div>

{/* CARD 4 */}
<div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-lg p-6 border border-gray-100 min-h-[520px] hover:-translate-y-2 hover:shadow-2xl transition-all duration-500">
  <div className="flex justify-between mb-4">
    <span className="bg-purple-100 text-purple-600 px-4 py-2 rounded-full text-sm">
      Software Development
    </span>
    <span className="font-bold">⭐ 5.0</span>
  </div>

  <img src={softwareImg} alt="" className="w-full h-52 object-cover rounded-2xl" />

  <h2 className="text-2xl font-bold mt-4">Software Development</h2>

  <p className="text-gray-500 mt-2 min-h-[60px]">
    Full-stack development training.
  </p>

  <hr className="my-4" />

  <div className="flex justify-between">
    <div>
      <p className="font-semibold">👨‍🎓 73.4K+</p>
      <p className="text-sm text-gray-500">Students Enrolled</p>
    </div>

    <div>
      <p className="font-semibold">⏱ 80 Hours</p>
      <p className="text-sm text-gray-500">Duration</p>
    </div>
  </div>

  <div className="mt-4">
    <span className="bg-purple-100 text-purple-600 px-4 py-2 rounded-full text-sm">
      Advanced
    </span>
  </div>

  <button className="w-full mt-6 bg-orange-500 text-white py-4 rounded-xl">
    Start Learning →
  </button>
</div>

</div>
</div>

    

    </section>
  );
}

export default FeaturedCourses;