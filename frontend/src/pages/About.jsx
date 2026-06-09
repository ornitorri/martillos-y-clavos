import Navbar from "../components/Navbar";

function About() {
  return (
    <>
      <Navbar />

      <section className="bg-gray-100 min-h-screen py-20">

        <div className="max-w-6xl mx-auto">

          <div className="bg-white shadow-xl rounded-2xl overflow-hidden">

            <div className="bg-orange-500 p-8">

              <h1 className="text-5xl font-bold text-white">
                Acerca de Nosotros
              </h1>

            </div>

            <div className="p-10 space-y-8 text-gray-700 leading-8 text-lg">

              <p>

                Martillos & Clavos nace con el propósito de ofrecer una experiencia moderna dentro del sector ferretero, integrando la atención personalizada de una ferretería tradicional con las ventajas de una plataforma digital. Nuestra empresa pone a disposición de hogares, empresas constructoras, arquitectos, ingenieros y trabajadores independientes una amplia variedad de herramientas, materiales de construcción, pinturas, productos eléctricos y accesorios especializados para cada proyecto.

              </p>

              <p>

                Trabajamos constantemente para ofrecer productos de alta calidad respaldados por marcas reconocidas, garantizando seguridad, durabilidad y confianza en cada compra. Nuestro equipo está conformado por personas capacitadas que brindan asesoría personalizada para ayudar a nuestros clientes a encontrar la mejor solución según sus necesidades.

              </p>

              <p>

                En Martillos & Clavos creemos que construir significa transformar ideas en realidades. Por ello, buscamos convertirnos en un aliado estratégico para quienes desean mejorar sus hogares, desarrollar proyectos comerciales o ejecutar grandes obras de infraestructura, ofreciendo innovación, servicio y compromiso en cada etapa del proceso.

              </p>

            </div>

          </div>

        </div>

      </section>
    </>
  );
}

export default About;