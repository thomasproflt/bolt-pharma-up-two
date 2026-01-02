import { Mail, Phone, MapPin } from "lucide-react";
import ImgBgContact from '../../public/IMG-5775.jpg';

export const ContactPage = () => {
  return (
    <main className="container mx-auto px-0 py-0 space-y-0">
      <header className="text-center max-w-full mx-auto">
        <img
          src={ImgBgContact}
          alt="Background Contact"
          className="w-full h-[16rem] md:h-[18rem] object-cover"
        />
      </header>

      <div className="px-4 md:px-[3rem] pt-[2rem]">
        <h1 className="text-[22px] md:text-[26px] font-semibold tracking-wide">
          SEND A MESSAGE
        </h1>
      </div>

      <div className="grid lg:grid-cols-[1fr_260px] gap-8 md:gap-10 px-4 md:px-6 mt-6 pb-10">
        
        {/* FORM */}
        <form className="p-6 md:p-8 space-y-5">
          <div>
            <label className="text-[11px] uppercase tracking-widest text-gray-400">
              Name
            </label>
            <input
              type="text"
              className="mt-2 w-full border-b border-gray-200 px-0 py-2 text-[15px] outline-none"
              placeholder="Your name"
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label className="text-[11px] uppercase tracking-widest text-gray-400">
                Email
              </label>
              <input
                type="email"
                className="mt-2 w-full border-b border-gray-200 px-0 py-2 text-[15px] outline-none"
                placeholder="you@email.com"
              />
            </div>

            <div>
              <label className="text-[11px] uppercase tracking-widest text-gray-400">
                Phone
              </label>
              <input
                type="tel"
                className="mt-2 w-full border-b border-gray-200 px-0 py-2 text-[15px] outline-none"
                placeholder="+1 (555) 000-0000"
              />
            </div>
          </div>

          <div>
            <label className="text-[11px] uppercase tracking-widest text-gray-400">
              Topic
            </label>
            <select className="mt-2 w-full border-b border-gray-200 px-0 py-2 text-[15px] outline-none">
              <option>Product inquiry</option>
              <option>Verification issue</option>
              <option>Distribution partnership</option>
            </select>
          </div>

          <div>
            <label className="text-[11px] uppercase tracking-widest text-gray-400">
              Message
            </label>
            <textarea
              rows={4}
              className="mt-2 w-full border-b border-gray-200 px-0 py-2 text-[15px] outline-none"
              placeholder="Tell us how we can help."
            />
          </div>

          <button
            type="submit"
            className="w-full md:w-[10rem] bg-purple-600 text-white text-[15px] font-medium py-3 hover:bg-purple-700 transition-colors"
          >
            Send request
          </button>
        </form>

        {/* ASIDE */}
        <aside className="p-5 md:p-6 space-y-6 bg-[hsl(0,0%,25%)] rounded-xl">
          <p className="text-[11px] uppercase tracking-widest text-white/70">
            Direct lines
          </p>

          <div className="space-y-5">
            {[
              { icon: Mail, label: "Lab & verification", value: "verify@boltpharma.com" },
              { icon: Phone, label: "Global logistics", value: "+91 583 037 6790" },
              { icon: MapPin, label: "HQ", value: "Mumbai, Maharashtra – 400001" },
            ].map((item) => (
              <div key={item.label} className="flex items-start gap-3">
                <div className="bg-purple-600/15 text-purple-500 rounded-xl p-2">
                  <item.icon className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.35em] text-white/60">
                    {item.label}
                  </p>
                  <p className="text-[14px] font-medium text-gray-200 leading-snug">
                    {item.value}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <span className="text-[13px] text-white/80">
            Manufactured by Bolt Pharma
          </span>

          <div className="bg-white/10 text-white p-4 rounded-xl space-y-1">
            <p className="text-[10px] uppercase tracking-[0.35em] text-white/60">
              Office hours
            </p>
            <p className="text-[14px] font-medium">
              Mon–Fri · 09:00 – 18:00 GMT-5
            </p>
          </div>
        </aside>

      </div>
    </main>
  );
};
