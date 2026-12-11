import { useNavigate } from "react-router-dom";
import Cabecalho from "../components/Cabecalho";
import Campo from "../components/Campo";
import RodapeTotal from "../components/RodapeTotal";
import { CONFIG } from "../dados/config";
import { useFormularioCliente } from "../hooks/useFormularioCliente";
import comum from "./Paginas.module.css";

// Só os bairros com taxa de entrega
const BAIRROS = Object.keys(CONFIG.taxasEntrega).sort((a, b) => a.localeCompare(b, "pt-BR"));

export default function Endereco() {
  const navegar = useNavigate();
  const { props, validar } = useFormularioCliente(["rua", "bairro", "numero"]);

  const avancar = () => validar() && navegar("/dados");

  return (
    <div className="conteiner">
      <Cabecalho titulo="Endereço" voltarPara="/carrinho" />
      <div className={comum.colunas}>
        <form
          className={`${comum.formulario} ${comum.comRodape}`}
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            avancar();
          }}
        >
          <Campo rotulo="Rua" placeholder="ex: Rua José da Silva" autoComplete="address-line1" {...props("rua")} />
          <div className={comum.duasColunas}>
            <Campo rotulo="Bairro" opcoes={BAIRROS} placeholderSelect="Selecione o bairro" {...props("bairro")} />
            <Campo rotulo="Número" placeholder="ex: 101" inputMode="numeric" {...props("numero")} />
          </div>
          <div className={comum.duasColunas}>
            <Campo rotulo="Ponto de referência" opcional placeholder="ex: ao lado da caixa d'água" {...props("referencia")} />
            <Campo rotulo="Complemento" opcional placeholder="ex: ap 102" {...props("complemento")} />
          </div>
        </form>
        <RodapeTotal comFrete textoBotao="Avançar" onAvancar={avancar} />
      </div>
    </div>
  );
}
