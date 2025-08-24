  // "use client";

  // import { motion } from "framer-motion";
  // import ScrollToTop from "./ScrollToTop"; // pastikan path sesuai lokasi file

  // const Hero = () => {
  //   return (
  //     <>
  //       {/* HERO SECTION */}
  //       <section
  //         id="home"
  //         className="min-h-screen flex flex-col justify-center items-center text-center px-6"
  //         style={{
  //           backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('/hero/herofirst.png')`,
  //           backgroundSize: "cover",
  //           backgroundPosition: "center",
  //         }}
  //       >
  //         <motion.h1
  //           initial={{ opacity: 0, y: 50 }}
  //           animate={{ opacity: 1, y: 0 }}
  //           transition={{ duration: 1 }}
  //           className="text-4xl md:text-6xl font-extrabold text-yellow-50 leading-tight"
  //         >
  //           SELAMAT DATANG DI <br /> <br /> BENGKEL MOTOR AAN
  //         </motion.h1>
  //       </section>

  //       {/* SECTION TENTANG */}
  //       <section id="tentang" className="bg-[#fffb00] py-20 px-6 text-blue-700">
  //         <div className="max-w-3xl mx-auto text-center space-y-6">
  //           <h2 className="tentang text-3xl md:text-4xl font-bold">Tentang Bengkel Motor AAN </h2>
  //           <p className="text-lg leading-relaxed">
  //             Halo! Kami Bengkel Motor AAN, siap melayani kebutuhan perawatan,
  //             servis, dan perbaikan motor Anda dengan tenaga profesional dan
  //             layanan terbaik.
  //           </p>
  //         </div>
  //       </section>

  //       {/* SECTION MENGAPA */}
  //       <section id="mengapa" className="bg-[#1202e2] py-20 px-6 text-center">
  //         <motion.h2
  //           className="text-3xl md:text-4xl font-semibold text-amber-400 mb-12"
  //           initial={{ opacity: 0, y: 50 }}
  //           whileInView={{ opacity: 1, y: 0 }}
  //           transition={{ duration: 0.8 }}
  //           viewport={{ once: true }}
  //         >
  //           Mengapa Memilih Bengkel Motor AAN ?
  //         </motion.h2>

  //         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
  //           {[
  //             { title: "Mekanik Berpengalaman", desc: "Tim ahli dan terlatih" },
  //             { title: "Harga Terjangkau", desc: "Transparan & bersahabat" },
  //             { title: "Layanan Cepat", desc: "Servis tanpa ribet" },
  //           ].map((item, i) => (
  //             <motion.div
  //               key={i}
  //               className="bg-cyan-400/5 border border-amber-300 rounded-2xl p-6 text-white hover:bg-sky-200/20 transition"
  //               initial={{ opacity: 0, y: 40 }}
  //               whileInView={{ opacity: 1, y: 0 }}
  //               transition={{ duration: 0.5, delay: i * 0.1 }}
  //               viewport={{ once: true }}
  //             >
  //               <h3 className="text-xl font-semibold text-amber-200 mb-2">
  //                 {item.title}
  //               </h3>
  //               <p className="text-gray-300">{item.desc}</p>
  //             </motion.div>
  //           ))}
  //         </div>
  //       </section>

  //       {/* SECTION LAYANAN */}
  //       {/* SECTION LAYANAN */}
  // <section
  //   id="layanan"
  //   className="relative py-20 px-6 text-center text-white"
  //   style={{
  //     backgroundImage: `linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url('/hero/layananaanbengkel.png')`,
  //     backgroundSize: "cover",
  //     backgroundPosition: "center",
  //   }}
  // >
  //   <motion.h2
  //     className="text-3xl md:text-4xl font-semibold text-amber-400 mb-12"
  //     initial={{ opacity: 0, y: 50 }}
  //     whileInView={{ opacity: 1, y: 0 }}
  //     transition={{ duration: 0.8 }}
  //     viewport={{ once: true }}
  //   >
  //     Layanan Bengkel Motor AAN 
  //   </motion.h2>

  //   <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
  //     {[
  //       { title: "Servis Rutin", desc: "Ganti oli, tune up, pengecekan" },
  //       { title: "Perbaikan Mesin", desc: "Overhaul & reparasi" },
  //       { title: "Sparepart Asli", desc: "Suku cadang terpercaya" },
  //     ].map((item, i) => (
  //       <motion.div
  //         key={i}
  //         className="bg-black/40 border border-amber-300 rounded-2xl p-6 hover:bg-black/60 transition"
  //         initial={{ opacity: 0, y: 40 }}
  //         whileInView={{ opacity: 1, y: 0 }}
  //         transition={{ duration: 0.5, delay: i * 0.1 }}
  //         viewport={{ once: true }}
  //       >
  //         <h3 className="text-xl font-semibold text-amber-200 mb-2">
  //           {item.title}
  //         </h3>
  //         <p className="text-gray-200">{item.desc}</p>
  //       </motion.div>
  //     ))}
  //   </div>
  // </section>



  // <section
  //   id="galeri"
  //   className="relative py-20 px-6 text-center bg-[#1202e2] text-white"
  //   // style={{
  //   //   backgroundImage: `linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url('/hero/layananbg.png')`,
  //   //   backgroundSize: "cover",
  //   //   backgroundPosition: "center",
  //   // }}
  // >
  //   <motion.h2
  //     className="text-3xl md:text-4xl font-semibold text-amber-400 mb-12"
  //     initial={{ opacity: 0, y: 50 }}
  //     whileInView={{ opacity: 1, y: 0 }}
  //     transition={{ duration: 0.8 }}
  //     viewport={{ once: true }}
  //   >
  //     Galeri Bengkel Motor AAN
  //   </motion.h2>

  //   <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
  //     {[
  //       { title: "Servis Rutin", desc: "Ganti oli, tune up, pengecekan" },
  //       { title: "Perbaikan Mesin", desc: "Overhaul & reparasi" },
  //       { title: "Sparepart Asli", desc: "Suku cadang terpercaya" },
  //     ].map((item, i) => (
  //       <motion.div
  //         key={i}
  //         className="bg-black/40 border border-amber-300 rounded-2xl p-6 hover:bg-black/60 transition"
  //         initial={{ opacity: 0, y: 40 }}
  //         whileInView={{ opacity: 1, y: 0 }}
  //         transition={{ duration: 0.5, delay: i * 0.1 }}
  //         viewport={{ once: true }}
  //       >
  //         <h3 className="text-xl font-semibold text-amber-200 mb-2">
  //           {item.title}
  //         </h3>
  //         <p className="text-gray-200">{item.desc}</p>
  //       </motion.div>
  //     ))}
  //   </div>
  // </section>


  //       {/* SECTION KONTAK */}
  //       <section id="kontak" className="bg-amber-500 py-20 px-6 text-center text-white">
  //         <h2 className="text-3xl md:text-4xl font-bold mb-6">Hubungi Bengkel Motor AAN </h2>
  //         <p>Silakan hubungi kami untuk info lebih lanjut atau booking servis.</p>
  //       </section>
        

  //       {/* Tambahin ScrollToTop di sini */}
  //       <ScrollToTop />
  //     </>
  //   );
  // };

  // export default Hero;

  
  












//   "use client";

// import { motion } from "framer-motion";
// import { useState } from "react";   // <<< ini yang hilang kemarin
// import ScrollToTop from "./ScrollToTop"; // pastikan path sesuai lokasi file

// const Hero = () => {
//   // total 33 foto, nanti tinggal sesuaikan path-nya
//   const images = Array.from({ length: 33 }, (_, i) => `/hero/img${i + 1}.WEBP`);

//   const [currentPage, setCurrentPage] = useState(1);
//   const perPage = 15; // 3 kolom × 5 baris
//   const totalPages = Math.ceil(images.length / perPage);

//   // ambil data sesuai halaman
//   const start = (currentPage - 1) * perPage;
//   const currentImages = images.slice(start, start + perPage);

//   return (
//     <>
//     {/* HERO SECTION */}
// <section
//   id="home"
//   className="min-h-screen flex flex-col justify-center items-center text-center px-6"
//   style={{
//     backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('/hero/herofirst.png')`,
//     backgroundSize: "cover",
//     backgroundPosition: "center",
//   }}
// >
//   <motion.h1
//     initial={{ opacity: 0, y: 50 }}
//     animate={{ opacity: 1, y: 0 }}
//     transition={{ duration: 1 }}
//     className="text-4xl md:text-6xl font-extrabold text-yellow-50 leading-tight"
//   >
//     <h1 className="text-4xl md:text-6xl font-extrabold text-yellow-50 leading-tight">
//   SELAMAT DATANG DI <br /> BENGKEL MOTOR AAN
// </h1>

//   </motion.h1>

//   {/* Deskripsi */}
//   <motion.p
//     initial={{ opacity: 0 }}
//     animate={{ opacity: 1 }}
//     transition={{ delay: 1, duration: 1 }}
//     className="mt-6 text-base md:text-lg text-gray-200 max-w-2xl"
//   >
//     Menyediakan layanan perawatan, servis, dan perbaikan motor dengan standar profesional, cepat, dan transparan. Setiap kendaraan ditangani secara teliti agar selalu dalam kondisi prima dan siap mendukung aktivitas harian.
//   </motion.p>
// </section>


//       {/* SECTION TENTANG */}
//       {/* SECTION TENTANG */}
// <section id="tentang" className="bg-[#fffb00] py-20 px-6 text-blue-700">
//   <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
    
//     {/* Kolom Kiri (Logo) */}
//     <div className="flex justify-center">
//       <img 
//         src="/hero/bengkelaan.png" 
//         alt="Logo Bengkel Motor AAN" 
//         className="w-120 h-120"
//       />
//     </div>

//     {/* Kolom Kanan (Teks) */}
//     <div className="space-y-6 text-center md:text-left">
//       <h2 className="text-3xl md:text-4xl font-bold">
//         Tentang Bengkel Motor AAN
//       </h2>
//       <p className="text-lg leading-relaxed">
//         Bengkel Motor AAN berfokus pada kualitas, ketepatan waktu, serta kepuasan pelanggan. 
//         Dengan pengalaman dan keterampilan teknis yang mumpuni, setiap pekerjaan diselesaikan 
//         secara detail untuk memberikan hasil sesuai harapan.
//       </p>
//       <p className="text-lg leading-relaxed">
//         Motor diperlakukan bukan sekadar alat transportasi, melainkan aset penting yang perlu dijaga 
//         performanya. Layanan yang tersedia dirancang agar kendaraan selalu nyaman digunakan, aman 
//         dikendarai, dan tahan lama.
//       </p>
//     </div>
//   </div>
// </section>


//       {/* SECTION MENGAPA */}
//       <section id="mengapa" className="bg-[#1202e2] py-20 px-6 text-center">
//         <motion.h2
//           className="text-3xl md:text-4xl font-semibold text-amber-400 mb-12"
//           initial={{ opacity: 0, y: 50 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8 }}
//           viewport={{ once: true }}
//         >
//           Mengapa Memilih Bengkel Motor AAN ?
//         </motion.h2>

//         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
//           {[
//             { title: "Mekanik Berpengalaman", desc: "Tim ahli dan terlatih" },
//             { title: "Harga Terjangkau", desc: "Transparan & bersahabat" },
//             { title: "Layanan Cepat", desc: "Servis tanpa ribet" },
//           ].map((item, i) => (
//             <motion.div
//               key={i}
//               className="bg-cyan-400/5 border border-amber-300 rounded-2xl p-6 text-white hover:bg-sky-200/20 transition"
//               initial={{ opacity: 0, y: 40 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.5, delay: i * 0.1 }}
//               viewport={{ once: true }}
//             >
//               <h3 className="text-xl font-semibold text-amber-200 mb-2">
//                 {item.title}
//               </h3>
//               <p className="text-gray-300">{item.desc}</p>
//             </motion.div>
//           ))}
//         </div>
//       </section>

//       {/* SECTION LAYANAN */}
//       <section
//         id="layanan"
//         className="relative py-20 px-6 text-center text-white"
//         style={{
//           backgroundImage: `linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url('/hero/layananaanbengkel.png')`,
//           backgroundSize: "cover",
//           backgroundPosition: "center",
//         }}
//       >
//         <motion.h2
//           className="text-3xl md:text-4xl font-semibold text-amber-400 mb-12"
//           initial={{ opacity: 0, y: 50 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8 }}
//           viewport={{ once: true }}
//         >
//           Layanan Bengkel Motor AAN
//         </motion.h2>

//         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
//           {[
//             { title: "Servis Rutin", desc: "Ganti oli, tune up, pengecekan" },
//             { title: "Perbaikan Mesin", desc: "Overhaul & reparasi" },
//             { title: "Service Injeksi", desc: "pemeriksaan dan pembersihan sistem injeksi modern." },
//           ].map((item, i) => (
//             <motion.div
//               key={i}
//               className="bg-black/40 border border-amber-300 rounded-2xl p-6 hover:bg-black/60 transition"
//               initial={{ opacity: 0, y: 40 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.5, delay: i * 0.1 }}
//               viewport={{ once: true }}
//             >
//               <h3 className="text-xl font-semibold text-amber-200 mb-2">
//                 {item.title}
//               </h3>
//               <p className="text-gray-200">{item.desc}</p>
//             </motion.div>
//           ))}
//         </div>
//       </section>







//       {/* ==== Bagian Galeri ==== */}
//       <section
//         id="galeri"
//         className="relative py-20 px-6 text-center bg-[#1202e2] text-white"
//       >
//         <motion.h2
//           className="text-3xl md:text-4xl font-semibold text-amber-400 mb-12"
//           initial={{ opacity: 0, y: 50 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8 }}
//           viewport={{ once: true }}
//         >
//           Galeri Bengkel Motor AAN
//         </motion.h2>

//         {/* Grid Foto */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
//           {currentImages.map((src, i) => (
//           <motion.div
//   key={i}
//   className="overflow-hidden rounded-2xl border border-amber-300 bg-[#a6ff00] aspect-[4/5]"
//   initial={{ opacity: 0, scale: 0.9 }}
//   whileInView={{ opacity: 1, scale: 1 }}
//   transition={{ duration: 0.4, delay: i * 0.05 }}
//   viewport={{ once: true }}
// >
//   <img
//     src={src}
//     alt={`Galeri ${i + 1}`}
//   />
// </motion.div>

//           ))}
//         </div>

//         {/* Pagination */}
//         <div className="flex justify-center mt-10 gap-3">
//           {Array.from({ length: totalPages }, (_, i) => (
//             <button
//               key={i}
//               onClick={() => setCurrentPage(i + 1)}
//               className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${
//                 currentPage === i + 1
//                   ? "bg-amber-400 text-blue-900"
//                   : "bg-white/20 hover:bg-white/30"
//               }`}
//             >
//               {`Halaman ${i + 1}`}
//             </button>
//           ))}
//         </div>
//       </section>

      

//          <section
//         id="kontak"
//         className="min-h-screen flex flex-col justify-center items-center text-center px-2"
//         style={{
//           backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('/hero/hubungi-gambar.png')`,
//           backgroundSize: "cover",
//           backgroundPosition: "center",
//         }}
//       >
//         <motion.h1
//           initial={{ opacity: 0, y: 50 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 1 }}
//           className="text-4xl md:text-6xl font-extrabold text-yellow-50 leading-tight"
//         >
//           <h2 className="text-3xl md:text-7xl font-bold mb-6">
//           Hubungi Bengkel Motor AAN
//         </h2>
//         <p className="text-1xl md:text-xl font-bold mb-6" >
//           Silakan hubungi untuk info lebih lanjut atau booking servis.</p>
//         <p className="text-1xl md:text-xl font-bold mb-6" >
//           Whatspp : 082233522509</p>
//         </motion.h1>
//       </section>

//       {/* Scroll to Top */}
//       <ScrollToTop />
//     </>
//   );
// };

// export default Hero;








































"use client";

import { motion } from "framer-motion";
import { useState } from "react";  
import ScrollToTop from "./ScrollToTop";

const Hero = () => {
  const images = Array.from({ length: 33 }, (_, i) => `/hero/img${i + 1}.WEBP`);

  const [currentPage, setCurrentPage] = useState(1);
  const perPage = 15;
  const totalPages = Math.ceil(images.length / perPage);
  const start = (currentPage - 1) * perPage;
  const currentImages = images.slice(start, start + perPage);

  return (
    <>
      {/* HERO SECTION */}
      <section
        id="home"
        className="min-h-screen flex flex-col justify-center items-center text-center px-6"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('/hero/herofirst.png')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Hanya gunakan motion.h1 tanpa nested h1 */}
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-4xl md:text-6xl font-extrabold text-yellow-50 leading-tight"
        >
          SELAMAT DATANG DI <br /> BENGKEL MOTOR AAN
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="mt-6 text-base md:text-lg text-gray-200 max-w-2xl"
        >
          Menyediakan layanan perawatan, servis, dan perbaikan motor dengan standar profesional, cepat, dan transparan. Setiap kendaraan ditangani secara teliti agar selalu dalam kondisi prima dan siap mendukung aktivitas harian.
        </motion.p>
      </section>

      {/* SECTION TENTANG */}
      <section id="tentang" className="bg-[#fffb00] py-20 px-6 text-blue-700">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div className="flex justify-center">
            <img 
              src="/hero/bengkelaan.png" 
              alt="Logo Bengkel Motor AAN" 
              className="w-120 h-120"
            />
          </div>
          <div className="space-y-6 text-center md:text-left">
            <h2 className="text-3xl md:text-4xl font-bold">
              Tentang Bengkel Motor AAN
            </h2>
            <p className="text-lg leading-relaxed">
              Bengkel Motor AAN berfokus pada kualitas, ketepatan waktu, serta kepuasan pelanggan. Dengan pengalaman dan keterampilan teknis yang mumpuni, setiap pekerjaan diselesaikan secara detail untuk memberikan hasil sesuai harapan.
            </p>
            <p className="text-lg leading-relaxed">
              Motor diperlakukan bukan sekadar alat transportasi, melainkan aset penting yang perlu dijaga performanya. Layanan yang tersedia dirancang agar kendaraan selalu nyaman digunakan, aman dikendarai, dan tahan lama.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION MENGAPA */}
      <section id="mengapa" className="bg-[#1202e2] py-20 px-6 text-center">
        <motion.h2
          className="text-3xl md:text-4xl font-semibold text-amber-400 mb-12"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          Mengapa Memilih Bengkel Motor AAN ?
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {[{ title: "Mekanik Berpengalaman", desc: "Tim ahli dan terlatih" },
            { title: "Harga Terjangkau", desc: "Transparan & bersahabat" },
            { title: "Layanan Cepat", desc: "Servis tanpa ribet" }
          ].map((item, i) => (
            <motion.div
              key={i}
              className="bg-cyan-400/5 border border-amber-300 rounded-2xl p-6 text-white hover:bg-sky-200/20 transition"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
            >
              <h3 className="text-xl font-semibold text-amber-200 mb-2">
                {item.title}
              </h3>
              <p className="text-gray-300">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* SECTION LAYANAN */}
      <section
        id="layanan"
        className="relative py-20 px-6 text-center text-white"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url('/hero/layananaanbengkel.png')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <motion.h2
          className="text-3xl md:text-4xl font-semibold text-amber-400 mb-12"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          Layanan Bengkel Motor AAN
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {[{ title: "Servis Rutin", desc: "Ganti oli, tune up, pengecekan" },
            { title: "Perbaikan Mesin", desc: "Overhaul & reparasi" },
            { title: "Service Injeksi", desc: "pemeriksaan dan pembersihan sistem injeksi modern." }
          ].map((item, i) => (
            <motion.div
              key={i}
              className="bg-black/40 border border-amber-300 rounded-2xl p-6 hover:bg-black/60 transition"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
            >
              <h3 className="text-xl font-semibold text-amber-200 mb-2">
                {item.title}
              </h3>
              <p className="text-gray-200">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* BAGIAN GALERI */}
      <section
        id="galeri"
        className="relative py-20 px-6 text-center bg-[#1202e2] text-white"
      >
        <motion.h2
          className="text-3xl md:text-4xl font-semibold text-amber-400 mb-12"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          Galeri Bengkel Motor AAN
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {currentImages.map((src, i) => (
            <motion.div
              key={i}
              className="overflow-hidden rounded-2xl border border-amber-300 bg-[#a6ff00] aspect-[4/5]"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              viewport={{ once: true }}
            >
              <img src={src} alt={`Galeri ${i + 1}`} />
            </motion.div>
          ))}
        </div>

        <div className="flex justify-center mt-10 gap-3">
          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i}
              onClick={() => setCurrentPage(i + 1)}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${
                currentPage === i + 1
                  ? "bg-amber-400 text-blue-900"
                  : "bg-white/20 hover:bg-white/30"
              }`}
            >
              {`Halaman ${i + 1}`}
            </button>
          ))}
        </div>
      </section>

      {/* SECTION KONTAK */}
      <section
        id="kontak"
        className="min-h-screen flex flex-col justify-center items-center text-center px-2"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('/hero/hubungi-gambar.png')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-4xl md:text-6xl font-extrabold text-yellow-50 leading-tight mb-6"
        >
          Hubungi Bengkel Motor AAN
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="text-1xl md:text-xl font-bold mb-6 text-yellow-50"
        >
          Silakan hubungi untuk info lebih lanjut atau booking servis.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="text-1xl md:text-xl font-bold mb-6 text-yellow-50"
        >
          WhatsApp : 082233522509
        </motion.p>
      </section>

      {/* Scroll to Top */}
      <ScrollToTop />
    </>
  );
};

export default Hero;
