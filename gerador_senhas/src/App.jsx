//criar o valor da senha atual
//comeca mostrando nada
//funcao de mostra senha
//butao que chama funcao de gerar senha

import { useState } from "react"
function App(){
  const [senha,setSenha] = useState("----")
  const [numero,setNumero] = useState(0)
    return(
    <div>
      <h1>Gerador de Senhas</h1>
      <p>Senha Atual: <br />
      {senha}
      </p>
      <p>Senhas Geradas: <br />
      {numero}
      </p>
      <button onClick={gerar} disabled={numero >=20}>Gerar Senha</button>
      <button onClick={reset} disabled={numero >=20}>Reset</button>
    </div>
  )
  function gerar(){
    if(numero === 20){
      alert("limite de senhas atingido")
      return
    }
    const novasenha = Math.floor(Math.random()* 9000 + 1000)
    setSenha(novasenha)
    setNumero(numero + 1)
    
  }
  function reset(){
    setSenha("----")
    setNumero(0)
  }



}
export default App
