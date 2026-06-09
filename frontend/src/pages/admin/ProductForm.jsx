import { useState } from "react";

function ProductForm() {

    const [producto,setProducto]=useState({

        nombre:"",
        descripcion:"",
        marca:"",
        cantidad:"",
        precio:""

    })

    const handleChange=(e)=>{

        setProducto({

            ...producto,

            [e.target.name]:e.target.value

        })

    }

    const handleSubmit=(e)=>{

        e.preventDefault()

        console.log(producto)

        alert("Producto agregado correctamente")

    }

    return(

<div className="bg-white rounded-xl shadow-lg p-8">

<h2 className="text-3xl font-bold text-gray-800 mb-8">

Nuevo Producto

</h2>

<form onSubmit={handleSubmit} className="space-y-5">

<input

className="w-full border p-3 rounded-lg"

name="nombre"

placeholder="Nombre del producto"

onChange={handleChange}

/>

<textarea

className="w-full border p-3 rounded-lg"

rows="5"

name="descripcion"

placeholder="Descripción del producto"

onChange={handleChange}

/>

<input

className="w-full border p-3 rounded-lg"

name="marca"

placeholder="Marca"

onChange={handleChange}

/>

<input

className="w-full border p-3 rounded-lg"

name="cantidad"

type="number"

placeholder="Cantidad disponible"

onChange={handleChange}

/>

<input

className="w-full border p-3 rounded-lg"

name="precio"

type="number"

step="0.01"

placeholder="Precio"

onChange={handleChange}

/>

<button

className="bg-orange-500 text-white px-8 py-3 rounded-lg hover:bg-orange-600"

>

Guardar Producto

</button>

</form>

</div>

    )

}

export default ProductForm