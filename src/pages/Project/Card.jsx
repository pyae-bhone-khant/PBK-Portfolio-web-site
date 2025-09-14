import React, { useState, useEffect } from "react";

const cards = [
  { id: 1, title: "To-Do-List", img: "/src/Image/img.png" },
  { id: 2, title: "social", img: "/src/Image/img.png" },
  { id: 3, title: "profile-website", img: "/src/Image/img.png" },
  { id: 4, title: "game", img: "/src/Image/img.png" },
  { id: 5, title: "simple-app", img: "/src/Image/img.png" },
];

function useResponsiveCards() {
  function getCardsPerPage() {
    if (window.innerWidth < 640) return 1;
    if (window.innerWidth < 1024) return 2;
    return 3;
  }
  const [cardsPerPage, setCardsPerPage] = useState(getCardsPerPage());
  useEffect(() => {
    function handleResize() {
      setCardsPerPage(getCardsPerPage());
    }
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  return cardsPerPage;
}

export default function Card() {
  const cardsPerPage = useResponsiveCards();
  const [start, setStart] = useState(0);
  const [transition, setTransition] = useState(false);

  // Improved looping logic for Prev
  function prev() {
    setTransition(true);
    setTimeout(() => {
      setTransition(false);
      setStart((prevStart) => {
        if (prevStart === 0) {
          const remainder = cards.length % cardsPerPage;
          if (remainder === 0) {
            return cards.length - cardsPerPage;
          } else {
            return cards.length - remainder;
          }
        } else {
          return prevStart - cardsPerPage;
        }
      });
    }, 200);
  }

  // Loop Next to start
  function next() {
    setTransition(true);
    setTimeout(() => {
      setTransition(false);
      setStart((prevStart) =>
        prevStart + cardsPerPage >= cards.length ? 0 : prevStart + cardsPerPage
      );
    }, 200);
  }

  // Calculate visible cards (loop if needed)
  let visibleCards = [];
  for (let i = 0; i < cardsPerPage; i++) {
    const idx = (start + i) % cards.length;
    visibleCards.push(cards[idx]);
  }

  return (
    <div>
      <div
        className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 transition-all duration-200 ${
          transition ? "opacity-0 scale-95" : "opacity-100 scale-100"
        }`}
      >
        {visibleCards.map((card) => (
          <div
            key={card.id}
            className="border border-border px-12 py-4 shadow-lg w-90 h-95 m-4 text-center rounded-2xl bg-white dark:bg-gray-800 transition-all duration-200"
          >
            <img
              src={card.img}
              alt="Project photo"
              className="w-80 h-40 rounded-2xl mb-2"
            />
            <h2 className="font-4xl font-bold">{card.title}</h2>
            <p className="text-center">
              Lorem ipsum dolor, sit amet consectetur adipisicing elit. Laborum
              suscipit officia rerum, repellendus distinctio corru
            </p>
            <div className="flex justify-center gap-4 mt-4 mb-4">
              <a
                href="#"
                className="rounded py-2 px-6 bg-primary text-background hover:opacity-80 transition"
              >
                view Demo
              </a>
              <a
                href="#"
                className="border rounded py-2 px-6 border-primary hover:bg-primary hover:text-background transition"
              >
                Git Hub
              </a>
            </div>
          </div>
        ))}
      </div>
      <div className="flex justify-end gap-4 mt-4 mb-4">
        <button
          onClick={prev}
          className="rounded py-2 px-6 bg-primary text-background hover:opacity-80 transition"
        >
          Prev
        </button>
        <button
          onClick={next}
          className="border rounded py-2 px-6 border-primary hover:bg-primary hover:text-background transition"
        >
          Next
        </button>
      </div>
    </div>
  );
}