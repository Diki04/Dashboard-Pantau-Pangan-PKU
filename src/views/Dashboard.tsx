import React from 'react';
import { Search, ArrowRight, TrendingUp, TrendingDown, Minus, Info, Calendar } from 'lucide-react';

export default function Dashboard() {
  const commodities = [
    { name: 'Cabe Merah', price: 'Rp 48.500', prev: 'Rp 46.500', trend: '+4.2%', icon: '🌶️', trendType: 'up' },
    { name: 'Bawang Merah', price: 'Rp 32.000', prev: 'Rp 32.500', trend: '-1.5%', icon: '🧅', trendType: 'down' },
    { name: 'Beras Belida', price: 'Rp 16.200', prev: 'Stabil', trend: '0.0%', icon: '🌾', trendType: 'neutral' },
  ];

  const forecasts = [
    { label: 'CABE MERAH', status: 'Moderate Rise', color: 'text-error', bars: [40, 45, 42, 55, 65, 75, 85], desc: 'Kenaikan diprediksi karena faktor cuaca di sentra produksi.' },
    { label: 'DAGING AYAM', status: 'Stable', color: 'text-green-700', bars: [60, 62, 61, 60, 60, 61, 60], desc: 'Pasokan dari peternak lokal terpantau mencukupi.' },
    { label: 'BAWANG PUTIH', status: 'Decreasing', color: 'text-green-600', bars: [80, 75, 70, 65, 55, 45, 35], desc: 'Masuknya stok impor diprediksi akan menekan harga.' },
  ];

  const news = [
    { title: 'Dinas Ketahanan Pangan Pantau Stok di Pasar Bawah', desc: 'Tim Satgas Pangan Kota Pekanbaru melakukan inspeksi mendadak untuk memastikan kestabilan harga.', category: 'DISTRIBUSI', time: '2 Jam yang lalu', color: 'bg-orange-100 text-orange-700', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAcqsTwF63kELuj4L27oooIs2AZs2vvCTnxwVvhrgkTX69M8MTNB10yZC5Pe_SXH3kXMnq1efbadtHc6n73axX3WURcgRp4yF2B_8WixaxK4DB-zu6Z6giwj-m6AKp8asQlp-TeT7m-oHy31KBGjVd6SMafWwEagvFZ_MMiE0eK8t0c-JLETVDF38JHLAAdGQUwv8opBJS9BQqwoVq_V_2Kmt6PQaei6iFYawzAaryiQZBFy_t2n8rlGVqfLi8cuNiHMwzahck0c4A' },
    { title: 'Panen Raya Cabai di Kampar Bantu Tekan Harga', desc: 'Pasokan cabai merah dari daerah penyangga meningkat drastis minggu ini, harga diperkirakan melandai.', category: 'PRODUKSI', time: '5 Jam yang lalu', color: 'bg-primary-fixed text-primary', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBYh_YzTugRS6HGFAvVuJHxXLLW1Q6XdyvsC3Fda_zUsdkIFo2KWZnE_PXyBl6I3J8lPHiQwdtIv31_9jXnQn5exbrk4fiwHABGVdH-s9mmqEIIwu1JGkHLuyxXSml1mlnV2gb5dyJ37KUh9avwpvwjQ9hk93xQ8PdeN04SxieaKZpDg6LqWJBwXSoYgHPil3lkgS5zGfXY31yaojKYDpjQsn6I0aU0sMpCTJPq04O7-CUc6QcEeZCUZ5akyxYYdZpPnApTB5Yk66E' },
    { title: 'Cadangan Beras Pemerintah di Gudang Bulog Aman', desc: 'Bulog memastikan stok beras untuk wilayah Riau daratan cukup untuk memenuhi kebutuhan hingga 3 bulan.', category: 'LOGISTIK', time: 'Kemarin', color: 'bg-blue-100 text-blue-700', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD9YS1CzwGO8BOFAOrUvgWeeFOtiEhpmS9JYUJD8jxB1f3EXTpEysQnTjdISjITWKlC92lQY6xEQPE2zQPj3gqTOfPwYKF8iiZ-ABMiLDkfBEyFn7Hg_tjWUie3VgAZNIBs3vJJWapIcDtFt2SrHodZFV00wVZPZj7zWTUaQYpu-ufg8Egk8o-AU18kEqjQzEnXW4rE4TzU0iXWwlhStC2zGPq1eQqqJYFSy1DJSQUWm9CUKeWiQz3bSoiUmmN1nSLBrrr_nyLf_BI' },
  ];

  return (
    <div className="space-y-12">
      {/* Hero with Search */}
      <section className="relative rounded-2xl overflow-hidden h-[360px] flex flex-col justify-center items-center text-center px-4 bg-zinc-900">
        <img 
          alt="Market Background" 
          className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-overlay" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuA-ig8DuJ_kg_y0FFWW5MxSefxjhIS3JzMYiUGhONeYMXZtr7YBhkvYRbkqnMXiQB399t6Wf81w546VsIj9TwSNgomOGpfnsGwbBLjZK0yLYLhhDJ54qZkkfy91DMQ-wqvOFXsVQFHqLSJLePevkMwz3E4G_U3Bs2GmZVky--WnAKjN--Er_KaVlxqa4XzK14CLCPBelWVuJ39EJDp1KJlVivNuy4YKraEnXdREle8laFeljN6HUqps83MpQ9FqByV5RCMT_hJ_zuQ" 
          referrerPolicy="no-referrer"
        />
        <div className="relative z-10 max-w-2xl w-full">
          <h1 className="headline-xl text-white mb-8">Navigasi Harga Pangan Pekanbaru</h1>
          <div className="relative w-full group">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-zinc-400 transition-colors group-focus-within:text-primary" size={20} />
            <input 
              className="w-full h-16 pl-14 pr-8 rounded-full bg-white/95 border-none shadow-2xl text-on-surface focus:ring-4 focus:ring-primary/20 text-lg transition-all" 
              placeholder="Cari komoditas (misal: Cabai Merah, Beras)..." 
              type="text" 
            />
          </div>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            {['Cabe Merah', 'Bawang Putih', 'Minyak Goreng'].map(tag => (
                <span key={tag} className="px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md text-white text-xs font-medium border border-white/20 hover:bg-white/20 active:scale-95 cursor-pointer transition-all">
                Populer: {tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Commodity Prices */}
      <section>
        <div className="flex items-center justify-between mb-8">
          <h2 className="headline-md text-primary">Komoditas Utama Hari Ini</h2>
          <button className="flex items-center gap-2 text-sm font-bold text-secondary hover:underline active:scale-95 group cursor-pointer transition-all">
            Lihat Semua <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {commodities.map(c => (
              <div key={c.name} className="bg-white p-8 rounded-2xl shadow-sm border border-zinc-100 hover:shadow-xl hover:scale-[1.02] transition-all group cursor-pointer">
              <div className="flex justify-between items-start mb-6">
                <div className="p-4 bg-zinc-50 rounded-xl group-hover:bg-primary-fixed transition-colors">
                  <span className="text-2xl">{c.icon}</span>
                </div>
                <div className={`flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold ${
                  c.trendType === 'up' ? 'bg-red-50 text-red-700' : 
                  c.trendType === 'down' ? 'bg-green-50 text-green-700' : 
                  'bg-zinc-100 text-zinc-500'
                }`}>
                  {c.trendType === 'up' && <TrendingUp size={14} />}
                  {c.trendType === 'down' && <TrendingDown size={14} />}
                  {c.trendType === 'neutral' && <Minus size={14} />}
                  {c.trend}
                </div>
              </div>
              <h3 className="headline-md text-xl mb-1">{c.name}</h3>
              <p className="text-zinc-400 text-sm mb-6 font-medium">Harga rata-rata / kg</p>
              <div className="flex items-baseline gap-3">
                <span className="price-display text-on-surface">{c.price}</span>
                <span className="text-xs text-zinc-400 font-medium whitespace-nowrap">Kemarin: {c.prev}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Forecast Section */}
      <section>
        <h2 className="headline-md text-primary mb-8">At a Glance: Prediksi 7 Hari Kedepan</h2>
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-zinc-100">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
            {forecasts.map((f, i) => (
              <div key={f.label} className="space-y-6">
                <div>
                  <p className="text-xs font-bold text-zinc-400 tracking-widest mb-1">{f.label}</p>
                  <h4 className={`text-xl font-bold ${f.color}`}>{f.status}</h4>
                </div>
                <div className="h-20 w-full flex items-end gap-1.5 pb-2 border-b border-zinc-100">
                  {f.bars.map((h, bi) => (
                    <div 
                      key={bi} 
                      className={`flex-1 rounded-t-sm transition-all duration-500 delay-[${bi*100}ms] ${
                        i === 0 ? 'bg-secondary' : i === 2 ? 'bg-primary' : 'bg-primary-fixed-dim'
                      }`}
                      style={{ height: `${h}%`, opacity: bi < 3 ? 0.3 : 1 }}
                    />
                  ))}
                </div>
                <p className="text-xs text-zinc-500 leading-relaxed italic">{f.desc}</p>
              </div>
            ))}
            {/* Index Display */}
            <div className="bg-primary-container p-6 rounded-2xl text-white flex flex-col justify-between shadow-lg relative overflow-hidden group">
              <div className="absolute -right-4 -top-4 text-white/10 group-hover:rotate-12 transition-transform duration-700">
                <Info size={120} />
              </div>
              <div className="relative z-10">
                <span className="text-xs font-bold opacity-80 uppercase tracking-widest block mb-2">Index Ketahanan</span>
                <div className="flex items-baseline gap-2 mb-4">
                  <span className="text-4xl font-bold">8.4</span>
                  <span className="text-sm opacity-80">/ 10</span>
                </div>
                <p className="text-xs leading-relaxed opacity-90">Kondisi pangan Kota Pekanbaru minggu ini berada dalam level Aman.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* News Section */}
      <section>
        <h2 className="headline-md text-primary mb-8">Berita Pangan Terkini</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {news.map((item) => (
            <article key={item.title} className="group bg-white rounded-2xl overflow-hidden shadow-sm border border-zinc-100 hover:shadow-xl transition-all cursor-pointer">
              <div className="h-56 overflow-hidden relative">
                <img 
                  alt={item.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                  src={item.img} 
                  referrerPolicy="no-referrer"
                />
                <div className="absolute bottom-4 left-4">
                  <span className={`text-[10px] font-bold py-1 px-3 rounded-full shadow-sm ${item.color}`}>
                    {item.category}
                  </span>
                </div>
              </div>
              <div className="p-8">
                <p className="text-xs text-zinc-400 font-medium mb-3 flex items-center gap-2">
                  <Calendar size={12} /> {item.time}
                </p>
                <h3 className="headline-md text-lg mb-3 group-hover:text-primary transition-colors leading-tight">{item.title}</h3>
                <p className="text-sm text-zinc-500 line-clamp-2 leading-relaxed">{item.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
