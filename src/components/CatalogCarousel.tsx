import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

interface CatalogItem {
    link: string,
    id: number;
    img: string;
    title: string;
}

interface Props {
    items: CatalogItem[];
}

export const CatalogCarousel = ({ items }: Props) => {
    const [current, setCurrent] = useState(0);
    const [itemsPerView, setItemsPerView] = useState(3);

    /* Responsividade */
    useEffect(() => {
        const updateView = () => {
            if (window.innerWidth < 640) setItemsPerView(1);
            else if (window.innerWidth < 1024) setItemsPerView(2);
            else setItemsPerView(3);
        };

        updateView();
        window.addEventListener("resize", updateView);
        return () => window.removeEventListener("resize", updateView);
    }, []);

    const totalSlides = Math.ceil(items.length / itemsPerView);

    const next = () => {
        setCurrent((prev) => (prev + 1) % totalSlides);
    };

    const prev = () => {
        setCurrent((prev) => (prev - 1 + totalSlides) % totalSlides);
    };

    return (
        <div className="relative w-full overflow-hidden">
            {/* Track */}
            <div
                className="flex transition-transform duration-700 ease-in-out"
                style={{
                    transform: `translateX(-${current * 100}%)`,
                }}
            >
                {Array.from({ length: totalSlides }).map((_, slideIndex) => (
                    <div
                        key={slideIndex}
                        className="grid gap-5 px-2 min-w-full
                       grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
                    >
                        {items
                            .slice(
                                slideIndex * itemsPerView,
                                slideIndex * itemsPerView + itemsPerView
                            )
                            .map((item) => (
                                <Link
                                    to={item.link}
                                    key={item.id}
                                    className="bg-gray-200 rounded-xl overflow-hidden"
                                >
                                    <div className="overflow-hidden">
                                        <img
                                            src={item.img}
                                            alt={item.title}
                                            className="w-[17rem] h-[500px] object-cover
                                 transition-transform duration-500 hover:scale-105"
                                        />
                                    </div>
                                    {/**<h1 className="text-2xl p-4">{item.title}</h1> */}
                                </Link>
                            ))}
                    </div>
                ))}
            </div>

            {/* Dots + Arrows */}
            <div className="flex items-center justify-center gap-4 mt-10">
                <button
                    onClick={prev}
                    className="p-2 rounded-full border hover:bg-gray-100 transition"
                >
                    <ChevronLeft />
                </button>

                <div className="flex gap-3">
                    {Array.from({ length: totalSlides }).map((_, index) => (
                        <span
                            key={index}
                            className={`w-3 h-3 rounded-full transition-colors duration-300 ${index === current ? "bg-purple-700" : "bg-gray-400"
                                }`}
                        />
                    ))}
                </div>

                <button
                    onClick={next}
                    className="p-2 rounded-full border hover:bg-gray-100 transition"
                >
                    <ChevronRight />
                </button>
            </div>
        </div>
    );
};