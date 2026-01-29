export const validarUsuario = (username) =>{
    const regex = /^[a-zA-Z0-9_]{3,20}$/;
    return regex.test(username);
}

export const validarClave = (clave)=>{
    const regex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/
    return regex.test(clave);
}

export const validateNameProduct = (name) =>{
    const regex = /^[a-zA-Z0-9_ /\\-]{3,100}$/;
    return regex.test(name);
}

export const validateDescriptionProduct = (description) =>{
    const regex = /^[a-zA-Z0-9ñÑáéíóúÁÉÍÓÚüÜ\s.,!¡?¿%()"-]{0,500}$/;
    return regex.test(description);
}

export const validatePrice = (price) =>{
    const regex = /^\d+(\.\d{1,2})?$/;
    return regex.test(price);
}

export const validateStock = (stock) => {
    const regex = /^\d+$/;
    return regex.test(stock);
}