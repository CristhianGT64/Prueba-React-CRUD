import settings from "../../lib/settings";

export const ListarProductos = async () => {
  const response = await fetch(`${settings.url}/traer-productos`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    throw new Error("No se encontraron los productos");
  }

  const payload = await response.json();

  return payload;
};
