const display = document.querySelector(".display")
const botoes = document.querySelectorAll(".botao")

let valorAnterior = null
let valorAtual = ""
let operador = null
let novoNumero = false

display.addEventListener("keydown", (e) => {
    const permitido = "0123456789+-*/.%"

    if (
        !permitido.includes(e.key) &&
        e.key !== "Backspace" &&
        e.key !== "Enter"
    ) {
        e.preventDefault()
    }

    if (e.key === "Enter") {
        calcular()
    }

    if (e.key === "Backspace") {
        apagar()
    }
})

botoes.forEach(btn => {
    btn.addEventListener("click", () => {
        const valor = btn.innerText

        if (display.value === "Erro") limpar()

        if (!isNaN(valor) || valor === ".") {
            digitarNumero(valor)
        }

        else if (["+", "-", "×", "÷"].includes(valor)) {
            definirOperador(valor)
        }

        else if (valor === "%") {
            calcularPorcentagem()
        }

        else if (valor === "=") {
            calcular()
        }

        else if (valor === "AC") {
            limpar()
        }

        else if (valor === "⌫") {
            apagar()
        }
    })
})


function digitarNumero(num) {
    if (novoNumero) {
        valorAtual = ""
        display.value = ""
        novoNumero = false
    }

    if (num === "." && valorAtual.includes(".")) {
        return
    }

    valorAtual += num
    display.value += num
}

function definirOperador(op) {
    if (valorAtual === "") return

    if (operador !== null) {
        calcular()
        operador = op
        display.value = valorAtual + " " + op
        novoNumero = true
        return
    }

    valorAnterior = Number(valorAtual)
    operador = op
    novoNumero = true

    display.value = valorAnterior + " " + op
}

function calcularPorcentagem() {
    if (valorAtual === "") return

    const atual = Number(valorAtual)
    let resultado

    if (valorAnterior !== null && operador !== null) {
        resultado = (valorAnterior * atual) / 100
    } else {
        resultado = atual / 100
    }

    valorAtual = resultado.toString()
    display.value = resultado
    novoNumero = true
}

function calcular() {
    if (operador === null || valorAtual === "") return

    const atual = Number(valorAtual)
    let resultado

    switch (operador) {
        case "+":
            resultado = valorAnterior + atual
            break
        case "-":
            resultado = valorAnterior - atual
            break
        case "×":
            resultado = valorAnterior * atual
            break
        case "÷":
            if (atual === 0) {
                display.value = "Erro"
                limpar()
                return
            }
            resultado = valorAnterior / atual
            break
    }

    display.value = resultado
    valorAtual = resultado.toString()
    limparEstado()
}

function apagar() {
    if (display.value === "") return

    valorAtual = valorAtual.slice(0, -1)
    display.value = display.value.slice(0, -1)
}

function limpar() {
    display.value = ""
    valorAtual = ""
    limparEstado()
}

function limparEstado() {
    operador = null
    valorAnterior = null
    novoNumero = true
}
