import React from 'react';
import { motion } from 'framer-motion';
import { Link } from '@tanstack/react-router';
import { IconArrowLeft } from '@tabler/icons-react';

const BlogDetail: React.FC = () => {
  // If we had multiple blogs, we could use the slug to fetch the content.
  // const { slug } = useParams({ strict: false });

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="w-full max-w-4xl mx-auto px-6 md:px-12 py-20 relative z-10"
    >
      <div className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl p-8 md:p-16 shadow-[0_8px_32px_rgba(0,0,0,0.25)]">
      <div className="mb-10">
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#C2B5A5] hover:text-[#F5E8D8] transition-colors"
        >
          <IconArrowLeft size={16} /> Kembali ke daftar artikel
        </Link>
      </div>

      <article className="prose prose-lg md:prose-xl max-w-none">
        <header className="mb-12 border-b border-[#3D3D3D] pb-10 text-center">
          <p className="text-sm font-semibold text-[#FF6F61] tracking-wider uppercase mb-4">
            Pengumuman
          </p>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-[#F5E8D8] leading-tight mb-6">
            Luarkerja.id: Solusi Teknologi untuk Kebutuhan Digital Masa Kini
          </h1>
          <p className="text-[#C2B5A5]">Diterbitkan pada 25 April 2026</p>
        </header>

        <div className="space-y-6 text-[#F5E8D8]/80 leading-relaxed text-lg">
          <p>
            Luarkerja.id hadir sebagai jawaban atas kebutuhan solusi teknologi yang terus berkembang
            di era digital. Berawal sebagai sebuah brand, Luarkerja.id dibangun dengan semangat
            untuk membantu individu, bisnis, dan organisasi dalam memanfaatkan teknologi secara
            lebih efektif, efisien, dan tepat guna.
          </p>

          <p>
            Di tahap awal ini, Luarkerja.id berfokus pada penyediaan berbagai layanan teknologi yang
            relevan dengan kebutuhan saat ini. Mulai dari pengembangan aplikasi berbasis website dan
            Android, hingga implementasi solusi cloud yang fleksibel dan scalable. Setiap layanan
            dirancang untuk mendukung transformasi digital yang berkelanjutan.
          </p>

          <p>
            Selain pengembangan produk, Luarkerja.id juga menyediakan layanan konsultasi teknologi.
            Layanan ini membantu klien dalam merancang strategi digital, memilih teknologi yang
            sesuai, serta mengoptimalkan sistem yang sudah ada. Tidak berhenti di situ, Luarkerja.id
            juga menangani perbaikan dan maintenance perangkat IT guna memastikan operasional tetap
            berjalan lancar tanpa hambatan teknis.
          </p>

          <p>
            Kami memahami bahwa setiap kebutuhan teknologi memiliki karakteristik yang berbeda. Oleh
            karena itu, Luarkerja.id mengedepankan pendekatan yang adaptif dan solutif, dengan fokus
            pada hasil nyata yang dapat dirasakan langsung oleh klien.
          </p>

          <p>
            Luarkerja.id bukan hanya tentang membangun produk digital, tetapi tentang menghadirkan
            solusi yang mampu mendorong pertumbuhan dan efisiensi di tengah perubahan teknologi yang
            dinamis. Ke depan, Luarkerja.id berkomitmen untuk terus berkembang, memperluas jangkauan
            layanan, dan bertransformasi menjadi entitas yang lebih besar.
          </p>

          <blockquote className="border-l-4 border-[#555555] pl-6 italic font-medium text-[#F5E8D8] mt-10 mb-10 text-2xl font-serif">
            Luarkerja.id — Solusi Teknologi, Tanpa Batas.
          </blockquote>
        </div>
      </article>
      </div>
    </motion.div>
  );
};

export default BlogDetail;
