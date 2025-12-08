import React from "react";

export default function Hero() {
  return (
    <section className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-lg p-8 shadow-xl">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <h2 className="text-4xl font-extrabold mb-2">Seu Salão, Seus Clientes, Seu App.</h2>
          <p className="text-lg opacity-90">Agende serviços de beleza de forma rápida e intuitiva. Experimente nosso Piloto!</p>
        </div>
        <a href="#booking-form" className="bg-white text-indigo-600 font-bold py-3 px-8 rounded-full shadow-lg hover:bg-gray-100 transition duration-300">
          Agendar Agora
        </a>
      </div>
    </section>
  );
}