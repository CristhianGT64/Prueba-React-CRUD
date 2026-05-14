import { useState, type FormEvent } from "react"
import useCrearProducto from "../Hooks/useCrearProducto"

interface CrearProductoProps {
  isOpen: boolean
  onClose: () => void
}

export default function CrearProducto({ isOpen, onClose }: CrearProductoProps){
    const [nombre, setNombre] = useState("")
    const [precio, setPrecio] = useState("")
    const [stock, setStock] = useState("")
    const { mutate, isPending, error, reset } = useCrearProducto()

    const limpiarFormulario = () => {
      setNombre("")
      setPrecio("")
      setStock("")
    }

    const cerrarModal = () => {
      if (isPending) return
      reset()
      limpiarFormulario()
      onClose()
    }

    const onSubmit = (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault()

      mutate(
        {
          Nombre: nombre.trim(),
          Precio: Number(precio),
          Stock: Number(stock),
        },
        {
          onSuccess: () => {
            limpiarFormulario()
            onClose()
          },
        }
      )
    }

    if (!isOpen) return null

    return (
        <>
          {/* Overlay */}
          <div 
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-40"
            onClick={cerrarModal}
          ></div>
          
          {/* Modal */}
          <div className="fixed inset-0 flex items-center justify-center z-50">
            <div 
              className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-md mx-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-[#0a4d76]">Crear Producto</h2>
                <button
                  onClick={cerrarModal}
                  className="text-gray-500 hover:text-gray-700 text-2xl leading-none"
                >
                  ×
                </button>
              </div>

              <form onSubmit={onSubmit}>
                <div className="mb-4">
                  <label className="mb-2 block text-xl font-semibold text-[#0a4d76]">
                    Nombre <span className="text-[#FF4B4B]">*</span>
                  </label>
                  <input
                    required
                    type="text"
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    className="h-14 w-full rounded-2xl border-2 border-[#9adce2] bg-white px-5 text-xl text-[#24364d] outline-none focus:border-[#0aa6a2]"
                    placeholder="Ej: Laptop Lenovo"
                  />
                  <span className="text-lg text-[#4661b0] font-semibold">
                    Ingrese el nombre del producto
                  </span>
                </div>

                <div className="flex gap-4 mb-6">
                  <div className="w-1/2">
                    <label className="mb-2 block text-xl font-semibold text-[#0a4d76]">
                      Precio <span className="text-[#FF4B4B]">*</span>
                    </label>
                    <input
                      required
                      min={0}
                      step="0.01"
                      type="number"
                      value={precio}
                      onChange={(e) => setPrecio(e.target.value)}
                      className="h-14 w-full rounded-2xl border-2 border-[#9adce2] bg-white px-5 text-xl text-[#24364d] outline-none focus:border-[#0aa6a2]"
                      placeholder="0.00"
                    />
                  </div>
                  <div className="w-1/2">
                    <label className="mb-2 block text-xl font-semibold text-[#0a4d76]">
                      Stock <span className="text-[#FF4B4B]">*</span>
                    </label>
                    <input
                      required
                      min={0}
                      type="number"
                      value={stock}
                      onChange={(e) => setStock(e.target.value)}
                      className="h-14 w-full rounded-2xl border-2 border-[#9adce2] bg-white px-5 text-xl text-[#24364d] outline-none focus:border-[#0aa6a2]"
                      placeholder="0"
                    />
                  </div>
                </div>

                {error ? (
                  <p className="mb-4 rounded-lg bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700">
                    {(error as Error).message}
                  </p>
                ) : null}

                <div className="flex gap-3 justify-end">
                  <button
                    type="button"
                    onClick={cerrarModal}
                    disabled={isPending}
                    className="px-6 py-2 border-2 border-[#0a4d76] text-[#0a4d76] rounded-lg font-semibold hover:bg-gray-100 transition"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    disabled={isPending}
                    className="px-6 py-2 bg-[#0a4d76] text-white rounded-lg font-semibold hover:bg-[#0aa6a2] transition disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {isPending ? "Creando..." : "Crear"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </>
    )
}