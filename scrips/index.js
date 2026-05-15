const buttonEscolha = document.querySelector(".button #button-escolha");
const buttonResultado = document.querySelector(".button #button-resultado");

const formulario = document.querySelector("form")

const switchNaoRepetir = document.querySelector("#switch-repetir")

const containerEscolha = document.querySelector("#section2-escolha");
const containerResultado = document.querySelector("#section2-resultado");
const inputNumeros = document.querySelector("#numeros")
const inputNumerosDe = document.querySelector("#de")
const inputNumerosA = document.querySelector("#a")

const resultados = document.querySelector("#resultados")

const informaResultado = document.querySelector("#header-sorteio")

buttonEscolha.addEventListener("click", (event) => {
  event.preventDefault()

  if(inputNumeros.value > 6) {
    alert("Limite de números sorteados é 6!")

    formulario.reset()

    return
  }

  const quantidadeLoops = Number(inputNumeros.value);
  const min = Number(inputNumerosDe.value);
  const max = Number(inputNumerosA.value);

  if (switchNaoRepetir.checked) {
    const totalOpcoes = (max - min) + 1
    if (quantidadeLoops > totalOpcoes) {
      alert(`Impossível realizar a operação, você pediu ${quantidadeLoops} números, mas no intervalo definido só existem ${totalOpcoes} números!`)
      formulario.reset()
      return
    }
  }

  
  containerEscolha.classList.add("hidden")
  containerResultado.classList.remove("hidden")

  resultados.innerHTML = ""

  
  let nums = []
  let numsSorteados = []
  let numSorteado
  if (switchNaoRepetir.checked) {
    const quantidadeLoops = Number(inputNumeros.value)
    for(let i = 1; i <= quantidadeLoops; i++) {
      const div = document.createElement("div")
      const p = document.createElement("p")


      numSorteado = sortearNumeros()

      if (!numsSorteados.includes(numSorteado)) {
        numsSorteados.push(numSorteado)

        p.textContent = numSorteado
        
        div.append(p)

        nums.push(div)

      } else {
        i--
      }
    }
  } else {
    const quantidadeLoops = Number(inputNumeros.value)
    for(let i = 1; i <= quantidadeLoops; i++) {
      const div = document.createElement("div")
      const p = document.createElement("p")


      numSorteado = sortearNumeros()

      p.textContent = numSorteado
      
      div.append(p)

      nums.push(div)
    }
  }
  
  const informaResult = document.querySelector("#header-sorteio p")
  const informaResultado = document.querySelector("#informa-resultado")


  informaResultado.textContent = ""

  for(let index = 0; index < quantidadeLoops; index++) {
    setTimeout(() => {

      informaResultado.textContent = index === 0 ? "1° resultado" : `${index + 1}° resultado`

      resultados.append(nums[index])
    }, index * 3000)
  }

  formulario.reset()
  
})


function sortearNumeros() {

  const min = Number(inputNumerosDe.value)
  const max = Number(inputNumerosA.value)

  let numSort = Math.floor(Math.random() * (max - min + 1)) + min

  return numSort
}

buttonResultado.addEventListener("click", (event) => {
  event.preventDefault()

  containerResultado.classList.add("hidden")
  containerEscolha.classList.remove("hidden")

})