import { useQuery } from "@tanstack/react-query";
import { ListarProductos } from "../Services/ProductosService/ListarProductosService";

const useListProductos = () =>
    useQuery({
        queryKey: ['productos'],
        queryFn : () => ListarProductos(),
    })

export default useListProductos;