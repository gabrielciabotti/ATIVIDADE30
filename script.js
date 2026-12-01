
const SomarValores = () => {
    const pnumero = document.getElementById('primeiro-numero-input').value;
    const snumero = document.getElementById('segundo-numero-input').value;

    const somaValores = Number(pnumero) + Number(snumero);

    console.log(`${somaValores}`);
}


const SubtrairValores = () => {
    const pnumero = document.getElementById('primeiro-numero-input').value;
    const snumero = document.getElementById('segundo-numero-input').value;

    const somaValores = Number(pnumero) - Number(snumero);

    console.log(`${somaValores}`);
}

const MultiplicarValores = () => {
    const pnumero = document.getElementById('primeiro-numero-input').value;
    const snumero = document.getElementById('segundo-numero-input').value;

    const somaValores = Number(pnumero) * Number(snumero);

    console.log(`${somaValores}`);
}

const DividirValores = () => {
    const pnumero = document.getElementById('primeiro-numero-input').value;
    const snumero = document.getElementById('segundo-numero-input').value;

    const somaValores = Number(pnumero) / Number(snumero);

    console.log(`${somaValores}`);
}

const RestoDaDivisao = () => {
    const pnumero = document.getElementById('primeiro-numero-input').value;
    const snumero = document.getElementById('segundo-numero-input').value;

    if (Number(snumero) === 0) {
        document.getElementById('resultado').innerText = 'Erro: não é possível dividir por 0!';
        console.log('NÃO é possível dividir um valor por 0');
    } else {
        const resto = Number(pnumero) % Number(snumero);
        document.getElementById('resultado').innerText = `Resultado: ${resto}`;
        console.log(resto);
    }
}