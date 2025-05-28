// start.js
const [,, method, endpoint, ...params] = process.argv;
const BASE_URL = 'https://fakestoreapi.com';

async function Fetchear(url, options = {}) { //FUNCION PARA MANEJAR LOS ERRORES CON FETCH
    try {
        const response = await fetch(url, options);
        const datos = await response.json();
        if (!response.ok) throw new Error(JSON.stringify(datos));
        return datos;
    } catch (error) {
        console.error('Error:', error.message);
    }
}

async function getProds(pathParts) { //OBTENER TODOS LOS PRODUCTOS O POR SU ID
    const [resource, id] = pathParts;
    const url = id
        ? `${BASE_URL}/${resource}/${id}` //POR ID
        : `${BASE_URL}/${resource}`; // TODOS
    const datos = await Fetchear(url);
    console.log('Resultado:', datos);
}

async function postProds(pathParts, [title, price, tipo]) { //POST DE PRODUCTOS
    const [resource] = pathParts;
    if (!title || !price || !tipo) {
    console.log('⚠️ Debes ingresar: <NOMBRE> <PRECIO> <CATEGORIA>');
    return;
}

const body = {
    title,
    price: parseFloat(price),
    tipo
};

const url = `${BASE_URL}/${resource}`;
const datos = await Fetchear(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
    });
    console.log('Producto creado:', datos);
}

async function deleteProds(pathParts) { //ELIMINAMOS PRODUCTO POR SU ID
    const [resource, id] = pathParts;
    if (!id) return console.log('⚠️ Debes especificar un ID para eliminar.');

    const url = `${BASE_URL}/${resource}/${id}`;
    const datos = await Fetchear(url, { method: 'DELETE' });
    console.log('🗑️ Producto eliminado:', datos);
}

async function main() {  
    if (!method || !endpoint) { //EN CASO DE QUE EL USUARIO INGRESE MAL EL METODO, LE DECIMOS COMO USARLO
        console.log('Uso:');
        console.log('GET products');
        console.log('GET products/5');
        console.log('POST products "Remera Negra" 250 "ropa"');
        console.log('DELETE products/7');
        return;
    }

    const pathParts = endpoint.split('/');

    switch (method.toUpperCase()) { //SWITCH PARA ELEGIR EL METODO INRGESADO Y LLAMAR A LA FUNCION CORRESPONDIENTE A CADA METODO
        case 'GET':
            await getProds(pathParts);
            break;
        case 'POST':
            await postProds(pathParts, params);
            break;
        case 'DELETE':
            await deleteProds(pathParts);
            break;
        default:
            console.log(`Método no soportado: ${method}`);
    }
}

main();