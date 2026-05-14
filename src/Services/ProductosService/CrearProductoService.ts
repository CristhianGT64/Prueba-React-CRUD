import type { IFormProductoDTO } from "../../Interfaces/DTOS/Producto";
import settings from "../../lib/settings";


export const createProducto = async (producto : IFormProductoDTO) => {
    const response = await fetch(`${settings.url}/crear-producto`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(producto)
    });

    if (!response.ok) {
        throw new Error("No se pudo crear el producto");
    }

    const rawBody = await response.text();

    if (!rawBody) {
        return null;
    }

    return JSON.parse(rawBody);
}
