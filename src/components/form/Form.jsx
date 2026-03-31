import React, { useState } from "react";
import styles from "./Form.module.css";

function Form() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  const [touched, setTouched] = useState({
    nome: false,
    email: false,
    senha: false,
  });

  const erros = {
    nome: nome.trim() === "",
    email: !email.includes("@"),
    senha: senha.length < 6,
  };

  const formularioValido = !erros.nome && !erros.email && !erros.senha;

  function handleBlur(campo) {
    setTouched((prev) => ({ ...prev, [campo]: true }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!formularioValido) {
      setTouched({ nome: true, email: true, senha: true });
      return;
    }
    console.log("Dados validados ✅");
    alert(
      `✅ Cadastro realizado com sucesso Nome:\n${nome}, Email:\n${email}`,
    );

    setNome("");
    setEmail("");
    setSenha("");
    setTouched({ nome: false, email: false, senha: false });
  }

  function classeInput(campo) {
    return touched[campo] && erros[campo]
      ? styles.inputErro
      : styles.inputPadrao;
  }

  return (
    <div className={styles.container}>
      <h1 className={styles.titulo}>
        Formulário em <span className={styles.tituloSpan}>React</span>
      </h1>
      <p className={styles.descricao}>
        Validação em tempo real usando useState
      </p>

      <form className={styles.form} onSubmit={handleSubmit}>
        <label className={styles.label}>
          Nome
          <input
            type="text"
            placeholder="Digite o seu nome"
            className={classeInput("nome")}
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            onBlur={() => handleBlur("nome")}
          />
          {touched.nome && erros.nome && (
            <span className={styles.msgErro}>
              ⚠️ O campo nome deve ser preenchido
            </span>
          )}
        </label>

        <label className={styles.label}>
          Email
          <input
            type="email"
            placeholder="Digite o seu email"
            value={email}
            className={classeInput("email")}
            onChange={(e) => setEmail(e.target.value)}
            onBlur={() => handleBlur("email")}
          />
          {touched.email && erros.email && (
            <span className={styles.msgErro}>
              ⚠️ O campo de email deve conter @
            </span>
          )}
        </label>

        <label className={styles.label}>
          Senha
          <input
            type="password"
            placeholder="Digite a sua senha"
            value={senha}
            className={classeInput("senha")}
            onChange={(e) => setSenha(e.target.value)}
            onBlur={() => handleBlur("senha")}
          />
          {touched.senha && erros.senha && (
            <span className={styles.msgErro}>
              ⚠️ O campo senha deve conter mais de 6 digitos{" "}
            </span>
          )}
        </label>

        <input
          type="submit"
          placeholder="Cadastrar"
          className={styles.btn}
          disabled={!formularioValido}
        />
      </form>
    </div>
  );
}

export default Form;
