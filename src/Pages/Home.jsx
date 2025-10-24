import React from "react";
import { Link } from "react-router-dom";
import { PackageCheck, FileText, ListOrdered } from "lucide-react";


import Aspirin from "../assets/drugs/aspirin.jpg";
import Vasonit from "../assets/drugs/Vasonit.jpg";
import Panadol from "../assets/drugs/Panadol.jpg";
import vittaminc from "../assets/drugs/vittaminc.webp"

const dummyDrugs = [
  { id: 1, name: "vittaminc", image: vittaminc },
  { id: 2, name: "Vasonit", image: Vasonit },
  { id: 3, name: "Aspirin", image: Aspirin },
  { id: 4, name: "Panadol", image: Panadol },
];

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-blue-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-700 to-blue-900 text-white py-20 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-5xl font-extrabold mb-6 drop-shadow-lg">
            Streamline Your Pharmacy Orders with SPC
          </h1>
          <p className="max-w-3xl mx-auto text-lg font-light mb-8 drop-shadow-sm">
            Manage pharmaceutical orders efficiently and accurately with our
            powerful online system.
          </p>
          <Link
            to="/ViewDrug"
            className="inline-block bg-white text-blue-900 font-semibold px-8 py-3 rounded-full shadow-lg hover:bg-blue-100 transition"
          >
            Place New Order
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
          Key Features
        </h2>
        <div className="flex flex-col md:flex-row justify-center gap-10">
          {[{
            to: "/ViewDrug",
            icon: <PackageCheck size={48} className="text-blue-700" />,
            title: "Place New Order",
            description: "Create pharmacy orders quickly and easily."
          },
          {
            to: "/Contact",
            icon: <FileText size={48} className="text-green-600" />,
            title: "Our Contact",
            description: "Reach out to our support team anytime."
          },
          {
            to: "/About",
            icon: <ListOrdered size={48} className="text-purple-600" />,
            title: "About SPC",
            description: "Learn more about our order management system."
          }].map(({to, icon, title, description}) => (
            <Link
              key={title}
              to={to}
              className="bg-white rounded-3xl p-8 flex flex-col items-center text-center shadow-md hover:shadow-xl transition max-w-xs mx-auto md:mx-0"
            >
              {icon}
              <h3 className="text-xl font-semibold mt-6 mb-3 text-gray-900">
                {title}
              </h3>
              <p className="text-gray-600 text-sm">{description}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Drug Gallery */}
      <section className="max-w-6xl mx-auto px-6 pb-20">
        <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
          Popular Drugs
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8">
          {dummyDrugs.map(({ id, name, image }) => (
            <div
              key={id}
              className="bg-white rounded-xl shadow-lg overflow-hidden cursor-pointer transform hover:scale-105 transition"
              title={name}
            >
              <img
                src={image}
                alt={name}
                className="w-full h-48 object-cover"
                loading="lazy"
              />
              <div className="p-4 text-center">
                <h3 className="text-lg font-semibold text-gray-900">{name}</h3>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
