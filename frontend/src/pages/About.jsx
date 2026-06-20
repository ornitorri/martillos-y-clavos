import Navbar from "../components/Navbar";

function About() {
  return (
    <>
      <Navbar />

      <section className="bg-gray-100 min-h-screen py-20">

        <div className="max-w-6xl mx-auto space-y-12">

          {/* Acerca */}

          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">

            <div className="bg-orange-500 p-8">

              <h1 className="text-5xl font-bold text-white">

                Acerca de Nosotros

              </h1>

            </div>

            <div className="p-10 text-lg leading-8 text-gray-700 space-y-8">

              <p>

                Martillos & Clavos nace con el propósito de ofrecer una experiencia moderna dentro del sector ferretero, integrando la atención personalizada de una ferretería tradicional con las ventajas de una plataforma digital. Nuestra empresa pone a disposición de hogares, empresas constructoras, arquitectos, ingenieros y trabajadores independientes una amplia variedad de herramientas, materiales de construcción, pinturas, productos eléctricos y accesorios especializados para cada proyecto.

              </p>

              <p>

                Trabajamos constantemente para ofrecer productos de alta calidad respaldados por marcas reconocidas, garantizando seguridad, durabilidad y confianza en cada compra. Nuestro equipo está conformado por personas capacitadas que brindan asesoría personalizada para ayudar a nuestros clientes a encontrar la mejor solución según sus necesidades.

              </p>

              <p>

                En Martillos & Clavos creemos que construir significa transformar ideas en realidades. Buscamos convertirnos en un aliado estratégico para quienes desean mejorar sus hogares, desarrollar proyectos comerciales o ejecutar grandes obras de infraestructura, ofreciendo innovación, servicio y compromiso en cada etapa del proceso.

              </p>

            </div>

          </div>

          {/* Misión */}

          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">

            <div className="bg-gray-900 p-8">

              <h2 className="text-4xl font-bold text-orange-500">

                Nuestra Misión

              </h2>

            </div>

            <div className="p-10 text-lg leading-8 text-gray-700 space-y-8">

              <p>

                Nuestra misión es ofrecer soluciones integrales para la construcción, remodelación y mantenimiento de hogares, empresas e industrias mediante un amplio catálogo de herramientas, materiales y equipos de excelente calidad.

              </p>

              <p>

                Buscamos brindar una experiencia de compra moderna, rápida y segura, respaldada por un servicio personalizado que permita a nuestros clientes tomar decisiones informadas y desarrollar sus proyectos con total confianza.

              </p>

              <p>

                Nos comprometemos a mantener relaciones transparentes con proveedores, colaboradores y clientes, promoviendo la innovación, la responsabilidad social y la mejora continua como pilares fundamentales de nuestro crecimiento empresarial.

              </p>

            </div>

          </div>

          {/* Visión */}

          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">

            <div className="bg-orange-500 p-8">

              <h2 className="text-4xl font-bold text-white">

                Nuestra Visión

              </h2>

            </div>

            <div className="p-10 text-lg leading-8 text-gray-700 space-y-8">

              <p>

                Para el año 2032 aspiramos a consolidarnos como una de las empresas líderes en el sector ferretero y de materiales para la construcción, reconocida por su innovación tecnológica, excelencia en el servicio y compromiso con la calidad.

              </p>

              <p>

                Buscamos expandir nuestra presencia mediante plataformas digitales que faciliten el acceso a nuestros productos, fortaleciendo la confianza de nuestros clientes y ofreciendo soluciones eficientes para proyectos residenciales, comerciales e industriales.

              </p>

              <p>

                Nuestra visión está orientada a construir relaciones duraderas, impulsar el desarrollo sostenible del sector y convertirnos en un referente de responsabilidad, innovación y crecimiento para toda la comunidad.

              </p>

            </div>

          </div>

          {/* Contacto */}

          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">

            <div className="bg-gray-900 p-8">

              <h2 className="text-4xl font-bold text-orange-500">

                Información de Contacto

              </h2>

            </div>

            <div className="p-10">

              <div className="grid md:grid-cols-2 gap-10">

                <div className="space-y-5 text-lg text-gray-700">

                  <p>

                    📍 <strong>Dirección:</strong><br />

                    Avenida de la Construcción No. 125 - Pereira, Risaralda

                  </p>

                  <p>

                    📞 <strong>Teléfono:</strong><br />

                    (+57) 320 456 7890

                  </p>

                  <p>

                    📧 <strong>Correo:</strong><br />

                    contacto@martillosyclavos.com

                  </p>

                  <p>

                    🕒 <strong>Horario:</strong><br />

                    Lunes a Viernes: 7:00 AM - 6:00 PM

                    <br />

                    Sábados: 7:00 AM - 4:00 PM

                  </p>

                </div>

                <div className="bg-orange-50 rounded-xl p-8">

                  <h3 className="text-2xl font-bold text-orange-500 mb-4">

                    ¿Necesitas asesoría?

                  </h3>

                  <p className="text-gray-700 leading-8">

                    Nuestro equipo está preparado para ayudarte a seleccionar las herramientas y materiales ideales para cualquier proyecto de construcción, remodelación o mantenimiento. Ofrecemos atención personalizada tanto para clientes particulares como para empresas, garantizando calidad, respaldo y acompañamiento durante todo el proceso de compra.

                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>

    </>
  );
}

export default About;