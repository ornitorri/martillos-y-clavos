import Navbar from "../components/Navbar";

function Vision() {

  return (

    <>
      <Navbar />

      <section className="bg-gray-100 min-h-screen py-20">

        <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">

          <div className="bg-orange-500 p-8">

            <h1 className="text-5xl font-bold text-white">

              Nuestra Visión

            </h1>

          </div>

          <div className="p-10 text-gray-700 text-lg leading-8 space-y-8">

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

      </section>

    </>

  );

}

export default Vision;
