
import React from 'react';

const About: React.FC = () => {
  const stats = [
    { label: 'Response Rate', value: '81%' },
    { label: 'Quality Rating', value: '85%' },
    { label: 'Delivery Success', value: '77%' },
    { label: 'Years Experience', value: '12+' },
  ];

  return (
    <section id="about" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2">
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&q=80&w=1200" 
                alt="Modern Textile Loom Facility" 
                className="rounded-3xl shadow-2xl relative z-10 w-full h-[500px] object-cover"
              />
              <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-indigo-100 rounded-full -z-0"></div>
              <div className="absolute -top-10 -left-10 w-48 h-48 bg-slate-100 rounded-3xl rotate-12 -z-0 border border-slate-200"></div>
              
              <div className="absolute bottom-8 left-8 z-20 bg-white/95 backdrop-blur shadow-xl p-6 rounded-2xl flex items-center gap-4 border border-indigo-50">
                <div className="w-12 h-12 rounded-full bg-indigo-600 flex items-center justify-center text-white">
                  <i className="fas fa-industry"></i>
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-400 uppercase">Legal Status</div>
                  <div className="text-slate-900 font-bold">Manufacturer - Exporter</div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="lg:w-1/2">
            <span className="text-indigo-600 font-bold tracking-widest uppercase text-xs">Our Legacy</span>
            <h2 className="text-4xl font-bold mt-4 mb-8 leading-tight text-slate-900">Expertise in Hotel & Hospital Bed Linen Since 2012</h2>
            <p className="text-slate-600 text-lg mb-6 leading-relaxed">
              Established in 2012, Asham Overseas is a leading Manufacturer and Wholesaler of fine Bed Linen and Upholstery Fabrics. Based in the textile hub of Panipat, we have spent over a decade perfecting the art of home and commercial textiles.
            </p>
            <p className="text-slate-600 text-lg mb-10 leading-relaxed">
              Our core expertise lies in high-durability linens designed specifically for the hospitality and healthcare sectors, where quality meets intensive daily usage requirements.
            </p>

            <div className="grid grid-cols-2 gap-8 border-t border-slate-100 pt-8">
              {stats.map(stat => (
                <div key={stat.label}>
                  <div className="text-3xl font-bold text-indigo-600 mb-1">{stat.value}</div>
                  <div className="text-sm font-medium text-slate-500">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="mt-12 flex items-center gap-4 p-4 bg-slate-50 rounded-2xl">
              <img 
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=100&h=100" 
                alt="Jatin Chugh - CEO" 
                className="w-16 h-16 rounded-full object-cover shadow-md border-2 border-white"
              />
              <div>
                <div className="font-bold text-slate-900">Jatin Chugh</div>
                <div className="text-xs text-indigo-600 font-bold uppercase tracking-wider">Chief Executive Officer</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
