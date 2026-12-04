/* Funções compartilhadas da agenda (página pública e painel) */
(function(){
  var CFG = window.AGENDA_CONFIG || {};
  var DIAS = ["domingo","segunda","terça","quarta","quinta","sexta","sábado"];
  var DIAS_C = ["dom","seg","ter","qua","qui","sex","sáb"];
  var MESES = ["janeiro","fevereiro","março","abril","maio","junho","julho","agosto","setembro","outubro","novembro","dezembro"];
  var MESES_C = ["jan","fev","mar","abr","mai","jun","jul","ago","set","out","nov","dez"];

  function partes(iso){ var p = String(iso).split("-"); return { y:+p[0], m:+p[1], d:+p[2], w:new Date(Date.UTC(+p[0], +p[1]-1, +p[2])).getUTCDay() }; }
  function pad(n){ return (n < 10 ? "0" : "") + n; }

  window.Agenda = {
    url: String(CFG.apiUrl || "").trim(),
    whatsapp: CFG.whatsapp || "5511993828372",

    /* Chama o back-end. Sempre resolve com { ok, ... } ou { ok:false, erro } */
    chamar: function(acao, dados){
      var url = this.url;
      if (!url) return Promise.resolve({ ok:false, erro:"A agenda ainda não está ligada ao sistema." });
      var corpo = JSON.stringify(Object.assign({ acao: acao }, dados || {}));
      var ctrl = window.AbortController ? new AbortController() : null;
      var timer = ctrl ? setTimeout(function(){ ctrl.abort(); }, 30000) : null;
      /* text/plain evita a verificação extra (CORS) que o Apps Script não aceita */
      return fetch(url, { method:"POST", headers:{ "Content-Type":"text/plain;charset=utf-8" }, body:corpo, redirect:"follow", signal: ctrl ? ctrl.signal : undefined })
        .then(function(r){ return r.json(); })
        .then(function(j){ return j && typeof j === "object" ? j : { ok:false, erro:"Resposta inesperada." }; })
        .catch(function(){ return { ok:false, erro:"Não foi possível falar com a agenda agora. Verifique a sua internet e tente de novo." }; })
        .finally(function(){ if (timer) clearTimeout(timer); });
    },

    /* "2026-12-09" -> "quarta, 9 de dezembro" */
    dataLonga: function(iso){ var p = partes(iso); return DIAS[p.w] + ", " + p.d + " de " + MESES[p.m-1]; },
    dataCurta: function(iso){ var p = partes(iso); return pad(p.d) + "/" + pad(p.m); },
    diaSemanaCurto: function(iso){ return DIAS_C[partes(iso).w]; },
    mesCurto: function(iso){ return MESES_C[partes(iso).m-1]; },
    dia: function(iso){ return partes(iso).d; },

    /* Link "adicionar ao Google Agenda" (horário de Brasília = UTC-3) */
    linkCalendario: function(ag, meet){
      var p = partes(ag.data), h = ag.hora.split(":");
      var ini = Date.UTC(p.y, p.m-1, p.d, +h[0] + 3, +h[1]);
      var fim = ini + (ag.duracao || 30) * 60000;
      function f(ms){ return new Date(ms).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, ""); }
      var det = "Reunião com Gabriel Maia Araújo (GMA Soluções Digitais).\nCódigo do agendamento: " + ag.codigo + (meet ? "\nGoogle Meet: " + meet : "");
      return "https://calendar.google.com/calendar/render?action=TEMPLATE&text=" + encodeURIComponent("Reunião com Gabriel Maia · GMA Soluções Digitais") +
        "&dates=" + f(ini) + "/" + f(fim) + "&details=" + encodeURIComponent(det) + (meet ? "&location=" + encodeURIComponent(meet) : "");
    },

    linkWhats: function(texto){ return "https://wa.me/" + this.whatsapp + (texto ? "?text=" + encodeURIComponent(texto) : ""); },

    esc: function(s){ return String(s == null ? "" : s).replace(/[&<>"']/g, function(c){ return { "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]; }); }
  };
})();
