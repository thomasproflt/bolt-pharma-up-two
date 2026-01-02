import { Link } from "react-router-dom";
import { ShieldCheck, Microscope, Activity, FlaskConical } from "lucide-react";
import imgCatalog1 from '../../public/assets/ANADROL.png';
import imgCatalog2 from '../../public/assets/ANAVAR.png';
import imgCatalog3 from '../../public/assets/GHKCU.png';
import imgCatalog4 from '../../public/assets/GHRP6.png';
import imgCatalog5 from '../../public/assets/TB500.png';
import imgCatalog6 from '../../public/assets/Reta.png';

const stats = [
  { label: "Verified Batches", value: "18K+" },
  { label: "Partnered Gyms", value: "120+" },
  { label: "Counterfeits Blocked", value: "4.2K" },
];

const featuredProducts = [
  { title: "Bold 200", compound: "Boldenone Undecylenate", metric: "200mg/ml" },
  { title: "Deca 200", compound: "Nandrolone Decanoate", metric: "200mg/ml" },
  { title: "Masteron P", compound: "Drostanolone Propionate", metric: "100mg/ml" },
  { title: "Anavar 10", compound: "Oxandrolone", metric: "10mg/tab" },
];

const manufacturingPillars = [
  {
    title: "Pharmaceutical Lab",
    description: "GMP-certified lines with redundant temperature & pressure control",
    icon: Microscope,
  },
  {
    title: "Lot Traceability",
    description: "Serialized tracking welded into packaging + QR authentication",
    icon: ShieldCheck,
  },
  {
    title: "Human Performance",
    description: "Formulations mapped to athlete feedback & biomarker studies",
    icon: Activity,
  },
];

const catalogItems = [
  {
    id: 1,
    link: '/catalog',
    img: imgCatalog1,
    title: "Title",
  },
  {
    id: 2,
    link: '/catalog',
    img: imgCatalog2,
    title: "Title",
  },
  {
    id: 3,
    link: '/catalog',
    img: imgCatalog3,
    title: "Title",
  },
  {
    id: 4,
    link: '/catalog',
    img: imgCatalog4,
    title: "Title",
  },
  {
    id: 5,
    link: '/catalog',
    img: imgCatalog5,
    title: "Title",
  },
  {
    id: 6,
    link: '/catalog',
    img: imgCatalog6,
    title: "Title",
  },
];

export const HomePage = () => {
  return (
    <div className="space-y-8 pb-0">
      <section className="relative min-h-screen flex items-center">
        {/* Background image */}
        <div className="absolute inset-0 z-0">
          <img
            src="/BackgroundPhoto.jpg"
            alt="Background"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Content */}
        <div className="relative mt-32 md:mt-48 lg:mt-[20rem] z-20 container mx-auto px-4 sm:px-6 w-full">
        </div>
      </section>

      <section className="min-h-screen container mx-auto bg-white text-black
py-12 px-4 sm:px-6 md:px-12 lg:px-24">
        <div className="relative z-20 container mx-auto px-6 w-full">
          {/* Overlay cards */}
          <div className="relative -top-[15rem]">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 bg-white gap-6 p-6 md:p-8">

              {/* Manufacturing Integrity */}
              <div className="text-black">
                <ShieldCheck className="h-8 w-8 mb-4 text-purple-600" />
                <h3 className="text-lg font-semibold mb-3">
                  Manufacturing Integrity
                </h3>
                <p className="text-sm text-black/80 leading-relaxed">
                  Bolt Pharma operates with structured production workflows designed to ensure consistency, accuracy, and repeatability across all manufactured compounds.
                </p>
              </div>

              {/* Analytical Engineering */}
              <div className="text-black">
                <Microscope className="h-8 w-8 mb-4 text-purple-600" />
                <h3 className="text-lg font-semibold mb-3">
                  Analytical Engineering
                </h3>
                <p className="text-sm text-black/80 leading-relaxed">
                  Advanced analytical systems and in-house testing methods are utilized to evaluate compound composition, stability, and performance throughout development.
                </p>
              </div>

              {/* Applied Research */}
              <div className="text-black">
                <FlaskConical className="h-8 w-8 mb-4 text-purple-600" />
                <h3 className="text-lg font-semibold mb-3">
                  Applied Research
                </h3>
                <p className="text-sm text-black/80 leading-relaxed">
                  Our research initiatives focus on chemical pathways, molecular optimization, and formulation strategies to support experimental and development-driven applications.
                </p>
              </div>

              {/* Quality Verification */}
              <div className="text-black">
                <Activity className="h-8 w-8 mb-4 text-purple-600" />
                <h3 className="text-lg font-semibold mb-3">
                  Quality Verification
                </h3>
                <p className="text-sm text-black/80 leading-relaxed">
                  Each production batch is subject to systematic verification procedures, including identity confirmation and analytical review, prior to release.
                </p>
              </div>

            </div>
          </div>
        </div>
        <div className="">
          <div className="flex flex-col lg:flex-row gap-10 lg:gap-16">
            <div className="max-w-xl">
              <h1 className="text-3xl md:text-4xl mb-5">Bolt Pharma is one of the leading manufacturers and exporters of pharmaceutical products in Country.</h1>
              <p className="text-gray-600 text-base leading-relaxed">At Bolt Pharma, we are dedicated to meet the global standards and become the most preferred partner of choice for pharma products and contract manufacturing around the globe. We focus on innovation, trustworthiness, reliability, and world-class standards which have helped us achieve major breakthrough in cross-boundary sales. From procurement, production, planning, manufacturing, testing, despatch, and finance to managing human resource, we have adapted to innovation and our systems are ERP focused. With emphasis on TQM, we continually detect and eliminate errors in the manufacturing process and streamline the supply chain management.
                <br />
                <br />
                Value building in human relations is a core element of Bolt Pharma. The company has around 1400 employees throughout India and abroad. Our employees and associates are important to us and we cherish them as part of our ever-growing family.</p>
            </div>
            <div className="w-full max-w-md mx-auto lg:mx-0">
              <img
                src="/collagen-peptides.png"
                alt="Our Mission"
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="min-h-screen bg-gray-100 container mx-auto py-10 px-5 md:px-20 lg:py-[5rem] lg:px-40">
        <div className="">
          <div className="flex flex-col lg:flex-row gap-10 lg:gap-16">
            <div className="max-w-xl">
              <h1 className="text-4xl md:text-5xl mb-5">
                Our Mission
              </h1>

              <p className="text-base leading-relaxed">
                Several people throughout the world do not have access to good health as they can't afford expensive medicines. Bolt Pharma addresses this urgent need by offering expensive innovative medicines—at a fraction of the cost—in countries worldwide. Our team leverages its inherent strength—two of India's most advanced manufacturing facilities—to present a distinct cost advantage for all of our customers.
              </p>
            </div>

            <div className="w-full max-w-sm mx-auto lg:mx-0">
              <img
                src="/colab.png"
                alt="Our Mission"
                className="w-full h-auto object-cover"
              />
            </div>
          </div>

        </div>
      </section>

      <section className="min-h-screen container mx-auto py-10 px-5 md:px-20 lg:py-[5rem] lg:px-40">
        <div className="">
          <div className="flex flex-col lg:flex-row gap-10 lg:gap-16">
            <div className="max-w-xl">
              <h1 className="text-4xl md:text-5xl mb-5">
                About us
              </h1>

              <p className="text-base leading-relaxed">
                Bolt Pharma is a pharmaceutical company committed to expanding global access to high-quality healthcare solutions. The company operates with a clear mission: to make advanced and innovative medicines available to populations that are often excluded due to high treatment costs.
                <br />
                <br />
                By leveraging vertically integrated operations and two state-of-the-art manufacturing facilities located in India, Bolt Pharma achieves a significant cost-efficiency advantage without compromising quality, safety, or regulatory compliance. These facilities operate under stringent international manufacturing standards, enabling scalable production and consistent product reliability.
                <br />
                <br />
                Bolt Pharma focuses on the development, manufacturing, and global distribution of complex and high-value pharmaceutical products, delivering them to international markets at a fraction of the traditional cost. This approach allows healthcare providers, distributors, and patients to access therapies that would otherwise be financially unattainable.
                <br />
                <br />
                Through technical excellence, operational efficiency, and a strong commitment to quality assurance, Bolt Pharma positions itself as a reliable partner in the global pharmaceutical supply chain, contributing to more equitable access to essential and innovative medicines worldwide.
              </p>
            </div>

            <div className="w-full max-w-sm mx-auto lg:mx-0 overflow-hidden rounded-xl">
              <img
                src="/laboratory-5.jpg"
                alt="Our Mission"
                className="w-full h-full object-cover rounded-xl"
              />
            </div>
          </div>

        </div>
      </section>
    </div>
  );
};
