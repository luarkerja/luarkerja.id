import React from 'react';
import { useTranslation } from 'react-i18next';
import { IconTarget, IconStar, IconRocket, IconShieldCheck, IconMessageCircle } from '@tabler/icons-react';
import { motion } from 'framer-motion';
import TiltCard from '../components/TiltCard';

const Home: React.FC = () => {
  const { t } = useTranslation();

  return (
    <div className="w-full flex flex-col gap-32 pb-20 pt-10">
      {/* SECTION 1: Hero */}
      <section className="relative flex flex-col items-center text-center px-6">
        {/* Grid Background */}
        <div className="absolute inset-0 -top-40 -z-10 h-[150%] w-screen -ml-[50vw] left-1/2 bg-[linear-gradient(to_right,rgba(245,232,216,0.025)_1px,transparent_1px),linear-gradient(to_bottom,rgba(245,232,216,0.025)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none"></div>

        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-[#F5E8D8] max-w-4xl mb-6">
          {t('home.heroTitle', 'Where technology meets opportunity')}
        </h1>
        <p className="text-lg md:text-xl text-[#C2B5A5] max-w-2xl mb-16">
          {t(
            'home.heroSubtitle',
            'LuarKerja is your bridge to the most complex enterprise architecture. Moving every organization workflow to a digital-first world.',
          )}
        </p>

        {/* Hero Masonry Grid */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
          }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full"
        >
          {/* Col 1 */}
          <div className="flex flex-col gap-6" style={{ perspective: '1000px' }}>
            <TiltCard
              variants={{
                hidden: { opacity: 0, y: 40 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
              }}
              className="w-full h-[400px] md:h-[600px] rounded-3xl overflow-hidden bg-white/5 backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.25)] p-6 flex flex-col relative cursor-pointer"
            >
              {/* Terminal Window Animation */}
              <div className="flex gap-2 mb-8">
                <div className="w-3 h-3 rounded-full bg-gray-700"></div>
                <div className="w-3 h-3 rounded-full bg-gray-700"></div>
                <div className="w-3 h-3 rounded-full bg-gray-700"></div>
              </div>
              <div className="font-mono text-sm space-y-4 flex-1">
                {[
                  { text: '> npm run deploy --production', color: 'text-[#C2B5A5]', delay: 0 },
                  {
                    text: '✓ Compiling architecture blueprints...',
                    color: 'text-[#DAA520]',
                    delay: 0.5,
                  },
                  { text: '✓ Analyzing digital workflow...', color: 'text-[#DAA520]', delay: 1 },
                  {
                    text: '✓ Deploying to global edge network...',
                    color: 'text-[#DAA520]',
                    delay: 1.5,
                  },
                  { text: ' ', color: 'text-transparent', delay: 2 },
                  { text: 'SYSTEM ONLINE.', color: 'text-[#F5E8D8] font-bold', delay: 2.5 },
                  { text: 'Routing traffic at 400Gbps...', color: 'text-[#C2B5A5]', delay: 3 },
                ].map((line) => (
                  <motion.div
                    key={line.delay}
                    initial={{ opacity: 0, filter: 'blur(4px)' }}
                    animate={{ opacity: 1, filter: 'blur(0px)' }}
                    transition={{
                      duration: 0.5,
                      delay: line.delay,
                      repeat: Infinity,
                      repeatDelay: 5,
                    }}
                    className={`${line.color}`}
                  >
                    {line.text}
                  </motion.div>
                ))}
              </div>

              {/* Blinking Cursor */}
              <motion.div
                animate={{ opacity: [1, 0] }}
                transition={{ duration: 0.8, repeat: Infinity }}
                className="w-2.5 h-5 bg-white/30 mt-2"
              />
            </TiltCard>
          </div>
          {/* Col 2 */}
          <div className="flex flex-col gap-6" style={{ perspective: '1000px' }}>
            <TiltCard
              variants={{
                hidden: { opacity: 0, y: 40 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
              }}
              className="w-full h-[250px] md:h-[288px] rounded-3xl bg-[#FF6F61]/80 backdrop-blur-xl border border-white/20 hover:bg-[#FF4500]/90 p-8 flex flex-col justify-between text-[#F5E8D8] text-left cursor-pointer shadow-[0_8px_32px_rgba(255,111,97,0.2)]"
            >
              <span className="text-6xl font-bold">90%</span>
              <span className="text-xl font-medium">Faster Integration Times</span>
            </TiltCard>
            <TiltCard
              variants={{
                hidden: { opacity: 0, y: 40 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
              }}
              className="w-full h-[250px] md:h-[288px] rounded-3xl overflow-hidden bg-[#1C1C1C]/40 backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.25)] p-8 flex flex-col relative cursor-pointer"
            >
              {/* Animated Chart */}
              <div className="mb-4">
                <h4 className="text-sm font-bold text-[#C2B5A5] uppercase tracking-wider">
                  System Load
                </h4>
                <p className="text-3xl font-bold text-[#F5E8D8]">12,492 req/s</p>
              </div>
              <div className="flex-1 flex items-end justify-between gap-2 mt-4">
                {[40, 60, 45, 80, 50, 100, 70, 85, 41].map((height) => (
                  <motion.div
                    key={height}
                    className="w-full bg-gradient-to-t from-gray-200 to-gray-300 rounded-t-md"
                    initial={{ height: '10%' }}
                    animate={{ height: [`${height}%`, `${height - 20}%`, `${height}%`] }}
                    transition={{
                      duration: 2 + (height % 5) * 0.2,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  />
                ))}
              </div>
            </TiltCard>
          </div>
          {/* Col 3 */}
          <div className="flex flex-col gap-6" style={{ perspective: '1000px' }}>
            <TiltCard
              variants={{
                hidden: { opacity: 0, y: 40 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
              }}
              className="w-full h-[250px] md:h-[288px] rounded-3xl overflow-hidden bg-[#1C1C1C]/40 backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.25)] p-6 relative flex flex-col justify-center cursor-pointer"
            >
              {/* Code Snippet Animation */}
              <div className="font-mono text-xs leading-loose">
                {[
                  { text: "import { Platform } from '@luarkerja/core';", color: 'text-[#FF6F61]', delay: 0 },
                  { text: ' ', color: '', delay: 0.3 },
                  { text: 'export const init = async () => {', color: 'text-[#DAA520]', delay: 0.6 },
                  {
                    text: '  const node = await Platform.connect();',
                    color: 'text-[#F5E8D8]/80',
                    indent: true,
                    delay: 0.9
                  },
                  { text: '  return node.optimize();', color: 'text-[#FF6F61]', indent: true, delay: 1.2 },
                  { text: '};', color: 'text-[#DAA520]', delay: 1.5 },
                ].map((line) => (
                  <motion.div
                    key={line.delay}
                    initial={{ width: 0, opacity: 0 }}
                    animate={{ width: '100%', opacity: 1 }}
                    transition={{ duration: 1, delay: line.delay, repeat: Infinity, repeatDelay: 4 }}
                    className={`${line.color} whitespace-nowrap overflow-hidden ${line.indent ? 'ml-4' : ''}`}
                  >
                    {line.text}
                  </motion.div>
                ))}
              </div>
            </TiltCard>
            <TiltCard
              variants={{
                hidden: { opacity: 0, y: 40 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
              }}
              className="w-full h-[250px] md:h-[288px] rounded-3xl bg-[#DAA520]/20 backdrop-blur-xl border border-[#DAA520]/30 hover:bg-[#DAA520]/30 p-8 flex flex-col justify-between text-[#F5E8D8] text-left cursor-pointer shadow-[0_8px_32px_rgba(218,165,32,0.15)]"
            >
              <span className="text-6xl font-bold">50%</span>
              <span className="text-xl font-medium">Faster Response Times</span>
            </TiltCard>
          </div>
        </motion.div>
      </section>

      {/* SECTION 2: Making software better */}
      <section className="px-6 md:px-12 flex flex-col gap-16">
        <div className="flex flex-col md:flex-row justify-between gap-12 items-start">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-[#F5E8D8] max-w-md">
            {t('home.betterTitle', 'Making software better for everyone')}
          </h2>
          <div className="max-w-xl text-[#C2B5A5] space-y-4">
            <p>
              {t(
                'home.betterP1',
                'What began as a simple internal project has grown into a global platform trusted by thousands of companies. From our humble beginnings to becoming a leader in SaaS innovation, our journey has been defined by passion, collaboration, and a relentless drive to make a difference.',
              )}
            </p>
            <p>
              {t(
                'home.betterP2',
                'We aim to simplify complex processes, enabling businesses to focus on what matters most: their goals and customers. By delivering powerful yet user-friendly software solutions, we are redefining productivity and innovation for teams of all sizes.',
              )}
            </p>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-8 border-t border-[#3D3D3D]">
          <div>
            <h3 className="text-4xl font-bold text-[#F5E8D8] mb-2">90M</h3>
            <p className="text-sm text-[#C2B5A5] uppercase tracking-wide">Lines of code</p>
          </div>
          <div>
            <h3 className="text-4xl font-bold text-[#F5E8D8] mb-2">95%</h3>
            <p className="text-sm text-[#C2B5A5] uppercase tracking-wide">Customer satisfaction</p>
          </div>
          <div>
            <h3 className="text-4xl font-bold text-[#F5E8D8] mb-2">77%</h3>
            <p className="text-sm text-[#C2B5A5] uppercase tracking-wide">Revenue growth</p>
          </div>
          <div>
            <h3 className="text-4xl font-bold text-[#F5E8D8] mb-2">5k+</h3>
            <p className="text-sm text-[#C2B5A5] uppercase tracking-wide">Active clients</p>
          </div>
        </div>
      </section>

      {/* SECTION 3: Core Values */}
      <section className="px-6 md:px-12 text-center bg-white/5 backdrop-blur-2xl border border-white/10 py-20 rounded-3xl shadow-[0_8px_32px_rgba(0,0,0,0.25)] mx-4 md:mx-0">
        <h2 className="text-4xl font-bold tracking-tight text-[#F5E8D8] mb-4">Our core values</h2>
        <p className="text-[#C2B5A5] max-w-2xl mx-auto mb-16">
          We believe in forging strong relationships with our customers, partners, and employees
          based on trust and mutual respect.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 text-left">
          <div>
            <IconRocket className="text-[#F5E8D8] mb-4" size={32} />
            <h4 className="text-lg font-bold text-[#F5E8D8] mb-2">Innovation</h4>
            <p className="text-[#C2B5A5] text-sm">
              Always creating, testing, and applying new ideas, with bold visions.
            </p>
          </div>
          <div>
            <IconStar className="text-[#F5E8D8] mb-4" size={32} />
            <h4 className="text-lg font-bold text-[#F5E8D8] mb-2">Quality passion</h4>
            <p className="text-[#C2B5A5] text-sm">
              Continuously working to meet challenging goals and opportunities.
            </p>
          </div>
          <div>
            <IconTarget className="text-[#F5E8D8] mb-4" size={32} />
            <h4 className="text-lg font-bold text-[#F5E8D8] mb-2">Customer obsession</h4>
            <p className="text-[#C2B5A5] text-sm">
              Demanding the highest standards for our products.
            </p>
          </div>
          <div>
            <IconShieldCheck className="text-[#F5E8D8] mb-4" size={32} />
            <h4 className="text-lg font-bold text-[#F5E8D8] mb-2">Performance</h4>
            <p className="text-[#C2B5A5] text-sm">
              Providing exceptional output and a positive attitude.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 9: CTA Section */}
      <section className="px-6 md:px-12">
        <div className="bg-white/5 backdrop-blur-3xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.3)] rounded-[40px] p-8 md:p-16 flex flex-col md:flex-row items-center gap-12 overflow-hidden relative">
          <div className="flex-1 z-10">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-[#F5E8D8] mb-6">
              Start your trial today.
            </h2>
            <p className="text-[#C2B5A5] mb-8 max-w-md">
              Unlock the potential of your business with our world-class data platform. Transform
              your workflow and achieve new heights today.
            </p>
            <div className="flex gap-4 items-center">
              <TiltCard className="inline-block rounded-full overflow-hidden">
                <button 
                  className="flex items-center gap-2 bg-[#FF6F61]/80 backdrop-blur-md border border-white/10 text-[#F5E8D8] px-6 py-3 rounded-full font-bold shadow-[0_8px_20px_rgba(255,111,97,0.3),_inset_0_1px_1px_rgba(255,255,255,0.4)] hover:bg-[#FF6F61] hover:shadow-[0_8px_25px_rgba(255,111,97,0.5),_inset_0_1px_1px_rgba(255,255,255,0.5)] transition-all duration-500 ease-out"
                >
                  <IconMessageCircle size={20} /> Get in touch
                </button>
              </TiltCard>
              <button className="text-[#F5E8D8] font-medium hover:opacity-70 transition-opacity flex items-center gap-2">
                Learn more <span className="text-xl">→</span>
              </button>
            </div>
          </div>
          <div className="flex-1 w-full relative h-[300px] md:h-[400px]">
            {/* Mockup Image */}
            <div className="absolute right-[-10%] top-0 md:top-[-10%] w-[120%] h-[120%] bg-white/10 backdrop-blur-md rounded-l-2xl shadow-2xl p-4 md:p-6 overflow-hidden border-l border-white/20">
              <div className="w-full h-full bg-[#333333] rounded-lg border border-[#3D3D3D] flex flex-col">
                {/* Fake UI Header */}
                <div className="h-12 border-b border-[#3D3D3D] flex items-center px-4 gap-4">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-400"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                    <div className="w-3 h-3 rounded-full bg-green-400"></div>
                  </div>
                  <div className="flex-1 bg-[#2A2A2A] h-6 rounded-md border max-w-xs"></div>
                </div>
                {/* Fake UI Content */}
                <div className="flex flex-1 p-4 gap-4">
                  <div className="w-1/4 flex flex-col gap-3">
                    <div className="h-4 w-full bg-[#3D3D3D] rounded"></div>
                    <div className="h-4 w-3/4 bg-[#3D3D3D] rounded"></div>
                    <div className="h-4 w-5/6 bg-[#3D3D3D] rounded"></div>
                  </div>
                  <div className="flex-1 grid grid-cols-2 gap-4">
                    <div className="bg-[#2A2A2A] border rounded-lg p-3">
                      <div className="h-3 w-1/2 bg-blue-100 rounded mb-2"></div>
                      <div className="h-16 w-full bg-blue-50 rounded"></div>
                    </div>
                    <div className="bg-[#2A2A2A] border rounded-lg p-3">
                      <div className="h-3 w-1/2 bg-orange-100 rounded mb-2"></div>
                      <div className="h-16 w-full bg-orange-50 rounded"></div>
                    </div>
                    <div className="bg-[#2A2A2A] border rounded-lg p-3 col-span-2">
                      <div className="h-3 w-1/4 bg-green-100 rounded mb-2"></div>
                      <div className="h-24 w-full bg-green-50 rounded"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
