import React from "react";
import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";

const contactItems = [
  {
    id: 1,
    icon: Mail,
    title: "Mumbai, Maharashtra – 400001",
  },
  {
    id: 2,
    icon: MapPin,
    title: "contact@boltpharma.com",
  },
];

export const Footer = () => {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 mt-auto">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Column */}
          <div className="col-span-1 md:col-span-2">
            <h1 className="text-black text-2xl">About</h1>
            <p className="text-gray-600 text-sm mb-4 max-w-md">
              At Medil Pharma PVT. LTD we are driven by the desire to deliver value and real world outcomes to patients, providers and payers. To be more precise, from clinical trials to commercialization. To make the most of limited resources while maximizing success.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-600 hover:text-purple-600 text-sm transition-colors">Home</Link></li>
              <li><Link to="/catalog" className="text-gray-600 hover:text-purple-600 text-sm transition-colors">Products</Link></li>
              {/*<li><Link to="/about" className="text-gray-600 hover:text-purple-600 text-sm transition-colors">About Us</Link></li>*/}
              <li><Link to="/contact" className="text-gray-600 hover:text-purple-600 text-sm transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Contact</h3>

            <ul className="space-y-4">
              {contactItems.map((item) => {
                const Icon = item.icon;

                return (
                  <li key={item.id} className="flex items-start gap-3">
                    <Icon className="h-5 w-5 text-purple-600 mt-0.5" />
                    <span className="text-sm text-gray-600">
                      {item.title}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>

        </div>
      </div>
      <div className="flex items-center justify-center bg-black text-white py-2">
        <span className="text-[14px]">© {new Date().getFullYear()} Bolt Pharma. All rights reserved.</span>
      </div>
    </footer>
  );
};
