import { useState, useEffect, useRef } from "react";

// ═══════════════════════════════════════════════════════════
// CONFIGURAÇÕES — edite apenas este bloco
// ═══════════════════════════════════════════════════════════
const SHEET_URL   = "https://script.google.com/macros/s/AKfycbxo0JaLKlY_tWq3Al15zCY34_sgU7D-Wh0E-t7Kv_0HJZSw7Yxvj1cgz4pxivM-1_cIrg/exec";
const PLAYLIST_URL = "https://open.spotify.com/playlist/37i9dQZF1E8LvfT2ycegqg?si=0983b4486fd44c05";
// ═══════════════════════════════════════════════════════════

const STEPS = [
  {n:1,label:"Boas-vindas"},{n:2,label:"O Livro"},
  {n:3,label:"A História"},{n:4,label:"Histórico de Lançamentos"},
  {n:5,label:"Estratégia"},{n:6,label:"As Leitoras"},
  {n:7,label:"Materiais"},{n:8,label:"Resumo Final"},
];

const TROPES = [
  "Enemies to Lovers","Forced Proximity","Second Chance","Forbidden Love",
  "Slow Burn","Grumpy x Sunshine","Age Gap","Brother's Best Friend",
  "Fake Dating","Arranged Marriage","He Falls First","Dark Romance",
  "Found Family","Revenge","Secret Identity","Love Triangle",
];

const DRIVE_ITEMS = [
  "Capa do livro (alta resolução)",
  "Arquivos PNG para redes sociais",
  "Arquivo de quotes (se houver)",
  "Vídeos e banners criados",
];

const VALIDATION = [
  {key:"authorName",label:"Nome da autora",step:2,stepName:"O Livro"},
  {key:"bookTitle",label:"Título do livro",step:2,stepName:"O Livro"},
  {key:"category",label:"Categoria",step:2,stepName:"O Livro"},
  {key:"hasSinopse",label:"Confirmação de sinopse",step:2,stepName:"O Livro"},
  {key:"storyDesc",label:"Descrição da história",step:2,stepName:"O Livro"},
  {key:"protagonists",label:"Protagonistas",step:3,stepName:"A História"},
  {key:"conflict",label:"Conflito principal",step:3,stepName:"A História"},
  {key:"keyScene",label:"Cena representativa",step:3,stepName:"A História"},
  {key:"quotes",label:"Quotes",step:3,stepName:"A História"},
  {key:"emphasis",label:"Ênfase na divulgação",step:3,stepName:"A História"},
  {key:"triggers",label:"Lista de gatilhos",step:3,stepName:"A História"},
  {key:"metaAds",label:"Meta Ads anterior",step:4,stepName:"Histórico"},
  {key:"hasPublicity",label:"Publicidade paga",step:4,stepName:"Histórico"},
  {key:"influencers",label:"Influencers",step:4,stepName:"Histórico"},
  {key:"influencerVideo",label:"Vídeo de influencer",step:4,stepName:"Histórico"},
  {key:"bestLaunch",label:"Melhor lançamento",step:4,stepName:"Histórico"},
  {key:"objective",label:"Objetivo",step:5,stepName:"Estratégia"},
  {key:"goals",label:"Metas",step:5,stepName:"Estratégia"},
  {key:"launchDate",label:"Data de lançamento",step:5,stepName:"Estratégia"},
  {key:"budget",label:"Investimento",step:5,stepName:"Estratégia"},
  {key:"loveBook",label:"Quem vai amar",step:6,stepName:"As Leitoras"},
  {key:"feelDuring",label:"Sensação durante",step:6,stepName:"As Leitoras"},
  {key:"feelAfter",label:"Sensação ao terminar",step:6,stepName:"As Leitoras"},
  {key:"driveLink",label:"Link do Drive",step:7,stepName:"Materiais"},
  {key:"bookLink",label:"Link do livro / e-mail Kindle",step:7,stepName:"Materiais"},
  {key:"fileSubmitDate",label:"Data de envio do arquivo",step:7,stepName:"Materiais"},
];

const C = {
  bg:"#ede5de", sur:"#f6f0eb", card:"#ffffff",
  brd:"#dcc0c0", brdL:"#e8d5cf",
  red:"#7a1010", rBg:"rgba(122,16,16,0.05)", rBgM:"rgba(122,16,16,0.11)",
  err:"#c0392b", errBg:"rgba(192,57,43,0.06)",
  text:"#1c0808", mut:"#6b4444", dim:"#9a7878",
  inp:"#faf6f4", rose:"#dcc0c0",
};
const PF = "'Playfair Display', Georgia, serif";
const SF = "system-ui, -apple-system, sans-serif";

const TEXTS = {
  t2:"O Livro", s2:"Informações gerais sobre a obra",
  t3:"A História", s3:"A narrativa em profundidade",
  t4:"Histórico de Lançamentos", s4:"Para definirmos as melhores estratégias juntas",
  t5:"Estratégia de Divulgação", s5:"Objetivos e direcionamento da campanha",
  t6:"As Leitoras", s6:"O impacto emocional do livro",
  t7:"Materiais", s7:"Tudo que já foi criado para a divulgação desse livro",
  t8:"Resumo Final", s8:"Pronto para enviar",
  partnerTitle:"Oi vida!",
  partnerText:"Esse é o nosso modelo de briefing e eu estou muito feliz de ter você aqui.\n\nEstá pronta para colocarmos mais uma história incrível no mundo?\n\nPreencha com calma, com o máximo de detalhes que conseguir. Quanto mais verdade e contexto você trouxer aqui, mais estratégica podemos ser e adivinha só? Mais dinheiro no seu bolso. 💰\n\nObrigada por confiar na DNVN.Co para fazer parte desse momento. Estamos muito felizes em caminhar com você nessa parceria.\n\nAgora é hora de transformar o seu universo em estratégia. 💛",
  startBtn:"Preencher o briefing",
  f_authorName:"Nome da autora",
  f_bookTitle:"Título do livro", f_category:"Categoria", f_tropes:"Tropes",
  f_storyDesc:"Me conta um pouco sobre sua história", f_sinopse:"Sinopse",
  f_protagonists:"Quem são os protagonistas?",
  f_conflict:"Qual é o conflito principal?",
  f_keyScene:"Qual cena melhor representa o livro?",
  f_quotes:"Você já tem quotes para posts e anúncios?",
  f_emphasis:"Algo que queira enfatizar na divulgação",
  f_triggers:"Existe uma lista de gatilhos?",
  f_metaAds:"Já fez campanha de pré-lançamento no Meta Ads?",
  f_hasPublicity:"Esse lançamento terá publicidade paga? Se sim, quantas influencers?",
  f_influencers:"Se importa de relatar as influencers escolhidas?",
  f_influencerVideo:"É possível enviar o vídeo da influenciadora para colocarmos na campanha?",
  f_bestLaunch:"Qual foi seu melhor lançamento até hoje? O que funcionou?",
  f_objective:"Objetivo principal com a divulgação",
  f_goals:"Metas para o lançamento",
  f_launchDate:"Data de lançamento prevista",
  f_budget:"Investimento aprovado",
  f_loveBook:"Quem vai amar esse livro? Quem é o público ideal?",
  f_feelDuring:"O que você quer que a leitora sinta enquanto lê?",
  f_feelAfter:"O que você quer que a leitora sinta ao terminar o livro?",
  f_driveLink:"Link do Drive com os materiais",
  f_bookLink:"Link do livro ou e-mail para envio do arquivo",
  f_fileDate:"Data de envio do arquivo do livro",
  materialsHint:"Crie uma pasta no Drive e inclua:",
  bookLinkHint:"Necessário para autorização no Kindle",
  noticeText:"Precisamos de 7 dias úteis a partir do recebimento do arquivo para a leitura completa. Caso não tenhamos ao menos 50% da história em tempo hábil, pedimos que envie os quotes para darmos início à primeira leva de campanha.",
};

function tryParseDate(str) {
  if (!str) return null;
  const m1 = str.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (m1) { const d = new Date(+m1[3], +m1[2]-1, +m1[1]); return isNaN(d.getTime()) ? null : d; }
  const m2 = str.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (m2) { const d = new Date(+m2[1], +m2[2]-1, +m2[3]); return isNaN(d.getTime()) ? null : d; }
  return null;
}

function calcDeadline(str) {
  const base = tryParseDate(str);
  if (!base) return null;
  let d = new Date(base), added = 0;
  while (added < 7) { d.setDate(d.getDate()+1); if (d.getDay()!==0&&d.getDay()!==6) added++; }
  return d.toLocaleDateString("pt-BR");
}

export default function App() {
  const [step, setStep] = useState(1);
  const [nav, setNav] = useState(true);
  const [saved, setSaved] = useState("");
  const [showErrors, setShowErrors] = useState(false);
  const [submitState, setSubmitState] = useState("idle");
  const [recActive, setRecActive] = useState({});
  const [audioRec, setAudioRec] = useState({});
  const mrRef = useRef({});
  const chunksRef = useRef({});
  const [links, setLinks] = useState([
    {id:1,name:"Instagram",url:""},{id:2,name:"TikTok",url:""},{id:3,name:"Outro",url:""},
  ]);
  const [d, setD] = useState({
    authorName:"", bookTitle:"", category:"",
    selTropes:[], customTropes:"", hasSinopse:"", sinopse:"", storyDesc:"",
    protagonists:"", conflict:"", keyScene:"", quotes:"", emphasis:"", triggers:"",
    metaAds:"", hasPublicity:"", influencers:"", influencerVideo:"", bestLaunch:"",
    objective:"", goals:"", launchDate:"", budget:"",
    loveBook:"", feelDuring:"", feelAfter:"",
    driveLink:"", bookLink:"", fileSubmitDate:"",
  });

  const upd = (k, v) => setD(p => ({...p, [k]: v}));

  useEffect(() => {
    const l = document.createElement("link");
    l.rel = "stylesheet";
    l.href = "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400;1,600&display=swap";
    document.head.appendChild(l);
    return () => { try { document.head.removeChild(l); } catch(e) {} };
  }, []);

  // Carrega rascunho salvo localmente
  useEffect(() => {
    try {
      const raw = localStorage.getItem("dnvn_draft");
      if (raw) {
        const s = JSON.parse(raw);
        if (s.d) setD(p => ({...p, ...s.d}));
        if (s.links) setLinks(s.links);
      }
    } catch(e) {}
  }, []);

  // Salva rascunho automaticamente
  useEffect(() => {
    const t = setTimeout(() => {
      try {
        localStorage.setItem("dnvn_draft", JSON.stringify({d, links}));
        setSaved(new Date().toLocaleTimeString("pt-BR", {hour:"2-digit", minute:"2-digit"}));
      } catch(e) {}
    }, 1200);
    return () => clearTimeout(t);
  }, [d, links]);

  const ALL_KEYS = VALIDATION.map(v => v.key);
  const progress = Math.round(
    ALL_KEYS.filter(k => {
      const v = d[k];
      if (Array.isArray(v)) return v.length > 0;
      return typeof v === "string" ? v.trim().length > 0 : !!v;
    }).length / ALL_KEYS.length * 100
  );

  const startRec = async (id) => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({audio:true});
      const mr = new MediaRecorder(stream);
      mrRef.current[id] = mr; chunksRef.current[id] = [];
      mr.ondataavailable = e => chunksRef.current[id].push(e.data);
      mr.onstop = () => {
        const blob = new Blob(chunksRef.current[id], {type:"audio/webm"});
        setAudioRec(p => ({...p, [id]: URL.createObjectURL(blob)}));
        stream.getTracks().forEach(t => t.stop());
      };
      mr.start(); setRecActive(p => ({...p, [id]: true}));
    } catch(e) { alert("Permita acesso ao microfone."); }
  };
  const stopRec = (id) => { mrRef.current[id]?.stop?.(); setRecActive(p => ({...p, [id]: false})); };

  const getEmbed = (url, auto=false) => {
    if (!url) return "";
    const a = auto ? "&autoplay=1" : "";
    try {
      if (url.includes("spotify.com")) return url.replace("open.spotify.com/","open.spotify.com/embed/").split("?")[0]+(auto?"?autoplay=1":"");
      if (url.includes("youtube.com/playlist")) { const m=url.match(/list=([^&]+)/); return m?`https://www.youtube.com/embed/videoseries?list=${m[1]}${a}`:""; }
      if (url.includes("youtube.com/watch")) { const m=url.match(/v=([^&]+)/); return m?`https://www.youtube.com/embed/${m[1]}?${a}`:""; }
      if (url.includes("youtu.be/")) { const id=url.split("youtu.be/")[1].split("?")[0]; return `https://www.youtube.com/embed/${id}?${a}`; }
    } catch(e) {}
    return "";
  };

  const getMissing = () => {
    const base = VALIDATION.filter(({key}) => {
      const v = d[key];
      if (Array.isArray(v)) return v.length === 0;
      return !v?.trim?.();
    });
    const extra = [];
    if (d.selTropes.length===0&&!d.customTropes?.trim()) extra.push({key:"tropes",label:"Tropes",step:2,stepName:"O Livro"});
    if (d.hasSinopse==="sim"&&!d.sinopse?.trim()) extra.push({key:"sinopse",label:"Sinopse",step:2,stepName:"O Livro"});
    return [...base,...extra];
  };

  const handleSubmit = async () => {
    const missing = getMissing();
    if (missing.length > 0) { setShowErrors(true); setStep(missing[0].step); return; }
    setSubmitState("loading");
    const tropesAll = [...d.selTropes, d.customTropes].filter(Boolean).join(", ");
    try {
      await fetch(SHEET_URL, {
        method:"POST", mode:"no-cors",
        headers:{"Content-Type":"application/json"},
        body: JSON.stringify({...d, selTropes: tropesAll}),
      });
      setSubmitState("success");
      localStorage.removeItem("dnvn_draft"); // limpa rascunho após envio
    } catch(e) { setSubmitState("error"); }
  };

  const makeSummary = () => {
    const tropesAll = [...d.selTropes, d.customTropes].filter(Boolean).join(", ") || "—";
    const deadline = calcDeadline(d.fileSubmitDate);
    return [
      "════════════════════════════════",
      "BRIEFING — DNVN.Co",
      `Autora: ${d.authorName||"—"}`,
      "════════════════════════════════","",
      "O LIVRO",
      `• Título: ${d.bookTitle||"—"}`,
      `• Categoria: ${d.category||"—"}`,
      `• Tropes: ${tropesAll}`,
      `• Sinopse: ${d.hasSinopse==="sim"?(d.sinopse||"—"):"Ainda não tem"}`,
      `• Sobre a história: ${d.storyDesc||"—"}`, "",
      "A HISTÓRIA",
      `• Protagonistas: ${d.protagonists||"—"}`,
      `• Conflito: ${d.conflict||"—"}`,
      `• Cena representativa: ${d.keyScene||"—"}`,
      `• Quotes: ${d.quotes||"—"}`,
      `• Ênfase: ${d.emphasis||"—"}`,
      `• Gatilhos: ${d.triggers||"—"}`, "",
      "HISTÓRICO DE LANÇAMENTOS",
      `• Meta Ads anterior: ${d.metaAds||"—"}`,
      `• Publicidade paga: ${d.hasPublicity||"—"}`,
      `• Influencers: ${d.influencers||"—"}`,
      `• Vídeo de influencer: ${d.influencerVideo||"—"}`,
      `• Melhor lançamento: ${d.bestLaunch||"—"}`, "",
      "ESTRATÉGIA",
      `• Objetivo: ${d.objective||"—"}`,
      `• Metas: ${d.goals||"—"}`,
      `• Data de lançamento: ${d.launchDate||"—"}`,
      `• Investimento: ${d.budget||"—"}`, "",
      "AS LEITORAS",
      `• Quem vai amar: ${d.loveBook||"—"}`,
      `• Sente enquanto lê: ${d.feelDuring||"—"}`,
      `• Sente ao terminar: ${d.feelAfter||"—"}`, "",
      "MATERIAIS",
      `• Drive: ${d.driveLink||"—"}`,
      `• Livro/Kindle: ${d.bookLink||"—"}`,
      `• Arquivo enviado em: ${d.fileSubmitDate||"—"}`,
      `• Prazo de leitura: ${deadline||"—"}`,
      ...links.filter(l=>l.url).map(l=>`• ${l.name}: ${l.url}`), "",
      "════════════════════════════════",
      `Progresso: ${progress}%`,
      `Gerado: ${new Date().toLocaleString("pt-BR")}`,
      "════════════════════════════════",
    ].join("\n");
  };

  // ── Style helpers ─────────────────────────────────────────
  const IS = (multi) => ({
    width:"100%", boxSizing:"border-box", background:C.inp,
    border:`1.5px solid ${C.brd}`, borderRadius:8, color:C.text,
    padding:"11px 14px", fontSize:14, fontFamily:SF, outline:"none",
    ...(multi ? {resize:"vertical",lineHeight:1.75} : {}),
  });
  const lbSt = {display:"block",color:C.dim,fontSize:11,fontWeight:600,letterSpacing:"0.09em",textTransform:"uppercase",marginBottom:7,fontFamily:SF};
  const fErr = (k) => showErrors&&!d[k]?.trim?.()&&!Array.isArray(d[k]) ? {borderColor:C.err,boxShadow:`0 0 0 3px ${C.errBg}`} : {};
  const card = {background:C.card,border:`1px solid ${C.brd}`,borderRadius:14,padding:"26px 28px",marginBottom:16,boxShadow:"0 2px 12px rgba(122,16,16,0.05)"};

  const star = () => <span style={{color:C.red,fontSize:11,fontWeight:600}}>{"*"}</span>;
  const errMsg = (msg) => <p style={{color:C.err,fontSize:11,fontFamily:SF,margin:"0 0 6px",fontWeight:600}}>{msg}</p>;
  const lbl = (qk) => <label style={lbSt}>{TEXTS[qk]}</label>;

  const SH = (tk, sk) => (
    <div style={{marginBottom:24,paddingBottom:18,borderBottom:`1px solid ${C.brdL}`}}>
      <h2 style={{color:C.text,fontSize:22,fontWeight:700,fontStyle:"italic",margin:"0 0 5px",fontFamily:PF}}>{TEXTS[tk]}</h2>
      <p style={{color:C.dim,fontSize:13,margin:0,fontFamily:SF}}>{TEXTS[sk]}</p>
    </div>
  );

  const TF = (qk, dk, multi=true, rows=4) => {
    const hasErr = showErrors&&!d[dk]?.trim?.();
    return (
      <div style={{marginBottom:22}}>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:7}}>
          {lbl(qk)}{star()}
        </div>
        {hasErr && errMsg("Campo obrigatório")}
        {multi
          ? <textarea value={d[dk]} onChange={e=>upd(dk,e.target.value)} rows={rows} style={{...IS(true),...fErr(dk)}}/>
          : <input value={d[dk]} onChange={e=>upd(dk,e.target.value)} style={{...IS(false),...fErr(dk)}}/>
        }
        <div style={{display:"flex",alignItems:"center",gap:8,marginTop:7}}>
          <button onClick={()=>recActive[dk]?stopRec(dk):startRec(dk)} style={{background:recActive[dk]?C.rBgM:C.sur,color:recActive[dk]?C.red:C.dim,border:`1px solid ${recActive[dk]?C.red:C.brd}`,borderRadius:20,padding:"4px 14px",fontSize:11,cursor:"pointer",fontFamily:SF,display:"flex",alignItems:"center",gap:6}}>
            {recActive[dk]
              ? <span style={{display:"flex",alignItems:"center",gap:5}}><span style={{width:6,height:6,background:C.red,borderRadius:"50%",animation:"bl 1s infinite",display:"inline-block"}}/>Parar</span>
              : "Gravar em áudio"
            }
          </button>
          {audioRec[dk] && <audio controls src={audioRec[dk]} style={{flex:1,height:28}}/>}
        </div>
      </div>
    );
  };

  const YN = (qk, dk) => {
    const hasErr = showErrors&&!d[dk];
    return (
      <div style={{marginBottom:22}}>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:7}}>
          {lbl(qk)}{star()}
        </div>
        {hasErr && errMsg("Campo obrigatório")}
        <div style={{display:"flex",gap:8}}>
          {["Sim","Não"].map(opt => (
            <button key={opt} onClick={()=>upd(dk,opt)} style={{padding:"9px 24px",background:d[dk]===opt?C.rBgM:C.sur,border:`1.5px solid ${d[dk]===opt?C.red:hasErr?C.err:C.brd}`,borderRadius:8,color:d[dk]===opt?C.red:C.mut,fontSize:13,cursor:"pointer",fontFamily:SF,fontWeight:d[dk]===opt?600:400}}>
              {opt}
            </button>
          ))}
        </div>
      </div>
    );
  };

  const embedUrl = getEmbed(PLAYLIST_URL, true);
  const isSpotify = PLAYLIST_URL.includes("spotify");

  // ── Step content ──────────────────────────────────────────
  const stepContent = () => {
    if (step === 1) {
      return (
        <div>
          <div style={{background:`linear-gradient(145deg,#fff8f5,#eee1d9,${C.sur})`,border:`1px solid ${C.brd}`,borderRadius:18,padding:"44px 40px",marginBottom:20,position:"relative",overflow:"hidden"}}>
            <div style={{position:"absolute",top:-100,right:-100,width:320,height:320,background:"radial-gradient(circle,rgba(122,16,16,0.06),transparent)",borderRadius:"50%",pointerEvents:"none"}}/>
            <div style={{position:"relative"}}>
              <div style={{width:36,height:2,background:C.red,borderRadius:2,marginBottom:20}}/>
              <h2 style={{fontFamily:PF,fontSize:28,fontWeight:700,fontStyle:"italic",color:C.red,margin:"0 0 18px",lineHeight:1.2}}>{TEXTS.partnerTitle}</h2>
              <p style={{color:C.text,fontSize:15,lineHeight:1.85,margin:0,fontFamily:SF,whiteSpace:"pre-wrap",maxWidth:580}}>{TEXTS.partnerText}</p>
              <div style={{marginTop:28,width:"100%",height:1,background:`linear-gradient(90deg,${C.red},transparent)`}}/>
            </div>
          </div>
          {embedUrl && (
            <div style={{...card,padding:0,overflow:"hidden",marginBottom:20}}>
              <iframe src={embedUrl} width="100%" height={isSpotify?160:200} frameBorder="0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" style={{display:"block"}}/>
            </div>
          )}
          <button onClick={()=>setStep(2)} style={{width:"100%",background:C.red,border:"none",borderRadius:12,color:"white",padding:"16px",fontSize:15,fontWeight:700,cursor:"pointer",fontFamily:PF,fontStyle:"italic",boxShadow:"0 4px 18px rgba(122,16,16,0.25)"}}>
            {TEXTS.startBtn} →
          </button>
        </div>
      );
    }

    if (step === 2) {
      const tropeErr = showErrors&&d.selTropes.length===0&&!d.customTropes?.trim();
      return (
        <div style={card}>
          {SH("t2","s2")}
          <div style={{marginBottom:20}}>
            <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:7}}><label style={lbSt}>{TEXTS.f_authorName}</label>{star()}</div>
            {showErrors&&!d.authorName?.trim()&&errMsg("Campo obrigatório")}
            <input value={d.authorName} onChange={e=>upd("authorName",e.target.value)} style={{...IS(false),...fErr("authorName")}}/>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"0 18px",marginBottom:4}} className="g2">
            <div style={{marginBottom:16}}>
              <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:7}}><label style={lbSt}>{TEXTS.f_bookTitle}</label>{star()}</div>
              {showErrors&&!d.bookTitle?.trim()&&errMsg("Obrigatório")}
              <input value={d.bookTitle} onChange={e=>upd("bookTitle",e.target.value)} style={{...IS(false),...fErr("bookTitle")}}/>
            </div>
            <div style={{marginBottom:16}}>
              <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:7}}><label style={lbSt}>{TEXTS.f_category}</label>{star()}</div>
              {showErrors&&!d.category?.trim()&&errMsg("Obrigatório")}
              <input value={d.category} onChange={e=>upd("category",e.target.value)} style={{...IS(false),...fErr("category")}}/>
            </div>
          </div>
          <div style={{marginBottom:22}}>
            <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:7}}><label style={lbSt}>{TEXTS.f_tropes}</label>{star()}</div>
            {tropeErr && errMsg("Selecione ao menos um trope ou escreva o seu")}
            <div style={{display:"flex",flexWrap:"wrap",gap:7,marginBottom:10,...(tropeErr?{border:`1px solid ${C.err}`,borderRadius:8,padding:"8px 6px"}:{})}}>
              {TROPES.map(t => (
                <button key={t} onClick={()=>upd("selTropes",d.selTropes.includes(t)?d.selTropes.filter(x=>x!==t):[...d.selTropes,t])} style={{padding:"6px 13px",background:d.selTropes.includes(t)?C.rBgM:C.sur,border:`1.5px solid ${d.selTropes.includes(t)?C.red:C.brd}`,borderRadius:20,color:d.selTropes.includes(t)?C.red:C.mut,fontSize:12,cursor:"pointer",fontFamily:SF,fontWeight:d.selTropes.includes(t)?600:400,transition:"all 0.2s"}}>
                  {t}
                </button>
              ))}
            </div>
            <input value={d.customTropes} onChange={e=>upd("customTropes",e.target.value)} placeholder="Outros tropes (separados por vírgula)..." style={IS(false)}/>
          </div>
          <div style={{marginBottom:22}}>
            <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:10}}><label style={lbSt}>Já temos a sinopse?</label>{star()}</div>
            {showErrors&&!d.hasSinopse&&errMsg("Campo obrigatório")}
            <div style={{display:"flex",gap:8,marginBottom:d.hasSinopse==="sim"?14:0}}>
              {["sim","ainda não"].map(opt => (
                <button key={opt} onClick={()=>upd("hasSinopse",opt)} style={{padding:"9px 20px",background:d.hasSinopse===opt?C.rBgM:C.sur,border:`1.5px solid ${d.hasSinopse===opt?C.red:showErrors&&!d.hasSinopse?C.err:C.brd}`,borderRadius:8,color:d.hasSinopse===opt?C.red:C.mut,fontSize:13,cursor:"pointer",fontFamily:SF,fontWeight:d.hasSinopse===opt?600:400,textTransform:"capitalize"}}>
                  {opt}
                </button>
              ))}
            </div>
            {d.hasSinopse==="sim" && (
              <div style={{marginTop:12}}>
                <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:7}}><label style={lbSt}>{TEXTS.f_sinopse}</label>{star()}</div>
                {showErrors&&!d.sinopse?.trim()&&errMsg("Campo obrigatório")}
                <textarea value={d.sinopse} onChange={e=>upd("sinopse",e.target.value)} rows={6} placeholder="Cole a sinopse aqui..." style={{...IS(true),...fErr("sinopse")}}/>
              </div>
            )}
          </div>
          {TF("f_storyDesc","storyDesc",true,5)}
        </div>
      );
    }

    if (step === 3) {
      return (
        <div style={card}>
          {SH("t3","s3")}
          {TF("f_protagonists","protagonists",true,4)}
          {TF("f_conflict","conflict",true,4)}
          {TF("f_keyScene","keyScene",true,4)}
          {TF("f_quotes","quotes",true,4)}
          {TF("f_emphasis","emphasis",true,4)}
          {TF("f_triggers","triggers",true,3)}
        </div>
      );
    }

    if (step === 4) {
      return (
        <div style={card}>
          {SH("t4","s4")}
          {YN("f_metaAds","metaAds")}
          {TF("f_hasPublicity","hasPublicity",true,3)}
          {TF("f_influencers","influencers",true,3)}
          {YN("f_influencerVideo","influencerVideo")}
          {TF("f_bestLaunch","bestLaunch",true,4)}
        </div>
      );
    }

    if (step === 5) {
      return (
        <div style={card}>
          {SH("t5","s5")}
          {TF("f_objective","objective",true,4)}
          {TF("f_goals","goals",true,4)}
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"0 18px"}} className="g2">
            <div style={{marginBottom:16}}>
              <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:7}}><label style={lbSt}>{TEXTS.f_launchDate}</label>{star()}</div>
              {showErrors&&!d.launchDate?.trim()&&errMsg("Obrigatório")}
              <input value={d.launchDate} onChange={e=>upd("launchDate",e.target.value)} placeholder="dd/mm/aaaa" style={{...IS(false),...fErr("launchDate")}}/>
            </div>
            <div style={{marginBottom:16}}>
              <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:7}}><label style={lbSt}>{TEXTS.f_budget}</label>{star()}</div>
              {showErrors&&!d.budget?.trim()&&errMsg("Obrigatório")}
              <input value={d.budget} onChange={e=>upd("budget",e.target.value)} style={{...IS(false),...fErr("budget")}}/>
            </div>
          </div>
        </div>
      );
    }

    if (step === 6) {
      return (
        <div style={card}>
          {SH("t6","s6")}
          {TF("f_loveBook","loveBook",true,5)}
          {TF("f_feelDuring","feelDuring",true,5)}
          {TF("f_feelAfter","feelAfter",true,5)}
        </div>
      );
    }

    if (step === 7) {
      const deadline = calcDeadline(d.fileSubmitDate);
      const parsedOk = !!tryParseDate(d.fileSubmitDate);
      return (
        <div>
          <div style={{background:`linear-gradient(135deg,#fff8f5,${C.sur})`,border:`1px solid ${C.brd}`,borderRadius:14,padding:"22px 24px",marginBottom:16}}>
            <div style={{display:"flex",alignItems:"flex-start",gap:14,marginBottom:20}}>
              <div style={{width:3,background:C.red,borderRadius:2,alignSelf:"stretch",flexShrink:0,minHeight:40}}/>
              <div style={{flex:1}}>
                <p style={{fontFamily:PF,fontStyle:"italic",fontSize:16,color:C.red,margin:"0 0 8px",fontWeight:600}}>Prazo de leitura</p>
                <p style={{color:C.mut,fontSize:13,margin:0,fontFamily:SF,lineHeight:1.7}}>{TEXTS.noticeText}</p>
              </div>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"0 18px"}} className="g2">
              <div>
                <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:7}}><label style={lbSt}>{TEXTS.f_fileDate}</label>{star()}</div>
                {showErrors&&!d.fileSubmitDate?.trim()&&errMsg("Obrigatório")}
                <input value={d.fileSubmitDate} onChange={e=>upd("fileSubmitDate",e.target.value)} placeholder="DD/MM/AAAA ou 'data futura'" style={{...IS(false),...fErr("fileSubmitDate")}}/>
              </div>
              <div>
                <label style={lbSt}>Prazo de leitura completa</label>
                <div style={{...IS(false),background:deadline?C.rBg:C.inp,border:`1.5px solid ${deadline?C.red:C.brd}`,display:"flex",alignItems:"center",color:deadline?C.red:C.dim,fontWeight:deadline?700:400,fontSize:13}}>
                  {deadline?`+ 7 dias úteis = ${deadline}`:parsedOk?"Calculando...":"Aguardando data..."}
                </div>
              </div>
            </div>
          </div>
          <div style={card}>
            {SH("t7","s7")}
            <div style={{background:C.rBg,border:`1px solid ${C.brdL}`,borderRadius:10,padding:"16px 20px",marginBottom:22}}>
              <p style={{color:C.mut,fontSize:13,margin:"0 0 10px",fontFamily:SF,fontWeight:600}}>{TEXTS.materialsHint}</p>
              <ul style={{margin:0,paddingLeft:18,color:C.dim,fontSize:13,fontFamily:SF,lineHeight:2}}>
                {DRIVE_ITEMS.map(item => <li key={item}>{item}</li>)}
              </ul>
            </div>
            <div style={{marginBottom:20}}>
              <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:7}}><label style={lbSt}>{TEXTS.f_driveLink}</label>{star()}</div>
              {showErrors&&!d.driveLink?.trim()&&errMsg("Campo obrigatório")}
              <input value={d.driveLink} onChange={e=>upd("driveLink",e.target.value)} placeholder="https://drive.google.com/drive/folders/..." style={{...IS(false),...fErr("driveLink")}}/>
            </div>
            <div style={{paddingTop:18,borderTop:`1px solid ${C.brdL}`,marginBottom:20}}>
              <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:4}}><label style={lbSt}>{TEXTS.f_bookLink}</label>{star()}</div>
              <p style={{color:C.dim,fontSize:11,margin:"0 0 7px",fontFamily:SF}}>{TEXTS.bookLinkHint}</p>
              {showErrors&&!d.bookLink?.trim()&&errMsg("Campo obrigatório")}
              <input value={d.bookLink} onChange={e=>upd("bookLink",e.target.value)} placeholder="https://... ou email@exemplo.com" style={{...IS(false),...fErr("bookLink")}}/>
            </div>
            <div style={{paddingTop:18,borderTop:`1px solid ${C.brdL}`}}>
              <label style={lbSt}>Outros links úteis</label>
              {links.map((lnk,i) => (
                <div key={lnk.id} style={{display:"flex",gap:9,alignItems:"center",marginBottom:10}}>
                  <input value={lnk.name} onChange={e=>setLinks(p=>p.map((l,j)=>j===i?{...l,name:e.target.value}:l))} style={{...IS(false),width:110,flexShrink:0}} placeholder="Nome"/>
                  <input value={lnk.url} onChange={e=>setLinks(p=>p.map((l,j)=>j===i?{...l,url:e.target.value}:l))} style={{...IS(false),flex:1}} placeholder="https://..."/>
                  {lnk.url && <a href={lnk.url} target="_blank" rel="noreferrer" style={{color:C.red,fontSize:18,textDecoration:"none",flexShrink:0,fontWeight:700}}>→</a>}
                  <button onClick={()=>setLinks(p=>p.filter((_,j)=>j!==i))} style={{background:"none",border:"none",color:C.dim,cursor:"pointer",fontSize:18,flexShrink:0}}>×</button>
                </div>
              ))}
              <button onClick={()=>setLinks(p=>[...p,{id:Date.now(),name:"Link",url:""}])} style={{width:"100%",marginTop:4,background:C.sur,border:`1.5px dashed ${C.brd}`,borderRadius:8,color:C.mut,padding:"9px",fontSize:13,cursor:"pointer",fontFamily:SF}}>
                + Adicionar link
              </button>
            </div>
          </div>
        </div>
      );
    }

    if (step === 8) {
      const missing = getMissing();
      const deadline = calcDeadline(d.fileSubmitDate);
      const grouped = missing.reduce((acc,{stepName,label}) => { if(!acc[stepName])acc[stepName]=[]; acc[stepName].push(label); return acc; }, {});
      return (
        <div>
          {missing.length > 0 && (
            <div style={{background:C.errBg,border:`1px solid ${C.err}`,borderRadius:12,padding:"18px 20px",marginBottom:18}}>
              <p style={{color:C.err,fontSize:14,fontWeight:700,fontFamily:PF,fontStyle:"italic",margin:"0 0 12px"}}>Campos obrigatórios não preenchidos</p>
              {Object.entries(grouped).map(([section,labels]) => (
                <div key={section} style={{marginBottom:8}}>
                  <p style={{color:C.err,fontSize:12,fontWeight:700,fontFamily:SF,margin:"0 0 3px"}}>{section}</p>
                  {labels.map(l => <span key={l} style={{display:"inline-block",background:"rgba(192,57,43,0.1)",color:C.err,fontSize:11,fontFamily:SF,borderRadius:20,padding:"2px 10px",margin:"2px 3px"}}>{l}</span>)}
                </div>
              ))}
              <button onClick={()=>{setShowErrors(true);setStep(missing[0].step);}} style={{marginTop:10,background:C.err,border:"none",borderRadius:8,color:"white",padding:"8px 18px",fontSize:12,fontWeight:600,cursor:"pointer",fontFamily:SF}}>
                Ir para o primeiro campo →
              </button>
            </div>
          )}
          <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:12,marginBottom:18}} className="g2">
            {[{l:"Progresso",v:`${progress}%`},{l:"Pendências",v:`${missing.length}`,hi:missing.length>0},{l:"Links",v:`${links.filter(l=>l.url).length}`}].map(item => (
              <div key={item.l} style={{background:C.card,border:`1px solid ${C.brd}`,borderRadius:12,padding:"18px 16px",textAlign:"center",boxShadow:"0 1px 6px rgba(122,16,16,0.05)"}}>
                <div style={{color:item.hi?C.err:C.red,fontSize:24,fontWeight:700,fontFamily:PF,fontStyle:"italic"}}>{item.v}</div>
                <div style={{color:C.dim,fontSize:12,marginTop:4,fontFamily:SF}}>{item.l}</div>
              </div>
            ))}
          </div>
          {deadline && (
            <div style={{background:C.rBg,border:`1px solid ${C.brd}`,borderRadius:12,padding:"14px 18px",marginBottom:16,display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:8}}>
              <span style={{color:C.mut,fontSize:13,fontFamily:SF}}>Prazo de leitura completa</span>
              <span style={{color:C.red,fontFamily:PF,fontStyle:"italic",fontSize:16,fontWeight:700}}>{deadline}</span>
            </div>
          )}
          <div style={card}>
            {SH("t8","s8")}
            <pre style={{color:C.mut,fontSize:12,lineHeight:1.8,whiteSpace:"pre-wrap",wordBreak:"break-word",background:C.sur,border:`1px solid ${C.brd}`,borderRadius:8,padding:"18px",margin:"0 0 18px",fontFamily:"'Courier New',monospace",maxHeight:300,overflowY:"auto"}}>
              {makeSummary()}
            </pre>
            {submitState==="success" ? (
              <div style={{background:"rgba(22,163,74,0.08)",border:"1px solid #16a34a",borderRadius:10,padding:"18px",textAlign:"center"}}>
                <p style={{color:"#16a34a",fontSize:16,fontWeight:700,fontFamily:PF,fontStyle:"italic",margin:"0 0 4px"}}>Briefing enviado com sucesso!</p>
                <p style={{color:C.mut,fontSize:13,fontFamily:SF,margin:0}}>As respostas foram salvas na planilha da DNVN.Co.</p>
              </div>
            ) : (
              <div style={{display:"flex",gap:12,flexWrap:"wrap"}}>
                <button onClick={handleSubmit} disabled={submitState==="loading"} style={{flex:2,minWidth:200,background:missing.length>0?"#9a7878":C.red,border:"none",borderRadius:8,color:"white",padding:"14px 18px",fontSize:14,fontWeight:700,cursor:missing.length>0?"not-allowed":"pointer",fontFamily:SF,opacity:submitState==="loading"?0.7:1}}>
                  {submitState==="loading"?"Enviando...":missing.length>0?`Preencher ${missing.length} campo(s)`:"Enviar para a equipe →"}
                </button>
                <button onClick={async()=>{await navigator.clipboard.writeText(makeSummary());}} style={{flex:1,minWidth:120,background:C.sur,border:`1px solid ${C.brd}`,borderRadius:8,color:C.mut,padding:"14px 18px",fontSize:13,fontWeight:600,cursor:"pointer",fontFamily:SF}}>
                  Copiar
                </button>
                <button onClick={()=>window.open(`https://wa.me/?text=${encodeURIComponent(makeSummary())}`,"_blank")} style={{flex:1,minWidth:120,background:"#16a34a",border:"none",borderRadius:8,color:"white",padding:"14px 18px",fontSize:13,fontWeight:600,cursor:"pointer",fontFamily:SF}}>
                  WhatsApp
                </button>
              </div>
            )}
            {submitState==="error" && <p style={{color:C.err,fontSize:12,fontFamily:SF,marginTop:10}}>Erro ao enviar. Verifique o SHEET_URL no arquivo App.jsx.</p>}
          </div>
        </div>
      );
    }

    return null;
  };

  return (
    <div style={{background:C.bg,minHeight:"100vh",fontFamily:SF,color:C.text,paddingBottom:step>1?82:0}}>
      <style>{`
        *{box-sizing:border-box;margin:0;padding:0}
        ::-webkit-scrollbar{width:5px}::-webkit-scrollbar-track{background:${C.sur}}::-webkit-scrollbar-thumb{background:${C.brd};border-radius:10px}
        textarea,input{transition:border-color 0.2s,box-shadow 0.2s!important}
        textarea:focus,input:focus{border-color:${C.red}!important;box-shadow:0 0 0 3px rgba(122,16,16,0.08)!important}
        textarea::placeholder,input::placeholder{color:${C.dim}!important}
        @keyframes fs{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}
        @keyframes bl{0%,100%{opacity:1}50%{opacity:0}}
        @media(max-width:600px){.sidebar{width:0!important;overflow:hidden!important}.sidebar.open{width:196px!important}.main{padding:14px!important}.g2{grid-template-columns:1fr!important}}
      `}</style>

      <header style={{position:"sticky",top:0,zIndex:200,background:"rgba(237,229,222,0.97)",backdropFilter:"blur(12px)",borderBottom:`1px solid ${C.brd}`,padding:"0 16px",height:60,display:"flex",alignItems:"center",gap:12}}>
        <button onClick={()=>setNav(!nav)} style={{width:32,height:32,borderRadius:6,background:C.sur,border:`1px solid ${C.brd}`,color:C.mut,cursor:"pointer",fontSize:16,flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center"}}>≡</button>
        <svg width="90" height="22" viewBox="0 0 200 48" fill="none" xmlns="http://www.w3.org/2000/svg" style={{flexShrink:0}}>
          <text x="0" y="36" fontFamily="'Playfair Display',Georgia,serif" fontSize="40" fontWeight="700" fontStyle="italic" fill="#7a1010">DNVN.Co</text>
        </svg>
        <div style={{flex:1,display:"flex",alignItems:"center",gap:8,maxWidth:260}}>
          <div style={{flex:1,height:3,background:C.brd,borderRadius:10,overflow:"hidden"}}>
            <div style={{height:"100%",width:`${progress}%`,background:C.red,borderRadius:10,transition:"width 0.5s ease"}}/>
          </div>
          <span style={{color:C.dim,fontSize:11,whiteSpace:"nowrap",fontFamily:SF}}>{progress}%</span>
        </div>
        <div style={{display:"flex",alignItems:"center",gap:8,marginLeft:"auto"}}>
          {saved && <span style={{color:C.dim,fontSize:10,background:C.sur,border:`1px solid ${C.brd}`,borderRadius:20,padding:"3px 10px",whiteSpace:"nowrap",fontFamily:SF}}>Salvo às {saved}</span>}
          <button onClick={()=>setStep(8)} style={{background:C.rBg,border:`1px solid ${C.brd}`,borderRadius:20,color:C.red,padding:"5px 13px",fontSize:11,cursor:"pointer",fontFamily:SF,fontWeight:600}}>Resumo</button>
        </div>
      </header>

      <div style={{display:"flex"}}>
        <nav className={`sidebar${nav?" open":""}`} style={{width:nav?210:0,flexShrink:0,background:C.sur,borderRight:`1px solid ${C.brd}`,minHeight:"calc(100vh - 60px)",position:"sticky",top:60,height:"calc(100vh - 60px)",overflowY:"auto",overflowX:"hidden",transition:"width 0.3s ease"}}>
          <div style={{padding:"12px 0"}}>
            {STEPS.map(s => (
              <button key={s.n} onClick={()=>setStep(s.n)} style={{width:"100%",display:"flex",alignItems:"center",gap:10,padding:"10px 16px",background:step===s.n?C.rBg:"transparent",border:"none",borderLeft:`2.5px solid ${step===s.n?C.red:"transparent"}`,cursor:"pointer",fontFamily:SF,transition:"all 0.2s",whiteSpace:"nowrap",textAlign:"left"}}>
                <span style={{width:20,height:20,borderRadius:"50%",background:step===s.n?C.red:C.brd,color:step===s.n?"white":C.dim,fontSize:10,fontWeight:700,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>{s.n}</span>
                <span style={{color:step===s.n?C.red:C.mut,fontSize:13,fontWeight:step===s.n?600:400,overflow:"hidden",textOverflow:"ellipsis",fontFamily:step===s.n?PF:SF,fontStyle:step===s.n?"italic":"normal"}}>{s.label}</span>
              </button>
            ))}
          </div>
        </nav>

        <main className="main" style={{flex:1,padding:"24px 28px",maxWidth:840,margin:"0 auto",minWidth:0}}>
          {step>1 && (
            <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:20,flexWrap:"wrap"}}>
              <span style={{background:C.rBg,border:`1px solid ${C.brd}`,color:C.red,borderRadius:20,padding:"4px 13px",fontSize:11,fontWeight:600,fontFamily:SF}}>Etapa {step} de {STEPS.length}</span>
              <span style={{color:C.dim,fontSize:13}}>—</span>
              <span style={{color:C.mut,fontSize:14,fontFamily:PF,fontStyle:"italic"}}>{STEPS[step-1].label}</span>
            </div>
          )}
          <div key={step} style={{animation:"fs 0.32s ease"}}>{stepContent()}</div>
          {step>1 && (
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginTop:28,gap:12}}>
              <button onClick={()=>setStep(s=>Math.max(1,s-1))} style={{background:"transparent",border:`1px solid ${C.brd}`,borderRadius:8,color:C.mut,padding:"10px 20px",fontSize:13,cursor:"pointer",fontFamily:SF}}>Anterior</button>
              <div style={{display:"flex",alignItems:"center",gap:5}}>
                {STEPS.map(s => <div key={s.n} onClick={()=>setStep(s.n)} style={{width:step===s.n?14:5,height:4,borderRadius:10,background:step===s.n?C.red:step>s.n?C.rose:C.brd,cursor:"pointer",transition:"all 0.3s"}}/>)}
              </div>
              {step<STEPS.length
                ? <button onClick={()=>setStep(s=>s+1)} style={{background:C.red,border:"none",borderRadius:8,color:"white",padding:"10px 24px",fontSize:13,fontWeight:600,cursor:"pointer",fontFamily:SF,boxShadow:"0 3px 12px rgba(122,16,16,0.22)"}}>Próxima etapa</button>
                : <button onClick={handleSubmit} style={{background:C.red,border:"none",borderRadius:8,color:"white",padding:"10px 20px",fontSize:13,fontWeight:600,cursor:"pointer",fontFamily:SF}}>Enviar →</button>
              }
            </div>
          )}
        </main>
      </div>

      {step>1 && embedUrl && (
        <div style={{position:"fixed",bottom:0,left:0,right:0,height:isSpotify?82:80,zIndex:150,borderTop:`1px solid ${C.brd}`,background:C.card,boxShadow:"0 -4px 20px rgba(122,16,16,0.08)"}}>
          <iframe src={embedUrl} width="100%" height={isSpotify?82:80} frameBorder="0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" style={{display:"block"}}/>
        </div>
      )}
    </div>
  );
}