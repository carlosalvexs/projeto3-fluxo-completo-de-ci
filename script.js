function pegarNumeros() {
  const numero1 = Number(document.getElementById('numero1').value)
  const numero2 = Number(document.getElementById('numero2').value)

  return { numero1, numero2 }
}

function mostrarResultado(valor) {
  document.getElementById('resultado').textContent = valor
}

function somar() {
  const { numero1, numero2 } = pegarNumeros()
  mostrarResultado(numero1 + numero2)
}

function subtrair() {
  const { numero1, numero2 } = pegarNumeros()
  mostrarResultado(numero1 - numero2)
}

function multiplicar() {
  const { numero1, numero2 } = pegarNumeros()
  mostrarResultado(numero1 * numero2)
}

function dividir() {
  const { numero1, numero2 } = pegarNumeros()

  if (numero2 === 0) {
    mostrarResultado('Erro: divisão por zero')
    return
  }

  mostrarResultado(numero1 / numero2)
}
function limpar() {
  document.getElementById('numero1').value = ''
  document.getElementById('numero2').value = ''
  mostrarResultado(0)
}