import Navbar from "../components/Navbar";

function Mission() {

  return (

    <>
      <Navbar />

      <section className="bg-gray-100 min-h-screen py-20">

        <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">

          <div className="bg-gray-900 p-8">

            <h1 className="text-5xl font-bold text-orange-500">

              Nuestra Misión

            </h1>

          </div>

          <div className="p-10 text-gray-700 text-lg leading-8 space-y-8">

            <p>

              Nuestra misión es ofrecer soluciones integrales para la construcción, remodelación y mantenimiento de hogares, empresas e industrias mediante un amplio catálogo de herramientas, materiales y equipos de excelente calidad.

            </p>

            <p>

              Buscamos brindar una experiencia de compra moderna, rápida y segura, respaldada por un servicio personalizado que permita a nuestros clientes tomar decisiones informadas y desarrollar sus proyectos con total confianza.

            </p>

            <p>

              Nos comprometemos a mantener relaciones transparentes con nuestros proveedores, colaboradores y clientes, promoviendo la innovación, la responsabilidad social y la mejora continua como pilares fundamentales de nuestro crecimiento empresarial.

            </p>

          </div>

        </div>

      </section>

    </>

  );

}

export default Mission;