import type { ReactNode } from "react";
import Dialog from "@mui/material/Dialog";
import CircularProgress from "@mui/material/CircularProgress";
import styled from "styled-components";
import { useTema } from "../hooks/temaContext";
import assPadrao from "../assets/image/not_sing.png";
import assValidador from "../assets/image/validate_sing.png";
import logoPadrao from "../assets/image/icon.png";
import fotoPadrao from "../assets/image/img-bg.png";
import {
  useEditarVoucher,
  useVoucherExtraId,
  useVoucherFixoId,
} from "../hooks/useVouchers";
import { useSolicitanteLogado } from "../hooks/solicitanteLogado";

const FormatoMoeda = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

const JanelaVoucher = styled(Dialog)<{
  $fundo: string;
  $texto: string;
  $discreto: string;
  $destaque: string;
  $realce: string;
  $iconeTexto: string;
}>`
  & .MuiDialog-paper {
    --voucher-fundo: ${({ $fundo }) => $fundo};
    --voucher-discreto: ${({ $discreto }) => $discreto};
    --voucher-destaque: ${({ $destaque }) => $destaque};
    --voucher-realce: ${({ $realce }) => $realce};
    --voucher-realce-suave: ${({ $realce }) => $realce + "15"};
    --voucher-borda: ${({ $discreto }) => $discreto + "55"};
    --voucher-icone-texto: ${({ $iconeTexto }) => $iconeTexto};
    width: min(960px, calc(100% - 16px));
    max-height: calc(100% - 16px);
    margin: 8px;
    border-radius: 22px;
    background: var(--voucher-fundo);
    color: ${({ $texto }) => $texto};
    overflow: hidden;
    overflow-wrap: anywhere;
  }

  header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 8px;
    padding: 10px 16px;
    border-bottom: 1px solid var(--voucher-destaque);
  }

  header h2 {
    font-size: 18px;
  }

  .voucher-id {
    color: var(--voucher-destaque);
    font-weight: 700;
  }

  .voucher-close {
    flex: 0 0 44px;
    min-height: 44px;
    border: 0;
    border-radius: 12px;
    background: transparent;
    color: var(--voucher-destaque);
    cursor: pointer;
    font: 24px Icone;
  }

  .voucher-body {
    display: grid;
    min-height: 0;
    gap: 18px;
    padding: 16px;
    overflow-y: auto;
    overscroll-behavior: contain;
  }

  h3 {
    margin-bottom: 8px;
    font-size: 15px;
  }

  .voucher-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 190px), 1fr));
    gap: 10px 16px;
  }

  .voucher-field,
  .voucher-identity > div {
    min-width: 0;
  }

  .voucher-field dt {
    color: var(--voucher-discreto);
    font-size: 12px;
    line-height: 1.4;
  }

  .voucher-field dd {
    font-size: 14px;
    font-weight: 600;
    line-height: 1.45;
    white-space: pre-line;
  }

  .voucher-identity {
    display: flex;
    align-items: flex-start;
    gap: 10px;
  }

  .voucher-identity img {
    flex: 0 0 52px;
    width: 52px;
    height: 52px;
    border-radius: 10px;
    object-fit: cover;
  }

  .voucher-identity dl + dl {
    margin-top: 6px;
  }

  .voucher-wide {
    grid-column: 1 / -1;
  }

  .voucher-passenger-list {
    display: grid;
    gap: 8px;
    list-style: none;
  }

  .voucher-passenger,
  .voucher-signature,
  .voucher-validation {
    padding: 10px;
    border-radius: 12px;
  }

  .voucher-passenger .voucher-grid {
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 115px), 1fr));
  }

  .voucher-signature img {
    display: block;
    width: 100%;
    max-height: 160px;
    object-fit: contain;
    border-radius: 8px;
  }

  .voucher-submit {
    min-height: 44px;
    padding: 8px 16px;
    border: 0;
    border-radius: 12px;
    font-weight: 700;
    cursor: pointer;
  }


  .voucher-body > section:not(.voucher-signature) {
    min-width: 0;
    padding-top: 14px;
    border-top: 1px solid var(--voucher-borda);
  }

  .voucher-icon {
    display: inline-grid;
    place-items: center;
    width: 22px;
    height: 22px;
    margin-inline-end: 6px;
    border-radius: 6px;
    vertical-align: middle;
    background: var(--voucher-realce-suave);
    color: var(--voucher-destaque);
    font: bold 16px Icone;
    white-space: nowrap;
  }

  h3 .voucher-icon,
  .voucher-field[data-destaque] .voucher-icon {
    background: var(--voucher-realce);
    color: var(--voucher-icone-texto);
  }

  .voucher-field[data-destaque] dd {
    color: var(--voucher-destaque);
  }

  .voucher-identity,
  .voucher-passenger,
  .voucher-signature,
  .voucher-validation {
    border: 1px solid var(--voucher-borda);
  }

  .voucher-identity {
    padding: 10px;
    border-radius: 12px;
    border-inline-start: 3px solid var(--voucher-realce);
  }

  .voucher-observation {
    padding: 8px 10px;
    border-inline-start: 2px solid var(--voucher-realce);
    border-radius: 8px;
    background: var(--voucher-realce-suave);
  }

  .voucher-validation {
    border-inline-start: 3px solid var(--voucher-realce);
  }


  .voucher-submit:disabled {
    cursor: default;
  }
`;

function Icone({ nome }: { nome: string }) {
  return <span className="voucher-icon" aria-hidden="true">{nome}</span>;
}

function Campo({
  titulo,
  children,
  inteiro = false,
  icone,
  destaque = false,
  observacao = false,
}: {
  titulo: string;
  children: ReactNode;
  inteiro?: boolean;
  icone?: string;
  destaque?: boolean;
  observacao?: boolean;
}) {
  return (
    <dl
      className={["voucher-field", inteiro && "voucher-wide", observacao && "voucher-observation"].filter(Boolean).join(" ")}
      data-destaque={destaque ? "" : undefined}
    >
      <dt>{icone && <Icone nome={icone} />}{titulo}</dt>
      <dd>{children ?? "—"}</dd>
    </dl>
  );
}

function endereco(...partes: (string | number | null | undefined)[]) {
  return partes.filter(parte => parte != null && parte !== "").join(" · ") || "—";
}

function ModalPreviewVoucherMobile({
  visivel,
  setVisivel,
  v,
}: {
  visivel: boolean;
  setVisivel: any;
  v: any;
}) {
  const Cor = useTema().Cor;

  const {
    voucherExtraId,
    loading: loadingExtra,
    refetch: atualizarExtra,
  } = useVoucherExtraId(v?.natureza === "Extra" ? v?.id : null);

  const validador = useSolicitanteLogado();

  const {
    voucherFixoId,
    loading: loadingFixo,
    refetch: atualizarFixo,
  } = useVoucherFixoId(
    v?.natureza === "Fixo" || v?.natureza === "Turno" ? v?.id : null,
  );

  const voucher = v?.natureza === "Extra" ? voucherExtraId : voucherFixoId;
  const loading = loadingExtra || loadingFixo;

  const { editar, loading: atualizandoVoucher, error } = useEditarVoucher();

  const validarVoucherFunc = async () => {
    if (!v?.id || validador == null) {
      console.error("Voucher ou solicitante logado não identificado.");
      return;
    }

    try {
      await editar({
        id: String(v.id),
        status: "Concluido",
        dataHoraValidacao: new Date().toISOString(),
        validacaoCliente: true,
        validadorId: String(validador.id),
      });
    } catch (erro) {
      console.error("Erro ao validar voucher:", error);
      return;
    }

    // Atualiza somente a consulta correspondente ao voucher.
    try {
      if (v.natureza === "Extra") {
        await atualizarExtra();
      } else {
        await atualizarFixo();
      }
    } catch (erro) {
      console.error(
        "Voucher salvo, mas não foi possível atualizar o preview:",
        erro,
      );
    }
  };

  if (!visivel) return null;

  const natureza = voucher?.natureza ?? v?.natureza;
  const temaNatureza =
    natureza === "Fixo"
      ? { fundo: Cor.fixo, texto: Cor.textoFixo, icone: "history", textoIcone: "#121212" }
      : natureza === "Turno"
        ? { fundo: Cor.turno, texto: Cor.textoTurno, icone: "cycle", textoIcone: "#FFFFFF" }
        : { fundo: Cor.extra, texto: Cor.textoExtra, icone: "car_tag", textoIcone: "#121212" };

  return (
    <JanelaVoucher
      open={visivel}
      onClose={() => setVisivel(false)}
      aria-labelledby="voucher-titulo"
      maxWidth={false}
      $fundo={Cor.base}
      $texto={Cor.texto1}
      $discreto={Cor.texto2}
      $destaque={temaNatureza.texto}
      $realce={temaNatureza.fundo}
      $iconeTexto={temaNatureza.textoIcone}
    >
      <header>
        <div>
          <h2 id="voucher-titulo">Detalhes do voucher</h2>
          <p className="voucher-id">ID: {voucher?.id ?? v?.id ?? "—"}</p>
        </div>
        <button
          className="voucher-close"
          type="button"
          aria-label="Fechar detalhes do voucher"
          onClick={() => setVisivel(false)}
        >
          close
        </button>
      </header>

      <div className="voucher-body">
        {loading ? (
          <CircularProgress aria-label="Carregando voucher" sx={{ color: Cor.primaria }} />
        ) : !voucher ? (
          <p role="alert">Erro ao carregar detalhes do voucher.</p>
        ) : (
          <>
            <div className="voucher-grid">
              <div className="voucher-identity">
                <img src={voucher.empresaCliente?.fotoLogoCliente || logoPadrao} alt="" />
                <div>
                  <Campo titulo="Cliente">{voucher.empresaCliente?.rSocial}</Campo>
                  <Campo titulo="Unidade">
                    {endereco(voucher.unidadeCliente?.nome, voucher.unidadeCliente?.endRua,
                      voucher.unidadeCliente?.endNumero, voucher.unidadeCliente?.endBairro)}
                  </Campo>
                </div>
              </div>
              <div className="voucher-identity">
                <img src={voucher.motorista?.fotoMotorista || fotoPadrao} alt="" />
                <div>
                  <Campo titulo="Motorista">{voucher.motorista?.nome}</Campo>
                  <Campo titulo="Veículo">
                    {endereco(voucher.carro?.marca, voucher.carro?.modelo, voucher.carro?.cor,
                      voucher.carro?.placa && `Placa: ${voucher.carro.placa}`)}
                  </Campo>
                </div>
              </div>
            </div>

            <section aria-labelledby="voucher-viagem">
              <h3 id="voucher-viagem"><Icone nome="directions_car" />Viagem</h3>
              <div className="voucher-grid">
                <Campo titulo="Natureza" icone={temaNatureza.icone} destaque>{voucher.natureza}</Campo>
                <Campo titulo="Tipo" icone="login" destaque>{voucher.tipoCorrida}</Campo>
                <Campo titulo="Origem" icone="map">{voucher.origem}</Campo>
                <Campo titulo="Destino" icone="distance">{voucher.destino}</Campo>
                <Campo titulo="Programação" icone="schedule" destaque>
                  {voucher.dataHoraProgramado && new Date(voucher.dataHoraProgramado).toLocaleString("pt-BR", {
                    timeZone: "UTC", weekday: "short",
                    hour: "2-digit", minute: "2-digit", day: "2-digit",
                    month: "2-digit", year: "2-digit",
                  })}
                </Campo>
                {voucher.dataHoraConclusao && (
                  <Campo titulo="Assinado em" icone="draw">
                    {new Date(voucher.dataHoraConclusao).toLocaleString("pt-BR", {
                      hour: "2-digit", minute: "2-digit", day: "2-digit",
                      month: "2-digit", year: "2-digit",
                    })}
                  </Campo>
                )}
                {voucher.natureza === "Extra" ? (
                  <Campo titulo="Solicitante" icone="person" destaque>{voucher.solicitante?.nome}</Campo>
                ) : (
                  <Campo titulo="Código do roteiro" icone="route" destaque>
                    {voucher.natureza === "Fixo"
                      ? voucher.modeloFixo?.nomeModelo
                      : voucher.modeloTurno?.nomeModelo}
                  </Campo>
                )}
              </div>
            </section>

            <section aria-labelledby="voucher-observacoes">
              <h3 id="voucher-observacoes"><Icone nome="notes" />Observações</h3>
              <div className="voucher-grid">
                <Campo titulo="Operador" icone="support_agent" observacao>{voucher.observacao || "Nenhuma observação registrada."}</Campo>
                <Campo titulo="Motorista" icone="directions_car" observacao>{voucher.observacaoMotorista || "Nenhuma observação registrada."}</Campo>
              </div>
            </section>

            <section aria-labelledby="voucher-passageiros">
              <h3 id="voucher-passageiros"><Icone nome="group" />Passageiros</h3>
              {voucher.passageiros?.length ? (
                <ul className="voucher-passenger-list">
                  {voucher.passageiros.map((registro: any, index: number) => {
                    const passageiro = registro.passageiroId;
                    return (
                      <li
                        key={index}
                        className="voucher-passenger"
                        style={{ background: registro.statusPresenca === "Ausente" ? Cor.atencao + "50" : Cor.base2 }}
                      >
                        <div className="voucher-grid">
                          <Campo titulo="Nome">{passageiro?.nome}</Campo>
                          <Campo titulo="Telefone">{passageiro?.telefone}</Campo>
                          <Campo titulo="Horário">{passageiro?.horarioEmbarque}</Campo>
                          <Campo titulo="Endereço" inteiro>
                            {endereco(passageiro?.endRua, passageiro?.endNumero,
                              passageiro?.endBairro, passageiro?.endCidade)}
                          </Campo>
                          {registro.statusPresenca && (
                            <Campo titulo="Presença">{registro.statusPresenca}</Campo>
                          )}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <p>Nenhum passageiro registrado.</p>
              )}
            </section>

            <section className="voucher-signature" style={{ background: Cor.base2 }}>
              <h3><Icone nome="draw" />Assinatura</h3>
              <img
                src={voucher.assinatura || (voucher.validacaoCliente ? assValidador : assPadrao)}
                alt={voucher.assinatura ? "Assinatura registrada no voucher" : "Sem assinatura do passageiro"}
              />
            </section>

            <section aria-labelledby="voucher-cobranca">
              <h3 id="voucher-cobranca"><Icone nome="request_quote" />Cobrança</h3>
              <ResumoCobranca voucher={voucher} />
            </section>

            {(validador?.funcao === "Prin" || validador?.funcao === "Finc") && (
              <button
                className="voucher-submit"
                type="button"
                style={{
                  background: voucher.validacaoCliente ? Cor.base2 : Cor.secundaria,
                  color: voucher.validacaoCliente ? Cor.texto1 : Cor.base,
                }}
                onClick={validarVoucherFunc}
                disabled={atualizandoVoucher || voucher.validacaoCliente === true}
              >
                {atualizandoVoucher
                  ? "Validando voucher…"
                  : voucher.validacaoCliente ? "Voucher validado" : "Validar voucher"}
              </button>
            )}

            {voucher.validacaoCliente === true && (
              <p className="voucher-validation" style={{ background: Cor.base2 }}>
                <Icone nome="done_all" />Voucher validado
                {voucher.dataHoraValidacao && (
                  <> em <strong>{new Date(voucher.dataHoraValidacao).toLocaleString("pt-BR")}</strong></>
                )}
                {voucher.validador && <> por <strong>{voucher.validador.nome}</strong></>}
              </p>
            )}
          </>
        )}
      </div>
    </JanelaVoucher>
  );
}

function ResumoCobranca({ voucher }: { voucher: any }) {
  const viagem = Number(voucher.valorViagem ?? 0);
  const adicional = Number(voucher.valorDeslocamento ?? 0);
  const tempoParado = Number(voucher.qntTempoParado ?? 0);
  const horaParada = Number(voucher.valorHoraParada ?? 0) * tempoParado;
  return (
    <div className="voucher-grid">
      <Campo titulo="Valor da viagem" icone="request_quote" destaque>{FormatoMoeda.format(viagem)}</Campo>
      <Campo titulo="Adicional">{FormatoMoeda.format(adicional)}</Campo>
      <Campo titulo="Cobrança por hora parada">{FormatoMoeda.format(horaParada)}</Campo>
      <Campo titulo="Tempo parado" icone="timer">{tempoParado} h</Campo>
      <Campo titulo="Valor total" icone="payments" destaque>{FormatoMoeda.format(viagem + adicional + horaParada)}</Campo>
    </div>
  );
}

export default ModalPreviewVoucherMobile;
