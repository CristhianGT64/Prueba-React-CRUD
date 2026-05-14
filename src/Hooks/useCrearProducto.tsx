import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { IFormProductoDTO } from "../Interfaces/DTOS/Producto";
import { createProducto } from "../Services/ProductosService/CrearProductoService";

const useCrearProducto = () => {
	const queryClient = useQueryClient();

	return useMutation({
		mutationFn: (producto: IFormProductoDTO) => createProducto(producto),
		onSuccess: async () => {
			await queryClient.invalidateQueries({ queryKey: ["productos"] });
		},
	});
};

export default useCrearProducto;
