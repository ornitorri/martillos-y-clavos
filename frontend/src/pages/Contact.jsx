import Navbar from "../components/Navbar";

function Contact() {
  return (
    <>
      <Navbar />

      <section className="min-h-screen bg-gray-100 flex items-center justify-center">

        <div className="bg-white shadow-xl rounded-2xl p-10 max-w-4xl w-full">

          <h1 className="text-5xl font-bold text-orange-500 mb-8">
            Contáctanos
          </h1>

          <p className="text-gray-700 text-lg mb-6">
            En Martillos & Clavos estamos comprometidos con brindar materiales
            de construcción y herramientas de la mejor calidad para hogares,
            empresas y grandes proyectos.
          </p>

          <div className="space-y-4 text-lg">

            <p>
              📍 Dirección: Calle 25 #18-45, Pereira, Colombia
            </p>

            <p>
              📞 Teléfono: (+57) 320 123 4567
            </p>

            <p>
              📧 Correo: contacto@martillosyclavos.com
            </p>

            <p>
              🕒 Horario: Lunes a Sábado - 7:00 AM a 6:00 PM
            </p>

          </div>

        </div>

      </section>

    </>
  );
}

export default Contact;