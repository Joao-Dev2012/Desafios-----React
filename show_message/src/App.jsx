
// valor de mostrar = False
// funcao que mostra mensagem na tela ao valor ficar True
// botao que muda o valor pra True
import { useState } from "react";

function App(){
  const [message,setMessage] = useState(false)
  return(
    <div>
      <h1>Message</h1>
      <button onClick={show}>ShowMassege</button>
      {message === true&& <h2>Congratulations!</h2>}
    </div>
  )
  function show(){
    setMessage(!message)
  }
}
export default App