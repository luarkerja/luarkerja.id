import React from 'react';
import { motion } from 'framer-motion';
import { Link } from '@tanstack/react-router';
import { IconArrowRight } from '@tabler/icons-react';

const Blog: React.FC = () => {
  const posts = [
    {
      id: 'solusi-teknologi',
      title: 'Luarkerja.id: Solusi Teknologi untuk Kebutuhan Digital Masa Kini',
      date: '25 April 2026',
      category: 'Pengumuman',
      excerpt:
        'Luarkerja.id hadir sebagai jawaban atas kebutuhan solusi teknologi yang terus berkembang di era digital. Berawal sebagai sebuah brand, Luarkerja.id dibangun dengan semangat untuk membantu individu, bisnis, dan organisasi...',
      image:
        'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800&h=400',
    },
    {
      id: 'placeholder-1',
      title: 'Membangun Arsitektur Cloud yang Tangguh untuk Enterprise',
      date: '20 April 2026',
      category: 'Engineering',
      excerpt:
        'Dalam dunia enterprise yang serba cepat, skalabilitas dan ketahanan infrastruktur menjadi prioritas utama. Pelajari bagaimana tim kami membangun sistem...',
      image:
        'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800&h=400',
    },
    {
      id: 'placeholder-2',
      title: 'Mengapa Desain UI/UX Adalah Kunci Retensi Pelanggan',
      date: '15 April 2026',
      category: 'Design',
      excerpt:
        'User interface yang indah tidak ada artinya tanpa user experience yang mulus. Temukan korelasi langsung antara desain yang tepat dengan kepuasan pelanggan...',
      image:
        'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=800&h=400',
    },
  ];

  return (
    <div className="w-full max-w-7xl mx-auto px-6 md:px-12 py-20">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-[#F5E8D8] mb-6">
          Blog & Updates
        </h1>
        <p className="text-lg text-[#C2B5A5] max-w-2xl mx-auto">
          Berita terbaru, artikel teknologi, dan wawasan seputar industri pengembangan perangkat
          lunak dari tim LuarKerja.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {posts.map((post, i) => (
          <motion.div
            key={post.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
          >
            <Link
              to="/blog/$slug"
              params={{ slug: post.id }}
              className="group h-full flex flex-col bg-white/5 backdrop-blur-xl rounded-3xl overflow-hidden border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.25)] hover:bg-white/10 transition-colors duration-300 relative z-10"
            >
              <div className="h-56 bg-[#333333] w-full overflow-hidden relative">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </div>
              <div className="p-8 flex flex-col flex-1">
                <span className="text-[#FF6F61] text-xs font-bold uppercase tracking-wider mb-3 block">
                  {post.category}
                </span>
                <h2 className="text-xl font-bold text-[#F5E8D8] mb-4 group-hover:text-[#FF6F61] transition-colors leading-snug">
                  {post.title}
                </h2>
                <p className="text-[#C2B5A5] text-sm mb-6 line-clamp-3 flex-1 leading-relaxed">
                  {post.excerpt}
                </p>
                <div className="flex items-center justify-between mt-auto pt-4 border-t border-[#3D3D3D]">
                  <span className="text-xs text-[#C2B5A5] font-medium">{post.date}</span>
                  <span className="text-xs font-bold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    Baca artikel <IconArrowRight size={14} />
                  </span>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Blog;
