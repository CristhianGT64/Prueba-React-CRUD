import useListProductos from "../Hooks/useListProductos"

export default function ListProductos() {

    const data = useListProductos();


    const productos = [
        { id: 'PR-001', nombre: 'Producto A', categoria: 'General', estado: 'Activo' },
        { id: 'PR-002', nombre: 'Producto B', categoria: 'Inventario', estado: 'Pendiente' },
        { id: 'PR-003', nombre: 'Producto C', categoria: 'Servicios', estado: 'Activo' },
    ]

    console.log(data.data);

    return (
        <section className="rounded-3xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-200 px-6 py-5 sm:px-8">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-700">Listado</p>
                        <h2 className="mt-2 text-2xl font-semibold text-slate-900">Productos registrados</h2>
                    </div>
                    <div className="rounded-2xl bg-slate-100 px-4 py-3 text-sm text-slate-600">
                        Diseño de tabla con acciones disponibles
                    </div>
                </div>
            </div>

            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-slate-200">
                    <thead className="bg-slate-50">
                        <tr>
                            <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">ID</th>
                            <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Nombre</th>
                            <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Categoría</th>
                            <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Estado</th>
                            <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Acciones</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 bg-white">
                        {productos.map((producto) => (
                            <tr key={producto.id} className="transition hover:bg-slate-50">
                                <td className="px-6 py-4 text-sm font-medium text-slate-900">{producto.id}</td>
                                <td className="px-6 py-4 text-sm text-slate-700">{producto.nombre}</td>
                                <td className="px-6 py-4 text-sm text-slate-700">{producto.categoria}</td>
                                <td className="px-6 py-4">
                                    <span className="inline-flex rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                                        {producto.estado}
                                    </span>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex flex-wrap gap-2">
                                        <button
                                            type="button"
                                            className="rounded-full border border-cyan-200 bg-cyan-50 px-3 py-2 text-xs font-semibold text-cyan-800 transition hover:bg-cyan-100"
                                        >
                                            Ver
                                        </button>
                                        <button
                                            type="button"
                                            className="rounded-full border border-amber-200 bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-800 transition hover:bg-amber-100"
                                        >
                                            Editar
                                        </button>
                                        <button
                                            type="button"
                                            className="rounded-full border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700 transition hover:bg-rose-100"
                                        >
                                            Eliminar
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </section>
    )
}
