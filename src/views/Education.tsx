import React from 'react';
import { Clock, ArrowRight, ChevronRight, Calendar, Zap, Leaf, Droplet, ShoppingBag, Package } from 'lucide-react';

export default function Education() {
  const categories = ['All Articles', 'Food Storage', 'Budget Tips', 'Seasonal Guides', 'Nutrition'];
  
  const valuePicks = [
    { name: 'Local Tempeh', price: 'Rp 5k', unit: '/block', status: 'PRICE DROP', icon: <Leaf size={18} />, desc: 'High protein, low cost. Prices stable across 5 main markets.' },
    { name: 'Sweet Potatoes', price: 'Rp 12k', unit: '/kg', status: 'STABLE', icon: <Package size={18} />, desc: 'Great shelf life. Versatile carb source for bulk buying.' },
    { name: 'Water Spinach', price: 'Rp 3k', unit: '/bundle', status: 'PEAK QUALITY', icon: <Droplet size={18} />, desc: 'Abundant harvest this week. Buy fresh in the mornings.' },
    { name: 'Shallots', price: 'Rp 35k', unit: '/kg', status: 'BULK DEAL', icon: <ShoppingBag size={18} />, desc: 'Price forecast shows upcoming rise. Buy bulk now.' },
  ];

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section>
        <div className="flex flex-col lg:flex-row items-center gap-12 bg-white rounded-2xl p-8 lg:p-12 shadow-[0px_4px_20px_rgba(0,0,0,0.05)] overflow-hidden">
          <div className="flex-1">
            <span className="inline-block px-3 py-1 rounded-full bg-primary-fixed text-primary font-bold text-xs mb-4">LATEST UPDATE</span>
            <h1 className="headline-xl text-primary mb-6">Smart Food Habits for Pekanbaru Families</h1>
            <p className="text-lg text-on-surface-variant mb-8 max-w-xl">Master the art of seasonal shopping, food preservation, and healthy substitutions to save more while eating better.</p>
            <div className="flex flex-wrap gap-4">
              <button className="bg-primary text-white px-8 py-3 rounded-xl font-semibold hover:opacity-90 transition-opacity active:scale-95 duration-150 cursor-pointer">Start Learning</button>
              <button className="border border-outline text-primary px-8 py-3 rounded-xl font-semibold hover:bg-zinc-50 transition-colors active:scale-95 duration-150 cursor-pointer">Browse Categories</button>
            </div>
          </div>
          <div className="flex-1 w-full aspect-video lg:aspect-square relative rounded-2xl overflow-hidden shadow-xl">
            <img 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAdS8YHZEtWmIP_OPc3lEpAJzefST53KqBBZN2Q4DXB1KKWcSRtvaGJJc82Dar58_-Z2DQCUsKMepcLtIYMqhCL6xvnG3LmyEr8zkUQa4dk_ujcSB84c1PMV-4xIVEbByCqfoy_Ph7LpYOFLTIFMEMaoGw8yomkSsnZz78JfBmFNNxa8tKhcwU3S_pEOgKcZ1iXe06JCPoXVzxjyPjb111vo-xDtXUBLDAFxyvUIcQz8OzrekGn5XcweK06_TL-AsLVWMem_J4hADE" 
              alt="Local Market Produce"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-3">
        {categories.map((cat, i) => (
          <button 
            key={cat}
            className={`px-6 py-2 rounded-full font-medium text-sm transition-colors cursor-pointer active:scale-95 ${
              i === 0 ? 'bg-primary text-white hover:opacity-90' : 'bg-white border border-zinc-200 text-zinc-600 hover:border-primary hover:text-primary'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Bento Grid Articles */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        {/* Main Featured Card */}
        <article className="md:col-span-8 bg-white rounded-2xl overflow-hidden shadow-[0px_4px_20px_rgba(0,0,0,0.05)] flex flex-col hover:shadow-lg transition-all group">
          <div className="h-64 md:h-80 overflow-hidden relative">
            <img 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCZVGpkCRXOkfg7HzNDFmxJ3Z35ea4Rxud10e1Gy7ycyqwGjbroKAhEKuOkbqg8THMCu9RNgunXbxTw_QDdLY30cNZ2-mGq9gGQGFW_cCt4MRB8h_GniZA1MRkNoMY4FSYARSvGDowRgMqBrSwi1Wf29lP8m2AatShPsII6e0bM8WmOD_4iV9mwnIERM52W4OnMQ7siN_jHO9_jRCXh-Y6a0VNOthlOjg3e_m1MvFyYx4--vn1muP1hkc7flAk6zAyUvSugS1IClHU" 
              alt="Storage Guice"
              referrerPolicy="no-referrer"
            />
            <div className="absolute top-4 left-4">
              <span className="px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-primary text-xs font-bold uppercase tracking-wider shadow-sm">Top Guide</span>
            </div>
          </div>
          <div className="p-8 flex flex-col flex-grow">
            <h2 className="headline-lg text-zinc-900 mb-4">How to Store Local Vegetables to Last 3x Longer</h2>
            <p className="text-zinc-600 mb-6 leading-relaxed">The humid climate of Pekanbaru can be tough on fresh produce. Learn professional preservation techniques for local favorites like Sawi, Kangkung, and Cabai.</p>
            <div className="mt-auto flex items-center justify-between border-t border-zinc-100 pt-6">
              <div className="flex items-center gap-3 text-zinc-400">
                <Clock size={16} className="text-primary" />
                <span className="text-sm font-medium">8 min read</span>
              </div>
              <a className="text-primary font-bold flex items-center gap-2 hover:gap-3 transition-all cursor-pointer" href="#">
                Read Full Article <ArrowRight size={18} />
              </a>
            </div>
          </div>
        </article>

        {/* Side Stack */}
        <div className="md:col-span-4 flex flex-col gap-8">
          {/* Side Card 1 */}
          <article className="bg-white rounded-2xl overflow-hidden shadow-[0px_4px_20px_rgba(0,0,0,0.05)] flex flex-col hover:shadow-lg transition-all group">
            <div className="h-48 overflow-hidden">
              <img 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDczejtHv0vuALPeqx4TpxBfMj5RyuZxfpBs5zdm-28z0QInOjkpMe7F97q3YJy---MR6qMV_XjxG-Zur0qcyDwr6nSgb5FF9iBlQ3IF0DfAS5ss118xJQFDNb_xux8kbag_xMGv-bTusfWLkdlhONwS8FfG0emvIPvmkP0KBVBPp1g5_mWMRWd0uiDnBwhE7bJ5LGDdaQUFD37SB8Xkz3g6oppNMG8nIhZ2PAZeZOBTWms5ctv_4sC2wXpfH66cm3yVtZIHfpyHFg" 
                alt="Health substitutes"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="p-6">
              <h3 className="headline-md text-zinc-900 mb-3 text-lg leading-tight">Healthy Substitutes for Expensive Staples</h3>
              <p className="text-sm text-zinc-600 mb-4 line-clamp-2">When commodity prices spike, pivot your recipes. Discover high-nutrition alternatives to expensive seasonal items.</p>
              <a className="text-primary font-bold text-sm flex items-center gap-1 group cursor-pointer" href="#">
                Learn More <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </article>

          {/* Side Card 2 - Seasonal Calendar */}
          <article className="bg-white rounded-2xl overflow-hidden shadow-[0px_4px_20px_rgba(0,0,0,0.05)] flex flex-col hover:shadow-lg transition-all group">
            <div className="h-48 overflow-hidden bg-orange-50 flex items-center justify-center p-8">
              <div className="text-center flex flex-col items-center">
                <Calendar size={48} className="text-secondary mb-2" />
                <h4 className="headline-md text-secondary text-lg">Seasonal Calendar</h4>
              </div>
            </div>
            <div className="p-6">
              <h3 className="headline-md text-zinc-900 mb-3 text-lg leading-tight">Understanding Price Seasons</h3>
              <p className="text-sm text-zinc-600 mb-4 line-clamp-2">Timing is everything. See which months offer the lowest prices for rice, chilies, and meat in Riau province.</p>
              <a className="text-primary font-bold text-sm flex items-center gap-1 group cursor-pointer" href="#">
                View Schedule <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </article>
        </div>

        {/* Wide Card */}
        <article className="md:col-span-12 bg-zinc-900 text-white rounded-2xl overflow-hidden shadow-xl flex flex-col md:flex-row min-h-[300px]">
          <div className="flex-1 p-8 md:p-12 flex flex-col justify-center">
            <div className="flex items-center gap-2 text-primary-fixed mb-4">
              <Zap size={16} />
              <span className="text-xs font-bold uppercase tracking-widest">Quick Hack</span>
            </div>
            <h3 className="headline-lg mb-4">The "First-In, First-Out" Kitchen Strategy</h3>
            <p className="text-zinc-400 mb-8 max-w-xl">Reduce household food waste by up to 25% with this simple inventory management system used by professional kitchens.</p>
            <button className="bg-white text-zinc-900 w-fit px-8 py-3 rounded-xl font-bold hover:bg-zinc-200 transition-colors active:scale-95 duration-150 cursor-pointer">Get the PDF Guide</button>
          </div>
          <div className="w-full md:w-1/3 h-64 md:h-auto overflow-hidden relative">
            <img 
              className="w-full h-full object-cover grayscale opacity-60" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCBi2zX5OucThfqZ3I1n85PHoludJ9O3uKmnbabBzCE3-L8G21Y8gPbxuq6uWcmmo89-W2jfyLBDbyAHhXIRRelEJ19I-A2PVEqCqV8FWgJ88wOcXjeDhQan5CEghCnZMdCxGUtNr2nTq7Z74B7PEXaaB3dlcw6OAF1nWmjksNmjevFXNddXEe-g3lGYDuniAmjQ--PLqnWE5PIjSZvn9GywsEllv3rZwEaAsY5vIiZC3fDARnXm964bf1leq80ExABf-Bpd4dWWK0" 
              alt="organized pantry"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-zinc-900 to-transparent"></div>
          </div>
        </article>
      </div>

      {/* Market Insights Mini-Section */}
      <section>
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="headline-lg text-primary">This Week's Value Picks</h2>
            <p className="text-zinc-600">Based on AgroPredict's latest market data analysis.</p>
          </div>
          <button className="text-primary font-semibold border-b border-primary pb-0.5 hover:opacity-70 transition-opacity cursor-pointer active:scale-95">View Market Map</button>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {valuePicks.map((pick) => (
            <div key={pick.name} className="bg-white p-6 rounded-2xl border border-zinc-100 shadow-sm flex flex-col hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start mb-6">
                <span className="p-2.5 bg-zinc-50 rounded-xl text-primary">
                  {pick.icon}
                </span>
                <span className={`px-2 py-0.5 text-[10px] font-bold rounded ${
                  pick.status === 'PRICE DROP' ? 'bg-green-100 text-green-700' :
                  pick.status === 'PEAK QUALITY' ? 'bg-primary-fixed text-primary' :
                  pick.status === 'BULK DEAL' ? 'bg-blue-100 text-blue-700' :
                  'bg-zinc-100 text-zinc-500'
                }`}>
                  {pick.status}
                </span>
              </div>
              <h4 className="headline-md text-lg mb-1">{pick.name}</h4>
              <p className="text-xs text-zinc-500 mb-6 leading-relaxed">{pick.desc}</p>
              <div className="mt-auto pt-4 border-t border-zinc-50">
                <span className="price-display text-primary">{pick.price}</span>
                <span className="text-xs text-zinc-400 font-medium ml-1">{pick.unit}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-primary/5 rounded-3xl p-8 lg:p-20 text-center border border-primary/10">
        <h2 className="headline-lg text-primary mb-4">Never miss a price drop again</h2>
        <p className="text-lg text-primary/70 mb-10 max-w-2xl mx-auto">Get weekly meal planning tips based on real-time market data and local Pekanbaru harvest forecasts delivered to your inbox.</p>
        <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto" onSubmit={(e) => e.preventDefault()}>
          <input 
            className="flex-grow px-6 py-4 rounded-xl border border-zinc-200 focus:outline-none focus:ring-2 focus:ring-primary bg-white shadow-sm transition-all" 
            placeholder="your@email.com" 
            type="email"
            required
          />
          <button className="bg-primary text-white px-10 py-4 rounded-xl font-bold hover:shadow-lg transition-all active:scale-95 duration-150 cursor-pointer" type="submit">Subscribe</button>
        </form>
      </section>
    </div>
  );
}
