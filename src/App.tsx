import { useState } from 'react'
import './App.css'
import CrearProducto from './Components/CrearProducto';
import ListProductos from './Components/ListProductos';
function App() {

  const [isCreate, setIsCreate] = useState<boolean>(false);

  const createProducto = () => {
    setIsCreate(true);
  }
  

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <header className="border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-5 px-4 py-5 sm:px-6 lg:px-8">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.28em] text-cyan-700">Mantenimiento</p>
            <h1 className="mt-2 text-3xl font-semibold text-slate-900">Panel de productos</h1>
            <p className="mt-2 max-w-3xl text-sm text-slate-500">
              Interfaz principal con accesos rápidos arriba y una vista tabular preparada para acciones.
            </p>
          </div>

          <nav className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => createProducto()}
              className="inline-flex items-center rounded-full bg-cyan-700 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-cyan-800"
            >
              Crear Producto
            </button>
            <button
              type="button"
              disabled
              className="inline-flex items-center rounded-full border border-dashed border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-400"
            >
              Editar Producto
            </button>
            <button
              type="button"
              disabled
              className="inline-flex items-center rounded-full border border-dashed border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-400"
            >
              Eliminar Producto
            </button>
            <button
              type="button"
              disabled
              className="inline-flex items-center rounded-full border border-dashed border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-400"
            >
              Reportes
            </button>
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <ListProductos />
      </main>

      <CrearProducto
        isOpen={isCreate}
        onClose={() => setIsCreate(false)}
      />
    </div>
    
  )
}

export default App
