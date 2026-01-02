import { useState } from "react";
import { ChevronDown } from "lucide-react";
import ImgBgContact from '../../public/chemist-2815640.jpg';

type Product = {
  name: string;
  composition: string;
  packing: string;
};

type Category = {
  id: string;
  title: string;
  products: Product[];
};

const catalog: Category[] = [
  {
    id: "oils",
    title: "Oils",
    products: [
      { name: "Test Enanthate", composition: "250mg/ml", packing: "10ml vial" },
      { name: "Sustanon", composition: "250mg/ml", packing: "10ml vial" },
      { name: "Test Propionate", composition: "100mg/ml", packing: "10ml vial" },
      { name: "Boldenone", composition: "200mg/ml", packing: "10ml vial" },
      { name: "Deca", composition: "200mg/ml", packing: "10ml vial" },
      { name: "NPP", composition: "100mg/ml", packing: "10ml vial" },
      { name: "Tren Ace", composition: "100mg/ml", packing: "10ml vial" },
      { name: "Tren Enanthate", composition: "200mg/ml", packing: "10ml vial" },
      { name: "Masteron Propionate", composition: "100mg/ml", packing: "10ml vial" },
    ],
  },
  {
    id: "oral",
    title: "Orals",
    products: [
      { name: "Dianabol", composition: "10mg", packing: "100 tabs" },
      { name: "Anavar", composition: "10mg", packing: "100 tabs" },
      { name: "Winstrol", composition: "10mg", packing: "100 tabs" },
      { name: "Turinabol", composition: "10mg", packing: "100 tabs" },
      { name: "Anadrol (Oxymetholone)", composition: "25mg", packing: "50 tabs" },
      { name: "Superdrol (Methasterone)", composition: "10mg", packing: "50 caps" },
      { name: "Halotestin (Fluoxymesterone)", composition: "5mg", packing: "50 tabs" },
      { name: "Primobolan Oral (Methenolone Acetate)", composition: "25mg", packing: "50 tabs" },
    ],
  },
  {
    id: "peptides",
    title: "Peptides",
    products: [
      { name: "Retatrutide", composition: "10mg", packing: "Vial" },
      { name: "GHK-CU", composition: "100mg", packing: "Vial" },
      { name: "CJC with DAC", composition: "5mg", packing: "Vial" },
    ],
  },
];

export const CatalogPage = () => {
  // Primeira FAQ aberta automaticamente
  const [openCategory, setOpenCategory] = useState<string>(catalog[0].id);

  const toggleCategory = (id: string) => {
    setOpenCategory((prev) => (prev === id ? "" : id));
  };

  return (
    <main className="mx-auto">
      <img
        src={ImgBgContact}
        alt="Background Contact"
        className="w-full h-[16rem] md:h-[18rem] object-cover"
      />
      <div className="container mx-auto px-6 py-20 max-w-5xl space-y-10">
        <header className="text-left space-y-4">
          <h1 className="text-4xl md:text-5xl font-heading font-bold">
            Our Products
          </h1>
          <p className="text-gray-600 max-w-2xl">
            Pharmaceutical-grade compounds organized by category. Clear compositions and standardized packaging.
          </p>
        </header>

        <section className="space-y-6">
          {catalog.map((category, index) => {
            const isOpen = openCategory === category.id;

            return (
              <div
                key={category.id}
                className="border border-gray-200  overflow-hidden bg-white"
              >
                {/* FAQ HEADER */}
                <button
                  onClick={() => toggleCategory(category.id)}
                  className="w-full flex items-center justify-between px-8 py-6 text-left"
                >
                  <div>
                    <h2 className="text-1xl font-bold">
                      {category.title}
                    </h2>
                    <p className="text-sm text-gray-500">
                      {category.products.length} products
                    </p>
                  </div>
                  <ChevronDown
                    className={`h-6 w-6 transition-transform duration-300 ${isOpen ? "rotate-180" : ""
                      }`}
                  />
                </button>

                {/* FAQ CONTENT */}
                {isOpen && (
                  <div
                    className="
      overflow-hidden
      animate-accordion-down
    "
                  >
                    {/* WRAPPER DA TABELA (DESTAQUE) */}
                    <div className="border-t border-gray-300 bg-gray-50 overflow-x-auto px-6 py-4">

                      <table className="w-full border-collapse text-sm min-w-[640px] md:min-w-full bg-white">

                        <thead>
                          <tr className="border-b border-gray-300 last:border-b-0">
                            <th className="w-12 px-3 py-3 text-left font-semibold text-white bg-purple-600 border-r border-purple-700">
                              #
                            </th>
                            <th className="px-4 py-3 text-left font-semibold text-white bg-purple-600 border-r border-purple-700">
                              Product
                            </th>
                            <th className="w-32 px-4 py-3 text-left font-semibold text-white bg-purple-600 border-r border-purple-700">
                              Composition
                            </th>
                            <th className="w-32 px-4 py-3 text-left font-semibold text-white bg-purple-600">
                              Packing
                            </th>
                          </tr>
                        </thead>

                        <tbody>
                          {category.products.map((product, idx) => (
                            <tr
                              key={idx}
                              className="border-b border-gray-200"
                            >
                              {/* NUMBER */}
                              <td className="px-4 py-3 text-gray-900 border-r border-gray-200 last:border-r-0">
                                {idx + 1}
                              </td>

                              {/* PRODUCT NAME (BRANCO) */}
                              <td className="px-4 py-3 text-gray-900 border-r border-gray-200 last:border-r-0">
                                {product.name}
                              </td>

                              {/* COMPOSITION (BRANCO) */}
                              <td className="px-4 py-3 text-gray-900 border-r border-gray-200 last:border-r-0">
                                {product.composition}
                              </td>

                              {/* PACKING (BRANCO) */}
                              <td className="px-4 py-3 text-gray-900 border-r border-gray-200 last:border-r-0">
                                {product.packing}
                              </td>
                            </tr>
                          ))}
                        </tbody>

                      </table>
                      <div className="h-px w-full bg-gray-300 mt-4" />

                    </div>
                  </div>
                )}

              </div>
            );
          })}
        </section>
      </div>

    </main>
  );
};
