
import "./Login.css"

export function Login(){
  return(
   <>
    <form action="http://localhost:8000/api/Acess.php" method="POST">

    <input type="text" name="Usuario" placeholder="Digite seu usuário" required />
    <input type="password" name="password" placeholder="Digite sua senha" required />

    <button type="submit">Entrar</button>
    <a href="/Cadastro" className="btn-cadastro">
    Criar conta
     </a>
</form>
</>
)
}
