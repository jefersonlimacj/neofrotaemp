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
  $painel: string;
  $primaria: string;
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

  .voucher-validation {
    border-inline-start: 3px solid var(--voucher-realce);
  }


  .voucher-submit:disabled {
    cursor: default;
  }

  & .MuiDialog-paper {
    --voucher-painel: ${({ $painel }) => $painel};
    --voucher-primaria: ${({ $primaria }) => $primaria};
    width: min(570px, calc(100% - 16px));
    max-height: min(calc(100% - 16px), calc(100dvh - 16px));
  }
  header { position: relative; margin-inline: 10px; padding: 13px 0 3px; border-bottom: 2px solid var(--voucher-primaria); gap: 6px; }
  header::before { content: ""; position: absolute; top: 4px; left: 50%; width: 40px; height: 3px; border-radius: 5px; background: var(--voucher-discreto); transform: translateX(-50%); }
  header > div { flex: 1; min-width: 0; }
  header h2 { font-size: 17px; }
  header p { font-size: 10px; }
  .voucher-id { font-size: 13px; }
  .voucher-close { color: var(--voucher-primaria); min-height: 40px; flex-basis: 36px; }
  .voucher-body { display: flex; flex-direction: column; gap: 6px; padding: 8px 10px 10px; }
  .voucher-body > :not(.voucher-passengers) { flex-shrink: 0; }
  .voucher-body > section:not(.voucher-signature) { padding-top: 0; border-top: 0; }
  .voucher-grid { gap: 6px; grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .voucher-field dt { font-size: 10px; line-height: 1.15; }
  .voucher-field dd { font-size: 12px; line-height: 1.18; }
  .voucher-icon { width: 19px; height: 19px; font-size: 14px; margin-inline-end: 3px; }
  .voucher-identities { padding: 2px 0 7px; border-bottom: 1px solid var(--voucher-borda); }
  .voucher-identity { border: 0; border-radius: 0; gap: 4px; padding: 0; align-items: center; min-width: 0; }
  .voucher-identity img { flex: 0 0 clamp(24px, 8vw, 48px); width: clamp(24px, 8vw, 48px); height: auto; aspect-ratio: 1; }
  .voucher-identities > :last-child, .voucher-strip > * + *, .voucher-passenger-line > :nth-child(2) { border-inline-start: 1px solid var(--voucher-borda); padding-inline-start: 6px; }
  .voucher-detail-strips { display: grid; gap: 6px; }
  .voucher-detail-strips > section { display: grid; }
  .voucher-trip { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.18fr); gap: 6px; }
  .voucher-strip, .voucher-passengers, .voucher-signature {
    background: var(--voucher-painel);
    border: 1px solid var(--voucher-borda);
    border-radius: 12px;
  }
  .voucher-strip { min-height: 42px; padding: 4px 6px; align-items: center; }
  .voucher-route {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto auto auto minmax(0, 1fr);
    align-items: center;
    gap: 2px;
  }
  .voucher-route .voucher-field { min-width: 0; }
  .voucher-route .voucher-icon {
    width: 15px;
    height: 17px;
    margin: 0;
    background: var(--voucher-realce);
    color: var(--voucher-icone-texto);
    font-size: 12px;
  }
  .voucher-cross { color: var(--voucher-destaque); font: 13px/1 Icone; }
  .voucher-signed { text-align: center; font-size: 11px; line-height: 1.25; }
  .voucher-signed time { color: var(--voucher-destaque); font-weight: 700; }
  .voucher-three { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  summary { list-style: none; cursor: pointer; }
  summary::-webkit-details-marker { display: none; }
  .voucher-chevron { color: var(--voucher-destaque); font: 16px Icone; white-space: nowrap; }
  details[open] > summary .voucher-chevron { transform: rotate(90deg); }
  .voucher-body > .voucher-passengers { display: flex; flex-direction: column; flex: 0 1 clamp(120px, 29dvh, 235px); min-height: 67px; padding: 4px 6px; border-top: 1px solid var(--voucher-borda); }
  .voucher-passengers h3 { margin-bottom: 2px; font-size: 13px; color: var(--voucher-destaque); }
  .voucher-passenger-list { display: block; min-height: 0; overflow: auto; overscroll-behavior: contain; }
  .voucher-passenger { padding: 0; border: 0; border-top: 1px solid var(--voucher-borda); border-radius: 0; }
  .voucher-passenger-line { display: grid; grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr) auto; gap: 4px; align-items: center; padding: 3px 4px; }
  .voucher-passenger-line small, .voucher-passenger-line strong { display: block; }
  .voucher-passenger-line small { color: var(--voucher-discreto); font-size: 10px; }
  .voucher-passenger-line strong { font-size: 12px; }
  .voucher-passenger-extra { display: grid; gap: 4px; padding: 3px 4px 6px; }
  .voucher-totals { align-items: center; grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr); }
  .voucher-totals .voucher-grid dd { color: var(--voucher-destaque); font-size: clamp(13px, 4vw, 22px); }
  .voucher-signature { padding: 4px 6px; }
  .voucher-signature h3 { font-weight: normal; font-size: 10px; margin-bottom: 2px; }
  .voucher-signature img { height: clamp(27px, 5.5dvh, 52px); }
  .voucher-submit { min-height: 34px; padding-block: 4px; }
  .voucher-validation { padding: 5px 7px; font-size: 11px; }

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
}: {
  titulo: string;
  children: ReactNode;
  inteiro?: boolean;
  icone?: string;
  destaque?: boolean;
}) {
  return (
    <dl
      className={["voucher-field", inteiro && "voucher-wide"].filter(Boolean).join(" ")}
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
      $painel={Cor.base2}
      $primaria={Cor.primaria}
    >
      <header>
        <div>
          <h2 id="voucher-titulo">Detalhes</h2>
          <p>Mais informações sobre o voucher consultado</p>
        </div>
        <p className="voucher-id">ID: {voucher?.id ?? v?.id ?? "—"}</p>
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
            <div className="voucher-grid voucher-identities">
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

            <div className="voucher-detail-strips">
              <section className="voucher-trip voucher-strip" aria-label="Detalhes da viagem">
                <div className="voucher-grid">
                  <Campo titulo="Natureza" icone={temaNatureza.icone} destaque>{voucher.natureza}</Campo>
                  <Campo titulo="Tipo" icone="login" destaque>{voucher.tipoCorrida}</Campo>
                </div>
                <div className="voucher-route">
                  <Campo titulo="Origem" destaque>{voucher.origem}</Campo>
                  <Icone nome="map" />
                  <span className="voucher-cross" aria-hidden="true">close</span>
                  <Icone nome="distance" />
                  <Campo titulo="Destino" destaque>{voucher.destino}</Campo>
                </div>
              </section>

              <section aria-label="Programação e roteiro">
                <div className="voucher-grid voucher-strip">
                  <Campo titulo="Data/Hora" icone="calendar_today" destaque>
                    {voucher.dataHoraProgramado && new Date(voucher.dataHoraProgramado).toLocaleString("pt-BR", {
                      timeZone: "UTC", weekday: "short",
                      hour: "2-digit", minute: "2-digit", day: "2-digit",
                      month: "2-digit", year: "2-digit",
                    })}
                  </Campo>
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

              <ResumoCobranca voucher={voucher} />
            </div>

            {voucher.dataHoraConclusao && (
              <p className="voucher-signed">
                Voucher assinado em:{" "}
                <time dateTime={voucher.dataHoraConclusao}>
                  {new Date(voucher.dataHoraConclusao).toLocaleString("pt-BR", {
                    day: "2-digit",
                    month: "2-digit",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </time>
              </p>
            )}

            <section className="voucher-passengers" aria-labelledby="voucher-passageiros">
              <h3 id="voucher-passageiros"><Icone nome="group" />Passageiros ({voucher.passageiros?.length ?? 0})</h3>
              {voucher.passageiros?.length ? (
                <ul className="voucher-passenger-list" tabIndex={0} aria-labelledby="voucher-passageiros">
                  {voucher.passageiros.map((registro: any, index: number) => {
                    const passageiro = registro.passageiroId;
                    return (
                      <li
                        key={index}
                        className="voucher-passenger"
                        style={{ background: registro.statusPresenca === "Ausente" ? Cor.atencao + "50" : Cor.base2 }}
                      >
                        <details>
                          <summary className="voucher-passenger-line">
                            <span><small>Nome</small><strong>{passageiro?.nome || "—"}</strong></span>
                            <span><small>Telefone</small><strong>{passageiro?.telefone || "—"}</strong></span>
                            <span className="voucher-chevron" aria-hidden="true">chevron_right</span>
                          </summary>
                          <div className="voucher-passenger-extra">
                          <Campo titulo="Horário">{passageiro?.horarioEmbarque}</Campo>
                          <Campo titulo="Endereço" inteiro>
                            {endereco(passageiro?.endRua, passageiro?.endNumero,
                              passageiro?.endBairro, passageiro?.endCidade)}
                          </Campo>
                          {registro.statusPresenca && (
                            <Campo titulo="Presença">{registro.statusPresenca}</Campo>
                          )}
                          </div>
                        </details>
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <p>Nenhum passageiro registrado.</p>
              )}
            </section>

            <section className="voucher-grid voucher-totals" aria-label="Totais e assinatura">
              <ResumoCobranca voucher={voucher} totais />
              <div className="voucher-signature">
              <h3>Assinatura</h3>
              <img
                src={voucher.assinatura || (voucher.validacaoCliente ? assValidador : assPadrao)}
                alt={voucher.assinatura ? "Assinatura registrada no voucher" :
                  voucher.validacaoCliente ? "Validado pelo solicitante" : "Sem assinatura do passageiro"}
              />
              </div>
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

function ResumoCobranca({ voucher, totais = false }: { voucher: any; totais?: boolean }) {
  const viagem = Number(voucher.valorViagem ?? 0);
  const adicional = Number(voucher.valorDeslocamento ?? 0);
  const tempoParado = Number(voucher.qntTempoParado ?? 0);
  const horaParada = Number(voucher.valorHoraParada ?? 0) * tempoParado;
  if (totais) {
    return (
      <div className="voucher-grid">
        <Campo titulo="Valor total" destaque>{FormatoMoeda.format(viagem + adicional + horaParada)}</Campo>
        <Campo titulo="Tempo parado" destaque>{tempoParado} h</Campo>
      </div>
    );
  }

  return (
    <div className="voucher-grid voucher-strip voucher-three" aria-label="Cobrança">
      <Campo titulo="Valor cobrança" icone="request_quote" destaque>{FormatoMoeda.format(viagem)}</Campo>
      <Campo titulo="Adicional" destaque>{FormatoMoeda.format(adicional)}</Campo>
      <Campo titulo="Hora parada" destaque>{FormatoMoeda.format(horaParada)}</Campo>
    </div>
  );
}

export default ModalPreviewVoucherMobile;
