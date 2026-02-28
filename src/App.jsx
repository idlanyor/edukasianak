import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BookOpen, 
  Gamepad2, 
  Palette, 
  Home, 
  Star, 
  Heart, 
  Music, 
  Bird,
  Volume2,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

// Konten Hewan Indonesia
const animals = [
  { name: 'Komodo', icon: '🦎', desc: 'Kadal terbesar di dunia dari NTT.', color: 'bg-orange-400' },
  { name: 'Orangutan', icon: '🦧', desc: 'Kera pintar dari hutan Kalimantan & Sumatera.', color: 'bg-amber-600' },
  { name: 'Harimau Sumatera', icon: '🐯', desc: 'Kucing besar loreng yang sangat gagah.', color: 'bg-yellow-500' },
  { name: 'Burung Cendrawasih', icon: '🦜', desc: 'Burung cantik yang disebut burung surga dari Papua.', color: 'bg-red-400' },
  { name: 'Gajah Sumatera', icon: '🐘', desc: 'Hewan besar yang pintar dan suka menolong.', color: 'bg-gray-400' },
];

const alphabet = [
  { letter: 'A', word: 'Apel', icon: '🍎' },
  { letter: 'B', word: 'Bola', icon: '⚽' },
  { letter: 'C', word: 'Cicak', icon: '🦎' },
  { letter: 'D', word: 'Domba', icon: '🐑' },
  { letter: 'E', word: 'Elang', icon: '🦅' },
];

const folklore = [
  { 
    title: 'Si Kancil', 
    snippet: 'Kancil yang cerdik menyeberangi sungai...', 
    color: 'bg-green-100',
    content: 'Suatu hari, Si Kancil ingin menyeberangi sungai untuk memakan mentimun di seberang. Tapi, di sungai banyak buaya lapar. Kancil pun punya ide! Ia meminta semua buaya berbaris agar ia bisa menghitungnya. Padahal, Kancil hanya menggunakan punggung buaya sebagai jembatan untuk sampai ke seberang. Lompat! Satu, dua, tiga... dan Kancil pun sampai dengan selamat. Buaya pun sadar mereka telah dikerjai oleh Kancil yang cerdik.'
  },
  { 
    title: 'Malin Kundang', 
    snippet: 'Kisah anak yang rindu ibunya di pesisir...', 
    color: 'bg-blue-100',
    content: 'Malin adalah seorang pemuda yang pergi merantau untuk menjadi kaya. Setelah bertahun-tahun, ia kembali ke kampung halamannya dengan kapal besar dan harta yang banyak. Namun, karena sombong, ia tidak mau mengakui ibunya yang sudah tua dan miskin. Sang ibu sangat sedih dan berdoa. Tiba-tiba badai besar datang, dan Malin pun berubah menjadi batu sebagai hukuman karena tidak berbakti.'
  },
  { 
    title: 'Bawang Merah Putih', 
    snippet: 'Dua saudara dengan sifat yang berbeda...', 
    color: 'bg-pink-100',
    content: 'Bawang Putih adalah gadis yang rajin dan baik hati, sedangkan Bawang Merah sangat malas. Suatu hari, Bawang Putih menemukan sebuah labu ajaib yang berisi perhiasan karena kebaikannya kepada seorang nenek. Bawang Merah yang iri juga ingin labu tersebut, tapi karena sifatnya yang buruk, labu yang ia ambil justru berisi hewan-hewan liar. Akhirnya Bawang Merah menyesali sifat buruknya.'
  },
];

const App = () => {
  const [view, setView] = useState('home');
  const [activeLetter, setActiveLetter] = useState(0);
  const [selectedStory, setSelectedStory] = useState(null);

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
    exit: { opacity: 0, scale: 0.95, transition: { duration: 0.2 } }
  };

  const NavButton = ({ icon: Icon, label, color, onClick, active }) => (
    <button
      onClick={onClick}
      className={`flex flex-col items-center justify-center p-4 rounded-3xl transition-all transform active:scale-90 ${
        active ? `${color} text-white shadow-lg` : 'bg-white text-gray-600 hover:bg-gray-50'
      }`}
    >
      <Icon size={32} />
      <span className="font-bold mt-2 text-sm">{label}</span>
    </button>
  );

  return (
    <div className="min-h-screen bg-sky-100 font-['Fredoka',sans-serif] text-sky-900 pb-20">
      {/* Header */}
      <header className="bg-white px-6 py-4 rounded-b-[40px] shadow-md flex justify-between items-center border-b-4 border-yellow-300">
        <div className="flex items-center gap-2" onClick={() => setView('home')}>
          <div className="bg-red-500 p-2 rounded-full text-white">
            <Star fill="currentColor" />
          </div>
          <h1 className="text-2xl font-black tracking-wider text-red-500">ADIK PINTAR</h1>
        </div>
        <div className="flex gap-2">
          <div className="bg-yellow-400 p-2 rounded-xl text-white shadow-sm">
            <Heart fill="currentColor" />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto p-6 mt-4">
        <AnimatePresence mode="wait">
          {view === 'home' && (
            <motion.div
              key="home"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="space-y-8"
            >
              <div className="bg-white p-8 rounded-[40px] shadow-xl border-b-8 border-sky-200">
                <h2 className="text-3xl font-bold mb-4 text-center">Halo, Teman Kecil! 👋</h2>
                <p className="text-center text-lg text-sky-700 font-medium">
                  Ayo bermain dan belajar bersama tentang Indonesia yang indah!
                </p>
                <div className="mt-8 grid grid-cols-2 gap-4">
                  <button 
                    onClick={() => setView('belajar')}
                    className="bg-green-400 p-6 rounded-[30px] text-white flex flex-col items-center gap-3 shadow-lg border-b-8 border-green-600 active:translate-y-1 active:border-b-4 transition-all"
                  >
                    <BookOpen size={48} />
                    <span className="text-xl font-bold">Ruang Belajar</span>
                  </button>
                  <button 
                    onClick={() => setView('hewan')}
                    className="bg-orange-400 p-6 rounded-[30px] text-white flex flex-col items-center gap-3 shadow-lg border-b-8 border-orange-600 active:translate-y-1 active:border-b-4 transition-all"
                  >
                    <Bird size={48} />
                    <span className="text-xl font-bold">Kenal Hewan</span>
                  </button>
                  <button 
                    onClick={() => setView('dongeng')}
                    className="bg-purple-400 p-6 rounded-[30px] text-white flex flex-col items-center gap-3 shadow-lg border-b-8 border-purple-600 active:translate-y-1 active:border-b-4 transition-all col-span-2"
                  >
                    <Music size={48} />
                    <span className="text-xl font-bold">Pojok Dongeng</span>
                  </button>
                </div>
              </div>

              <div className="flex justify-center">
                <div className="bg-white px-8 py-4 rounded-full shadow-md flex items-center gap-4 border-2 border-red-200">
                  <img src="https://flagcdn.com/id.svg" alt="Bendera Indonesia" className="w-8 h-5 rounded-sm shadow-sm" />
                  <span className="font-bold text-red-500 italic">Aku Cinta Indonesia</span>
                </div>
              </div>
            </motion.div>
          )}

          {view === 'hewan' && (
            <motion.div
              key="hewan"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="space-y-6"
            >
              <div className="flex items-center gap-4 mb-4">
                <button onClick={() => setView('home')} className="bg-white p-3 rounded-full shadow-md text-sky-600">
                  <ChevronLeft size={24} />
                </button>
                <h2 className="text-2xl font-bold">Hewan Khas Indonesia</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {animals.map((animal, idx) => (
                  <motion.div
                    key={idx}
                    whileHover={{ scale: 1.02 }}
                    className="bg-white rounded-[35px] overflow-hidden shadow-lg border-b-4 border-gray-100"
                  >
                    <div className={`${animal.color} p-10 text-7xl flex justify-center items-center`}>
                      {animal.icon}
                    </div>
                    <div className="p-6 text-center">
                      <h3 className="text-2xl font-bold mb-2">{animal.name}</h3>
                      <p className="text-sky-700 font-medium leading-relaxed">{animal.desc}</p>
                      <button className="mt-4 bg-sky-500 text-white px-6 py-2 rounded-full font-bold flex items-center gap-2 mx-auto shadow-md">
                        <Volume2 size={20} /> Dengarkan
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {view === 'belajar' && (
            <motion.div
              key="belajar"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="space-y-6"
            >
              <div className="flex items-center gap-4 mb-4">
                <button onClick={() => setView('home')} className="bg-white p-3 rounded-full shadow-md text-sky-600">
                  <ChevronLeft size={24} />
                </button>
                <h2 className="text-2xl font-bold">Belajar Huruf</h2>
              </div>
              
              <div className="bg-white p-8 rounded-[40px] shadow-xl text-center border-b-8 border-green-100 min-h-[400px] flex flex-col items-center justify-center">
                <motion.div 
                  key={activeLetter}
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="space-y-4"
                >
                  <div className="text-[120px] font-black text-green-500 leading-none">
                    {alphabet[activeLetter].letter}
                  </div>
                  <div className="text-6xl mb-4">{alphabet[activeLetter].icon}</div>
                  <div className="text-3xl font-bold text-sky-800 uppercase tracking-widest">
                    {alphabet[activeLetter].word}
                  </div>
                </motion.div>

                <div className="flex gap-4 mt-12">
                  <button 
                    disabled={activeLetter === 0}
                    onClick={() => setActiveLetter(prev => prev - 1)}
                    className="p-4 rounded-full bg-sky-100 text-sky-600 disabled:opacity-30"
                  >
                    <ChevronLeft size={32} />
                  </button>
                  <button 
                    disabled={activeLetter === alphabet.length - 1}
                    onClick={() => setActiveLetter(prev => prev + 1)}
                    className="p-4 rounded-full bg-sky-100 text-sky-600 disabled:opacity-30"
                  >
                    <ChevronRight size={32} />
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {view === 'dongeng' && (
            <motion.div
              key="dongeng"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="space-y-6"
            >
              {!selectedStory ? (
                <>
                  <div className="flex items-center gap-4 mb-4">
                    <button onClick={() => setView('home')} className="bg-white p-3 rounded-full shadow-md text-sky-600">
                      <ChevronLeft size={24} />
                    </button>
                    <h2 className="text-2xl font-bold">Pojok Dongeng</h2>
                  </div>

                  <div className="space-y-4">
                    {folklore.map((story, idx) => (
                      <div key={idx} className={`${story.color} p-6 rounded-[30px] border-b-4 border-black/5 flex items-center gap-6`}>
                        <div className="bg-white p-4 rounded-2xl shadow-sm">
                          <BookOpen className="text-purple-500" size={32} />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-xl font-bold">{story.title}</h3>
                          <p className="text-gray-600 text-sm">{story.snippet}</p>
                        </div>
                        <button 
                          onClick={() => setSelectedStory(story)}
                          className="bg-white px-4 py-2 rounded-xl font-bold text-purple-600 shadow-sm text-sm"
                        > 
                          Baca 
                        </button>
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-white rounded-[40px] shadow-2xl overflow-hidden border-t-8 border-purple-400"
                >
                  <div className="p-6 bg-purple-50 flex items-center justify-between border-b border-purple-100">
                    <button 
                      onClick={() => setSelectedStory(null)}
                      className="bg-white p-2 rounded-full text-purple-600 shadow-sm"
                    >
                      <ChevronLeft size={24} />
                    </button>
                    <h3 className="text-xl font-black text-purple-700">{selectedStory.title}</h3>
                    <div className="w-10"></div> {/* Spacer */}
                  </div>
                  
                  <div className="p-8 md:p-12">
                    <div className="text-center mb-8">
                      <div className="inline-block bg-purple-100 p-6 rounded-full text-6xl mb-4">📖</div>
                    </div>
                    <p className="text-xl md:text-2xl leading-relaxed text-gray-700 font-medium text-justify first-letter:text-5xl first-letter:font-bold first-letter:text-purple-600 first-letter:mr-2">
                      {selectedStory.content}
                    </p>
                  </div>

                  <div className="p-6 bg-gray-50 flex justify-center border-t border-gray-100">
                    <button 
                      onClick={() => setSelectedStory(null)}
                      className="bg-purple-500 text-white px-8 py-3 rounded-full font-bold shadow-lg hover:bg-purple-600 transition-colors"
                    >
                      Selesai Membaca
                    </button>
                  </div>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-md px-6 py-3 flex justify-around items-center border-t-2 border-sky-100 shadow-[0_-10px_20px_rgba(0,0,0,0.05)] z-50">
        <NavButton 
          icon={Home} 
          label="Beranda" 
          color="bg-sky-500" 
          onClick={() => { setView('home'); setSelectedStory(null); }}
          active={view === 'home'}
        />
        <NavButton 
          icon={BookOpen} 
          label="Belajar" 
          color="bg-green-500" 
          onClick={() => { setView('belajar'); setSelectedStory(null); }}
          active={view === 'belajar'}
        />
        <NavButton 
          icon={Bird} 
          label="Hewan" 
          color="bg-orange-500" 
          onClick={() => { setView('hewan'); setSelectedStory(null); }}
          active={view === 'hewan'}
        />
        <NavButton 
          icon={Music} 
          label="Dongeng" 
          color="bg-purple-500" 
          onClick={() => { setView('dongeng'); setSelectedStory(null); }}
          active={view === 'dongeng'}
        />
      </nav>
    </div>
  );
};

export default App;