'use client';

import React, { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

const APP_NAME = "EasySabil";
const DEVELOPER_NAME = "Candra Sidik Dermawan";
const CONTACT_EMAIL = "projectcsd07@gmail.com";
const WEBSITE_URL = "https://csddev.vercel.app";
const ADDRESS = "Depok, Kelapa Dua";

const SECTIONS = [
  { id: "info", title: "Informasi Pengembang" },
  { id: "data-dikumpulkan", title: "1. Data yang Dikumpulkan" },
  { id: "tujuan", title: "2. Tujuan Pengolahan Data" },
  { id: "pembagian", title: "3. Pembagian Data" },
  { id: "keamanan", title: "4. Keamanan Data" },
  { id: "hak", title: "5. Hak Pengguna" },
  { id: "perubahan", title: "6. Perubahan Kebijakan" },
  { id: "kontak", title: "7. Kontak" },
];

export default function PrivacyPolicy() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;
      for (const section of SECTIONS) {
        const element = document.getElementById(section.id);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section.id);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1.5 bg-indigo-600 origin-left z-50"
        style={{ scaleX }}
      />

      <div className="max-w-6xl mx-auto px-6 py-16 lg:py-24 flex flex-col lg:flex-row gap-12">
        {/* Desktop Sidebar TOC */}
        <aside className="lg:w-72 hidden lg:block">
          <div className="sticky top-24">
            <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-6">Navigasi</h3>
            <nav className="space-y-1">
              {SECTIONS.map((section) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className={`block px-3 py-2 text-sm rounded-md transition-all duration-200 ${
                    activeSection === section.id
                      ? "bg-indigo-50 text-indigo-700 font-medium translate-x-1"
                      : "text-slate-500 hover:text-slate-900 hover:bg-slate-100"
                  }`}
                >
                  {section.title}
                </a>
              ))}
            </nav>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 max-w-3xl">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-16"
          >
            <span className="inline-block px-3 py-1 rounded-full bg-indigo-50 text-indigo-600 text-xs font-semibold mb-4">LEGAL DOCUMENT</span>
            <h1 className="text-4xl lg:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">
              Kebijakan Privasi {APP_NAME}
            </h1>
            <p className="text-lg text-slate-600 leading-relaxed">
              Terakhir diperbarui: {new Date().toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          </motion.div>

          <div className="space-y-16">
            <Section id="info" title="Informasi Pengembang">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white border border-slate-200 p-8 rounded-2xl shadow-sm">
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase mb-2">Nama Resmi</h4>
                  <p className="font-semibold text-slate-900">{DEVELOPER_NAME}</p>
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase mb-2">Alamat</h4>
                  <p className="text-slate-700">{ADDRESS}</p>
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase mb-2">Kontak Email</h4>
                  <a href={`mailto:${CONTACT_EMAIL}`} className="text-indigo-600 hover:text-indigo-700 transition-colors font-medium">
                    {CONTACT_EMAIL}
                  </a>
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-400 uppercase mb-2">Website</h4>
                  <a href={WEBSITE_URL} target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:text-indigo-700 transition-colors font-medium">
                    {WEBSITE_URL.replace(/^https?:\/\//, '')}
                  </a>
                </div>
              </div>
            </Section>

            <Section id="data-dikumpulkan" title="1. Data yang Dikumpulkan">
              <p className="mb-4">
                {APP_NAME} yang dikembangkan oleh {DEVELOPER_NAME} dapat mengumpulkan informasi berikut untuk fungsionalitas aplikasi:
              </p>
              <ul className="space-y-3">
                <ListItem title="Data Identitas">Informasi registrasi seperti nama lengkap dan alamat email Anda.</ListItem>
                <ListItem title="Data Penggunaan">Log sistem anonim, interaksi dengan fitur aplikasi, dan statistik penggunaan.</ListItem>
                <ListItem title="Data Perangkat">Model perangkat keras, versi sistem operasi, dan pengenal unik perangkat (seperti Android ID).</ListItem>
              </ul>
            </Section>

            <Section id="tujuan" title="2. Tujuan Pengolahan Data">
              <p className="mb-4">Tujuan utama kami mengumpulkan data adalah:</p>
              <ul className="grid grid-cols-1 gap-4">
                <FeatureCard icon="🚀" title="Layanan Inti" description="Menyediakan dan mengoperasikan fitur inti EasySabil sesuai kebutuhan pengguna." />
                <FeatureCard icon="📈" title="Personalisasi" description="Meningkatkan pengalaman pengguna berdasarkan preferensi dan pola interaksi." />
                <FeatureCard icon="🛡️" title="Kepatuhan" description="Memenuhi kewajiban hukum dan mencegah aktivitas yang tidak sah atau berbahaya." />
              </ul>
            </Section>

            <Section id="pembagian" title="3. Pembagian Data">
              <p className="mb-4 text-slate-600 italic">
                Kami sangat menghargai privasi Anda; kami tidak menjual data Anda kepada pihak manapun.
              </p>
              <p>Namun, kami dapat membagikan informasi dengan:</p>
              <ul className="list-disc pl-5 mt-4 space-y-2 text-slate-700">
                <li><span className="font-medium text-slate-900">Penyedia Layanan:</span> Pihak ketiga seperti Google Firebase atau Analytics untuk keperluan hosting dan analisis teknis.</li>
                <li><span className="font-medium text-slate-900">Kepatuhan Hukum:</span> Otoritas jika diwajibkan oleh undang-undang yang berlaku di Indonesia.</li>
              </ul>
            </Section>

            <Section id="keamanan" title="4. Keamanan Data">
              <p>
                Kami mengambil langkah-langkah keamanan teknis dan organisasional yang wajar untuk melindungi data Anda dari akses, pengungkapan, atau penghancuran yang tidak sah. Meskipun demikian, perlu diingat bahwa tidak ada metode transmisi internet yang 100% aman.
              </p>
            </Section>

            <Section id="hak" title="5. Hak Pengguna">
              <p className="mb-4">Sebagai pengguna, Anda memiliki hak penuh untuk:</p>
              <div className="space-y-2">
                <div className="p-4 bg-white border border-slate-100 rounded-xl flex items-start gap-4 shadow-sm">
                  <div className="w-8 h-8 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0 text-sm">✓</div>
                  <p className="text-sm">Mengakses dan meninjau data pribadi yang kami simpan.</p>
                </div>
                <div className="p-4 bg-white border border-slate-100 rounded-xl flex items-start gap-4 shadow-sm">
                  <div className="w-8 h-8 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0 text-sm">✓</div>
                  <p className="text-sm">Meminta perbaikan atau penghapusan akun beserta data terkait.</p>
                </div>
                <div className="p-4 bg-white border border-slate-100 rounded-xl flex items-start gap-4 shadow-sm">
                  <div className="w-8 h-8 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0 text-sm">✓</div>
                  <p className="text-sm">Membatasi atau keberatan atas pengolahan data tertentu.</p>
                </div>
              </div>
            </Section>

            <Section id="perubahan" title="6. Perubahan Kebijakan">
              <p>
                Kami dapat memperbarui Kebijakan Privasi ini dari waktu ke waktu. Setiap perubahan akan diberitahukan melalui notifikasi dalam aplikasi atau melalui pembaruan di halaman ini. Penggunaan berkelanjutan Anda atas aplikasi setelah perubahan menandakan persetujuan Anda terhadap kebijakan baru tersebut.
              </p>
            </Section>

            <Section id="kontak" title="7. Kontak">
              <div className="bg-indigo-900 text-white p-8 rounded-3xl shadow-xl shadow-indigo-100">
                <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                  <span className="text-indigo-400">●</span> Perwakilan Resmi
                </h3>
                <div className="space-y-4 text-indigo-100">
                  <p>
                    Jika Anda memiliki pertanyaan mengenai privasi atau penggunaan data, silakan hubungi tim kami:
                  </p>
                  <div className="pt-4 space-y-2">
                    <p className="font-bold text-white text-lg">{DEVELOPER_NAME}</p>
                    <p>Email: <a href={`mailto:${CONTACT_EMAIL}`} className="text-white underline decoration-indigo-400 underline-offset-4 hover:text-indigo-200 transition-colors">{CONTACT_EMAIL}</a></p>
                    <p>Lokasi: {ADDRESS}</p>
                  </div>
                </div>
              </div>
            </Section>
          </div>

          {/* Footer */}
          <footer className="mt-24 pt-12 border-t border-slate-200 text-sm text-slate-400">
            <p className="leading-relaxed">
              Dokumen ini mengikat secara hukum bagi semua pengguna {APP_NAME}. 
              Penerbitan dilakukan melalui infrastruktur Google Play Store oleh {DEVELOPER_NAME}. 
              Dukungan atas dokumen ini tunduk pada hukum yang berlaku di wilayah Republik Indonesia.
            </p>
            <p className="mt-8">© {new Date().getFullYear()} {DEVELOPER_NAME}. Hak cipta dilindungi.</p>
          </footer>
        </main>
      </div>
    </div>
  );
}

// Sub-components
const Section = ({ id, title, children }: { id: string, title: string; children: React.ReactNode }) => (
  <motion.section
    id={id}
    initial={{ opacity: 0, x: -10 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.5 }}
    className="scroll-mt-32"
  >
    <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
      {children && <span className="w-1.5 h-6 bg-indigo-600 rounded-full"></span>}
      {title}
    </h2>
    <div className="text-slate-600 leading-relaxed text-base space-y-4">
      {children}
    </div>
  </motion.section>
);

const ListItem = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <li className="flex gap-4">
    <span className="text-indigo-600 font-bold">•</span>
    <p>
      <span className="font-semibold text-slate-900 block mb-1">{title}</span>
      {children}
    </p>
  </li>
);

const FeatureCard = ({ icon, title, description }: { icon: string; title: string; description: string }) => (
  <div className="p-5 bg-white border border-slate-100 rounded-2xl hover:border-indigo-200 hover:shadow-md transition-all duration-300">
    <div className="text-2xl mb-3">{icon}</div>
    <h4 className="font-bold text-slate-900 mb-1">{title}</h4>
    <p className="text-sm text-slate-500">{description}</p>
  </div>
);
