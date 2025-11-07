function ordenarNumeros() {
    let num1 = Number(prompt("Ingresa el primer número:"));
    let num2 = Number(prompt("Ingresa el segundo número:"));
    let num3 = Number(prompt("Ingresa el tercer número:"));

    
    if (isNaN(num1) || isNaN(num2) || isNaN(num3)) {
        console.log("Por favor ingresa solo números válidos.");
        document.getElementById("resultado").textContent = "Por favor ingresa solo números válidos.";
        return;
    }
    
    console.log(`Números ingresados: ${num1}, ${num2}, ${num3}`);
    if (num1 === num2 && num2 === num3) {
        console.log("Los tres números son iguales.");
        document.getElementById("resultado").textContent = "Los tres números son iguales.";
        return;
    }

    let numeros = [num1, num2, num3];

    let ascendente = [...numeros].sort((a, b) => a - b);
    let descendente = [...numeros].sort((a, b) => b - a);

    console.log("Orden ascendente (menor a mayor):", ascendente);
    console.log("Orden descendente (mayor a menor):", descendente);

    document.getElementById("resultado").innerHTML = `
        <p>Números Ingresados: ${numeros.join(", ")}</p>
        <p>Números de Menor a Mayor: ${ascendente.join(", ")}</p>
        <p>Números de Mayor a Menor: ${descendente.join(", ")}</p>
    `;
}