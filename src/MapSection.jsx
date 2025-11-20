// ...existing code...
export default function MapSection() {
  return (
    <section className="bg-black/60 py-16 flex flex-col items-center" id="rezervacija">
      <h2 className="text-5xl font-bold text-yellow-500 mb-15">Naša Lokacija</h2>

      <iframe
        title="Rent a car 55 - Lokacija"
        src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d246.05822857217387!2d18.950322665066462!3d42.77264391153578!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e1!3m2!1ssr!2s!4v1763500621500!5m2!1ssr!2s" 
        className="w-full max-w-5xl h-96 rounded-xl border border-neutral-700 shadow-lg mr-4 ml-4"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      ></iframe>
    </section>
  );
}
// ...existing code...