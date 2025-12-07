import React, { useState } from "react";

export default function BookingForm() {
  const [form, setForm] = useState({ 
    name: "", 
    email: "", 
    service: "Corte", 
    date: "", 
    time: "" 
  });
  const [message, setMessage] = useState("");

  const services = ["Corte", "Coloração", "Manicure", "Pedicure", "Massagem"];

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("Enviando agendamento...");

    try {
      const response = await fetch("http://localhost:4000/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      if (response.ok) {
        setMessage("✅ Agendamento realizado com sucesso! Verifique o console do servidor.");
        setForm({ name: "", email: "", service: "Corte", date: "", time: "" }); // Limpa o formulário
      } else {
        setMessage("❌ Erro ao agendar. Tente novamente.");
      }
    } catch (error) {
      console.error("Erro de conexão:", error);
      setMessage("❌ Erro de conexão com a API.");
    }
  };

  return (
    <div id="booking-form" className="w-full max-w-lg mx-auto bg-white p-8 rounded-lg shadow-2xl border border-gray-100">
      <h3 className="text-2xl font-bold mb-6 text-indigo-600">Agende Seu Serviço</h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700">Nome Completo</label>
          <input type="text" name="name" id="name" value={form.name} onChange={handleChange} required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-indigo-500 focus:border-indigo-500" />
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
          <input type="email" name="email" id="email" value={form.email} onChange={handleChange} required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-indigo-500 focus:border-indigo-500" />
        </div>
        
        <div>
          <label htmlFor="service" className="block text-sm font-medium text-gray-700">Serviço</label>
          <select name="service" id="service" value={form.service} onChange={handleChange} required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-indigo-500 focus:border-indigo-500">
            {services.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>

        <div className="flex space-x-4">
          <div className="w-1/2">
            <label htmlFor="date" className="block text-sm font-medium text-gray-700">Data</label>
            <input type="date" name="date" id="date" value={form.date} onChange={handleChange} required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-indigo-500 focus:border-indigo-500" />
          </div>
          <div className="w-1/2">
            <label htmlFor="time" className="block text-sm font-medium text-gray-700">Hora</label>
            <input type="time" name="time" id="time" value={form.time} onChange={handleChange} required className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-indigo-500 focus:border-indigo-500" />
          </div>
        </div>

        <button type="submit" className="w-full bg-indigo-600 text-white font-bold py-3 px-4 rounded-md hover:bg-indigo-700 transition duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
          Confirmar Agendamento
        </button>
      </form>
      
      {message && (
        <p className={`mt-4 text-center font-medium ${message.startsWith('✅') ? 'text-green-600' : 'text-red-600'}`}>
          {message}
        </p>
      )}
    </div>
  );
}