// 다듬이 랜딩 스크립트
// 내려받기 주소는 여기 한 곳만 바꾸면 된다 (배포할 곳이 정해지면 GitHub Releases 주소 등으로).
// 파일 이름을 버전 없이 고정해 두어서, 새 버전은 GitHub 릴리스에 같은 이름으로 올리기만 하면 된다.
const DADEUMI = {
  version: "0.3.4",
  date: "2026년 12월 18일",
  mac: "https://github.com/maduck1006-tech/dadeumi/releases/latest/download/Dadeumi-Mac.zip",
  win: "https://github.com/maduck1006-tech/dadeumi/releases/latest/download/Dadeumi-Windows.zip",
  manual: "https://github.com/maduck1006-tech/dadeumi/releases/latest/download/Dadeumi-Manual.pdf",
};

// 직접 보기 예시. 결과 문장은 실제 다듬이(0.3.4)로 돌려 본 결과를 옮겼다.
// 꽁트 대본. 각 장면은 A(쓰기 전)와 B(쓴 후)를 나란히 동시에 보여 준다.
// 왜 동시에: 같은 상황에서 글만 바뀌면 반응이 어떻게 달라지는지 한눈에 비교되게.
// 내 메시지의 B는 실제 다듬이 0.3.4 결과 그대로. 상대 반응·속마음은 꽁트용 대사.
const DEMOS = [
  { chip: "🏖️ 연차 말 꺼내기", sit: "연차 쓴다는 한 마디가 왜 이렇게 어려울까요", sub: "\"쓸게요\"는 너무 당당하고, \"써도 될까요\"는 너무 쭈굴하고",
    key: ["option", "1"], room: "카카오톡 · 팀장님", me: "blue", other: "orange", who: "팀장님",
    a: { msg: "팀장님 다음주 금욜 연차좀 쓸게요 일이 좀 생겨서요", face: "nervous", fx: "💦", think: "쓸게요…? 너무 당당한가?", oface: "grumpy", says: "음… 갑자기요?" },
    b: { msg: "팀장님, 다음 주 금요일에 개인적인 일이 생겨 연차를 사용하고자 합니다. 부디 양해 부탁드리겠습니다.", face: "happy", fx: "✨", think: "휴, 이 정도면 됐다", oface: "happy", says: "네~ 푹 쉬고 오세요 👍" } },
  { chip: "😱 보내고 보인 오타", sit: "꼭 보내고 나서야 보이는 '드릴께요'", sub: "팀장님 단톡이면 '삭제'도 못 누릅니다",
    key: ["option", "M"], room: "카카오톡 · 기획팀 (5)", me: "pink", other: "orange", who: "팀장님",
    a: { msg: "넵 확인했습니다 낼 오전중으로 수정해서 보내드릴께요 혹시 다른 수정사항 있으시면 말씀해주세여", face: "shock", fx: "😱", think: "드릴께요…? 읽음 4…", oface: "grumpy", says: "…네 (맞춤법은 좀…)" },
    b: { msg: "넵 확인했습니다. 내일 오전 중으로 수정해서 보내드릴게요. 혹시 다른 수정 사항 있으시면 말씀해 주세요.", face: "happy", fx: "✨", think: "보내기 전에 고쳤다", oface: "happy", says: "네 좋습니다, 기다릴게요 👍" } },
  { chip: "🙅 부탁 거절하기", sit: "거절은 해야 하는데, 사이는 나빠지기 싫을 때", sub: "썼다 지웠다만 20분째",
    key: ["option", "6"], room: "Slack · 옆 팀 동료", me: "yellow", other: "purple", who: "옆 팀 지수님",
    a: { msg: "죄송한데 이번주는 제 일도 밀려서 그거 못 도와드릴것 같아요", face: "nervous", fx: "💦", think: "서운해하면 어떡하지…", oface: "shock", says: "아… 넵 알겠습니다 😢" },
    b: { msg: "항상 먼저 손 내밀어 주시고 협조해 주셔서 진심으로 감사드립니다. 저도 꼭 힘을 보태드리고 싶은 마음이지만, 부끄럽게도 이번 주는 제 업무가 많이 밀려 있어 온전히 집중해 도와드리기가 어려울 것 같습니다. 혹시 다음 주에 여유를 두고 함께 살펴보면 어떨까요?", face: "happy", fx: "😌", think: "거절했는데 사이가 더 좋아짐", oface: "happy", says: "바쁘신데 마음 써 주셔서 감사해요! 다음 주에 봬요 😊" } },
  { chip: "💬 답장 뭐라 하지", sit: "읽은 지 10분째, 답장을 못 보내고 있어요", sub: "날짜 하나 말하는 건데 말투가 신경 쓰입니다",
    key: ["option", "3"], intent: "💬 화요일 3시 가능", room: "카카오톡 · 민지 팀장", me: "blue", other: "pink", who: "민지 팀장",
    a: { msg: "화요일 3시…요…? 아니 3시 괜찮…", face: "nervous", fx: "⌛", think: "뭐라고 쓰지… 벌써 10분째", oface: "grumpy", says: "혹시 확인하셨나요?" },
    b: { msg: "민지 팀장님, 일정 확인해 주셔서 감사해요! 확인해 보니 화요일 오후 3시가 가장 좋을 것 같습니다. 이때로 진행해 주시면 감사하겠습니다!", face: "happy", fx: "✨", think: "한 줄 적었는데 답장 끝", oface: "happy", says: "좋아요! 화요일 3시로 잡을게요 🙌" } },
  { chip: "🚬 아파트 단톡 민원", sit: "엘리베이터 담배 냄새, 단톡에 쓰려니 손이 떨려요", sub: "할 말은 해야 하는데 싸움은 나기 싫고",
    key: ["option", "6"], room: "카카오톡 · 101동 입주민 (86)", me: "cream", other: "orange", who: "1203호",
    a: { msg: "아파트 엘리베이터에 담배냄새 너무 심해요 제발 집안에서 피우지 마세요", face: "nervous", fx: "💦", think: "단톡 싸움 나면 어떡해…", oface: "grumpy", says: "💢 누가 피운다고 그래요? 증거 있어요?" },
    b: { msg: "늘 쾌적하고 살기 좋은 아파트를 위해 배려해 주셔서 진심으로 감사드립니다. 우리 모두와 이웃들의 건강하고 상쾌한 공간을 위해, 집 안에서의 흡연을 조금만 양해하고 삼가 주실 수 있을까요? 함께해 주신다면 엘리베이터 공기가 한결 맑아져 모두가 더욱 기분 좋게 생활할 수 있을 것 같습니다.", face: "happy", fx: "🌿", think: "할 말 다 했는데 평화로움", oface: "happy", says: "저희 집도 더 조심할게요 🙏" } },
  { chip: "🙇 실수 사과하기", sit: "파일을 잘못 보냈어요. 사과는 짧고 깔끔하게", sub: "'아 제가'로 시작하면 왠지 가벼워 보여서",
    key: ["option", "1"], room: "메일 · 거래처 박 과장님", me: "purple", other: "blue", who: "박 과장님",
    a: { msg: "아 제가 파일을 잘못 보냈네요 죄송해요 다시 보낼게요", face: "dizzy", fx: "🫠", think: "아 제가…라니 너무 가볍잖아", oface: "grumpy", says: "🤨 네…" },
    b: { msg: "죄송합니다. 파일을 잘못 보내어 다시 발송해 드리겠습니다.", face: "happy", fx: "👌", think: "실수했어도 프로답게", oface: "happy", says: "네, 확인했습니다. 감사합니다 🙂" } },
  { chip: "🌐 영어 메일 한 줄", sit: "영어 한 줄 쓰는데 번역기만 세 번 돌렸어요", sub: "문법보다 '이렇게 말해도 되나'가 더 걱정",
    key: ["option", "4"], room: "Slack · Global team", me: "yellow", other: "blue", who: "Alex",
    a: { msg: "다음 주 화요일 미팅 가능하신가요? 자료는 미리 공유드릴게요.", face: "dizzy", fx: "🌀", think: "available…? possible…? 뭐가 맞지", oface: "shock", says: "Sorry, I can't read Korean 😅" },
    b: { msg: "Are you available for a meeting next Tuesday? I will share the materials in advance.", face: "happy", fx: "😎", think: "영어 메일 3초 컷", oface: "happy", says: "Sure, Tuesday works for me! 👍" } },
  { chip: "🥰 칭찬 부풀리기", sit: "진심인데 '잘하셨어요'밖에 안 나올 때", sub: "마음은 기립 박수인데 손가락은 담백합니다",
    key: ["option", "8"], room: "카카오톡 · 선배", me: "pink", other: "cream", who: "선배",
    a: { msg: "선배 오늘 발표 진짜 잘하셨어요", face: "nervous", fx: "😶", think: "진심인데… 너무 밋밋한가", oface: "grumpy", says: "ㅇㅇ 고마워" },
    b: { msg: "선배 오늘 발표 진짜 무슨 일이에요, 마이크 잡으시는 순간부터 강의실 공기 자체가 고급 학술 포럼으로 바뀌는 줄 알고 저 진짜 심장 부여잡았잖아요ㅠㅠ 목소리 톤부터 전달력까지 너무 완벽해서 듣는 내내 제 귀가 호강하다 못해 녹아내리는 줄 알았어요! 오늘 선배 발표 덕분에 제 하루 피로가 싹 날아가고 시력까지 절로 좋아진 기분이에요 진짜 최고셨어요!", face: "happy", fx: "🥰", think: "선배 하루를 내가 살렸다", oface: "happy", says: "ㅋㅋㅋㅋ 너 때문에 하루 종일 웃는다 🥹" } },
];

// 기본 유형 10개 (앱의 기본 유형과 같은 순서·단축키)
const TYPES = [
  ["✍️", "맞춤법·띄어쓰기", "말투는 그대로, 틀린 곳만", "M"],
  ["🙇", "정중체", "상사·거래처에 보낼 존댓말로", "1"],
  ["✂️", "간결하게", "군더더기를 덜어 짧게", "2"],
  ["💬", "답장 쓰기", "대화를 읽고 답장 초안", "3"],
  ["🌐", "영어로 번역", "격식을 살려 자연스럽게", "4"],
  ["📝", "요약하기", "핵심만 3줄로", "5"],
  ["🤗", "데일 카네기", "기분 좋게 받아들이는 말로", "6"],
  ["😊", "친근하게", "부드럽고 친근하게", "7"],
  ["🥰", "주접체", "칭찬은 주접 멘트로 부풀리기", "8"],
  ["😎", "MZ체", "요즘 20대 메신저 말투로", "9"],
];

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
// 휴대폰에서는 설치할 수 없으니, 받기 대신 "컴퓨터에서 열기" 안내를 보여 준다.
const isPhone = /Android|iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && /Mac/.test(navigator.platform));

// 상단 줄: 스크롤하면 흰 바탕
addEventListener("scroll", () => $(".nav").classList.toggle("solid", scrollY > 40), { passive: true });

// 유형 목록
$("#types").innerHTML = TYPES.map(([ic, name, desc, k]) =>
  `<li><span class="ic">${ic}</span><b>${name}</b><small>${desc}</small><kbd>${isMac ? "option" : "Alt"} + ${k}</kbd></li>`).join("");

// 자주 묻는 질문 펼치기
$$(".faq button").forEach(b => b.addEventListener("click", () => b.parentElement.classList.toggle("open")));

// 다운로드
const modal = $("#modal");
const ver = `버전 ${DADEUMI.version} · ${DADEUMI.date}`;
$("#ver").textContent = `${ver} · 무료`;
$("#sheet-ver").textContent = ver;
$$("[data-manual]").forEach(a => { a.href = DADEUMI.manual; a.target = "_blank"; });
$$(".dl").forEach(a => { a.href = DADEUMI[a.dataset.file]; a.setAttribute("download", ""); });
function openDownload() {
  // 내 컴퓨터에 맞는 쪽을 위에
  const [mac, win] = $$(".dl");
  if (!isMac && mac.previousElementSibling !== win) mac.parentNode.insertBefore(win, mac);
  // 휴대폰: 앱은 컴퓨터용이라 주소 복사를 먼저 보여 준다
  const note = $("#phone-note");
  if (isPhone) {
    note.hidden = false;
    $("#copy-link").onclick = async () => {
      try { await navigator.clipboard.writeText(location.href.split("#")[0]); $("#copy-link").textContent = "복사했어요 ✓"; }
      catch { $("#copy-link").textContent = location.href.split("#")[0]; }
    };
  }
  modal.hidden = false;
}
$$("[data-download]").forEach(b => b.addEventListener("click", () => {
  const os = b.dataset.download;
  if (os && !isPhone) { location.href = DADEUMI[os]; return; }
  openDownload();
}));
modal.addEventListener("click", e => { if (e.target === modal || e.target.closest(".x")) modal.hidden = true; });
addEventListener("keydown", e => { if (e.key === "Escape") modal.hidden = true; });

// 꽁트 재생
const skit = $("#skit"), chips = $("#chips");
chips.innerHTML = DEMOS.map((d, i) => `<button data-i="${i}">${d.chip.replace(/^(\S+)/, '<span>$1</span>')}</button>`).join("");
let run = 0, auto = true;
const sleep = ms => new Promise(r => setTimeout(r, ms));
function esc(s) { return s.replace(/[&<>]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c]); }
const MODK = k => isMac ? k : k.replace("option", "Alt");

function fill(scene, d, side) {
  const p = d[side], el = $(`.scene.${side}`, skit);
  $(".room-name", el).textContent = d.room;
  $(".say.me .bub", el).textContent = p.msg;
  $(".say.other .bub", el).textContent = p.says;
  $(".say.other .who", el).textContent = d.who;
  $(".av", el).src = `img/k/${d.other}-${p.oface}.png`;
  $(".face", el).src = `img/k/${d.me}-${p.face}.png`;
  $(".fx", el).textContent = p.fx;
  $(".think", el).textContent = p.think;
  $$(".say, .actor", el).forEach(x => x.classList.remove("show"));
  return el;
}

async function play(i) {
  const token = ++run, d = DEMOS[i];
  $$("button", chips).forEach((b, j) => b.classList.toggle("on", j === i));
  $("#sit-title").textContent = d.sit; $("#sit-sub").textContent = d.sub;
  $("#chip-note").textContent = "";
  skit.classList.remove("go");
  const A = fill(skit, d, "a"), B = fill(skit, d, "b");
  $(".mid-keys", skit).innerHTML = d.key.map(k => `<kbd>${MODK(k)}</kbd>`).join("<span>+</span>");
  $(".intent", skit).textContent = d.intent || "";
  const step = async (ms, fn) => { await sleep(ms); if (token !== run) throw 0; fn(); };
  try {
    // A와 B를 같은 박자로 나란히: 내 메시지 → 속마음 → 상대 반응
    await step(250, () => { $(".say.me", A).classList.add("show"); $(".say.me", B).classList.add("show"); });
    await step(500, () => skit.classList.add("go"));
    await step(500, () => { $(".actor", A).classList.add("show"); $(".actor", B).classList.add("show"); });
    await step(900, () => { $(".say.other", A).classList.add("show"); $(".say.other", B).classList.add("show"); });
    await step(Math.min(9000, 4500 + d.b.msg.length * 25), () => { if (auto) play((i + 1) % DEMOS.length); });
  } catch {}
}
chips.addEventListener("click", e => { const b = e.target.closest("button"); if (b) play(+b.dataset.i); });
new IntersectionObserver((en, o) => { if (en[0].isIntersecting) { play(0); o.disconnect(); } }, { threshold: .25 }).observe(skit);

// ── 직접 해 보기 ──
// 왜 미리 돌린 결과: 사이트에서 AI를 부르려면 서버와 키가 필요하다. 키를 웹에 두면 누구나 가져가 쓸 수 있어서,
// 실제 다듬이로 뽑아 둔 결과(samples.js)를 보여 준다. 예시가 아닌 글을 쓰면 솔직하게 "앱에서 해 보세요"라고 안내한다.
const TRY = [
  { id: "spelling", e: "✍️", name: "맞춤법", k: "M" },
  { id: "polite", e: "🙇", name: "정중체", k: "1" },
  { id: "concise", e: "✂️", name: "간결", k: "2" },
  { id: "english", e: "🌐", name: "영어", k: "4" },
  { id: "carnegie", e: "🤗", name: "카네기", k: "6" },
  { id: "jujeop", e: "🥰", name: "주접체", k: "8" },
  { id: "mz", e: "😎", name: "MZ체", k: "9" },
];
const MOD = isMac ? "option" : "Alt";
$$(".mod").forEach(k => k.textContent = MOD);
const tText = $("#try-text"), tBar = $("#try-bar"), tMsg = $("#try-msg"), tBuddy = $("#try-buddy"), tTabs = $("#try-tabs"), tKeys = $("#try-keys");
let tSample = 0, tUndo = [], tBusy = false, tUsed = new Set();
const norm = s => s.replace(/\s+/g, " ").trim();

tTabs.innerHTML = SAMPLES.map((s, i) => `<button data-i="${i}">${s.name}</button>`).join("");
tKeys.innerHTML = TRY.map(t => `<button data-id="${t.id}" title="${MOD} + ${t.k}"><span class="e">${t.e}</span>${t.name}<kbd>${t.k}</kbd></button>`).join("");
tBar.innerHTML = TRY.map(t => `<button data-id="${t.id}" title="${t.name} (${MOD} + ${t.k})">${t.e}</button>`).join("");

function tLoad(i) {
  tSample = i; tUndo = [];
  tText.textContent = SAMPLES[i].text;
  $$("button", tTabs).forEach((b, j) => b.classList.toggle("on", j === i));
  $$("button", tKeys).forEach(b => b.classList.remove("on"));
  tMsg.innerHTML = isTouch() ? "아래 버튼을 눌러 보세요. 같은 글이 말투마다 어떻게 바뀌는지 볼 수 있어요."
    : "드래그하면 글 위에 버튼 줄이 뜹니다. 아래 버튼을 눌러도 됩니다.";
  tBar.classList.remove("show");
}
function isTouch() { return matchMedia("(hover: none)").matches; }

// 지금 글이 예시(원문이나 그 결과)인지. 아니면 직접 쓴 글이라 미리 준비한 결과가 없다.
function tKnown() {
  const cur = norm(tText.textContent), s = SAMPLES[tSample];
  return cur === norm(s.text) || Object.values(s.r).some(r => norm(r) === cur);
}

async function tApply(id) {
  if (tBusy) return;
  const t = TRY.find(x => x.id === id);
  tBar.classList.remove("show");
  if (!tKnown()) {
    tMsg.innerHTML = `체험에서는 예시 문장만 바꿀 수 있어요. 내 글은 다듬이를 받아서 해 보세요. <button data-download>무료로 받기</button> · <button id="try-reset">예시로 돌아가기</button>`;
    $("#try-reset").onclick = () => tLoad(tSample);
    $("[data-download]", tMsg).onclick = () => openDownload();
    return;
  }
  tBusy = true;
  const before = tText.innerHTML;
  tUndo.push(before);
  $$("button", tKeys).forEach(b => b.classList.toggle("on", b.dataset.id === id));
  tBuddy.src = "img/b-green-work.png"; tBuddy.classList.add("work");
  tMsg.textContent = `다듬이가 ${t.e} ${t.name} 유형으로 고치는 중…`;
  await sleep(650);
  const out = SAMPLES[tSample].r[id];
  tText.blur();
  for (let i = 1; i <= out.length; i += 2) {
    tText.innerHTML = `<ins>${esc(out.slice(0, i))}</ins>`;
    await sleep(12);
  }
  tText.innerHTML = `<ins>${esc(out)}</ins>`;
  tBuddy.classList.remove("work"); tBuddy.src = "img/b-green-done.png";
  setTimeout(() => { if (!tBusy) tBuddy.src = "img/b-green-idle.png"; }, 1600);
  tUsed.add(id);
  tMsg.innerHTML = isTouch() ? "다른 버튼도 눌러 보세요. 앱에서는 카톡·메일·노션 어디서든 이렇게 바뀝니다."
    : `원래대로 돌리려면 <kbd>${MOD}</kbd> + <kbd>Z</kbd>. 앱에서는 카톡·메일·노션 어디서든 이렇게 바뀝니다.`;
  if (tUsed.size >= 3) tMsg.innerHTML += ` <button data-download>무료로 받기 →</button>`;
  const dl = $("[data-download]", tMsg); if (dl) dl.onclick = () => openDownload();
  tBusy = false;
}
function tUndoLast() {
  if (!tUndo.length || tBusy) return;
  tText.innerHTML = tUndo.pop();
  $$("button", tKeys).forEach(b => b.classList.remove("on"));
  tMsg.textContent = "원래 글로 돌아왔어요.";
}

tTabs.addEventListener("click", e => { const b = e.target.closest("button"); if (b) tLoad(+b.dataset.i); });
tKeys.addEventListener("click", e => { const b = e.target.closest("button"); if (b) tApply(b.dataset.id); });
tBar.addEventListener("mousedown", e => e.preventDefault()); // 누를 때 선택이 풀리지 않게
tBar.addEventListener("click", e => { const b = e.target.closest("button"); if (b) tApply(b.dataset.id); });

// 드래그하면 앱처럼 글 바로 위에 버튼 줄
document.addEventListener("selectionchange", () => {
  const sel = getSelection();
  if (!sel.rangeCount || sel.isCollapsed || !tText.contains(sel.anchorNode) || tBusy) { tBar.classList.remove("show"); return; }
  const r = sel.getRangeAt(0).getBoundingClientRect(), box = tText.parentElement.getBoundingClientRect();
  const w = tBar.offsetWidth || 260;
  tBar.style.left = Math.max(6, Math.min(r.left - box.left, box.width - w - 6)) + "px";
  tBar.style.top = (r.top - box.top - 46) + "px";
  tBar.classList.add("show");
});

// 진짜 단축키: option(Alt) + M, 1, 2, 4, 6, 8, 9 / option + Z 되돌리기
addEventListener("keydown", e => {
  if (!e.altKey || e.metaKey || e.ctrlKey) return;
  const hero = $("#try").getBoundingClientRect();
  if (hero.bottom < 0 || hero.top > innerHeight) return; // 체험 상자가 보일 때만
  const code = e.code.replace(/^(Key|Digit)/, "");
  if (code === "Z") { e.preventDefault(); tUndoLast(); return; }
  const t = TRY.find(x => x.k === code);
  if (t) { e.preventDefault(); tApply(t.id); }
});
tText.addEventListener("input", () => {
  if (!tKnown()) tMsg.innerHTML = `직접 쓴 글은 체험에서 바뀌지 않아요. <button id="try-reset">예시로 돌아가기</button>`, $("#try-reset").onclick = () => tLoad(tSample);
});
tLoad(0);

// ── 이렇게 씁니다: 스크롤 진행도(0~1)에 따라 장면을 정한다 ──
// 0~.18 커서가 글 앞으로 · .18~.4 드래그 · .4~.56 option+M · .56~.82 다듬이가 탕탕(구김이 펴짐) · .82~1 바뀐 글
(() => {
  const sec = $("#howto"); if (!sec) return;
  const BEFORE = "팀장님 내일 회의 몇시에 하는지 여쭤봐도 될까여? 자료는 낼까지 보내드릴께요";
  const AFTER = "팀장님, 내일 회의 몇 시에 하는지 여쭤봐도 될까요? 자료는 내일까지 보내드릴게요."; // 실제 다듬이 결과
  const text = $("#ht-text"), stage = $("#ht-stage"), cur = $("#ht-cur"), dd = $("#ht-dd"), bang = $("#ht-bang"), map = $("#crumple-map");
  const steps = $$("#ht-steps li");
  const mod = isMac ? "option" : "Alt";
  // 키보드 (option과 M만 글자를 진하게)
  const rows = [["Q","W","E","R","T","Y","U","I","O","P"],["A","S","D","F","G","H","J","K","L"],["Z","X","C","V","B","N","M"],
    [["fn"],["control","w2"],[mod,"w2 hot","opt"],[isMac ? "command" : "Win","w2"],["","sp"],[isMac ? "command" : "Alt","w2"]]];
  $("#ht-kb").innerHTML = rows.map(r => `<div class="row">${r.map(k => Array.isArray(k)
    ? `<span class="${k[1] || ""}" ${k[2] ? 'data-k="opt"' : ""}>${k[0]}</span>`
    : `<span class="${k === "M" ? "hot" : ""}" ${k === "M" ? 'data-k="m"' : ""}>${k}</span>`).join("")}</div>`).join("");
  const kOpt = $('[data-k="opt"]'), kM = $('[data-k="m"]');
  const chars = () => $$(".c", text);
  const setBefore = () => { text.className = ""; text.innerHTML = [...BEFORE].map(c => `<span class="c">${esc(c)}</span>`).join(""); };
  let mode = "";
  const lerp = (a, b, t) => a + (b - a) * Math.max(0, Math.min(1, t));
  const seg = (p, a, b) => Math.max(0, Math.min(1, (p - a) / (b - a)));

  function frame() {
    const r = sec.getBoundingClientRect();
    const p = Math.max(0, Math.min(1, -r.top / (r.height - innerHeight)));
    const step = p < .4 ? 0 : p < .56 ? 1 : p < .82 ? 2 : 3;
    steps.forEach((li, i) => { li.classList.toggle("on", i === step); li.classList.toggle("past", i < step); });

    if (p < .82 && mode !== "before") { setBefore(); mode = "before"; }
    if (p >= .82 && mode !== "after") { text.className = "after"; text.innerHTML = `<span>${esc(AFTER)}</span>`; mode = "after"; }

    // 구김: 처음엔 구겨져 있다가 탕탕 맞을 때마다 펴진다
    const hitP = seg(p, .6, .8), hits = Math.floor(hitP * 3 + .001);
    const crumple = p >= .82 ? 0 : 7 * (1 - Math.min(hits, 3) / 3);
    map.setAttribute("scale", crumple.toFixed(2));
    text.style.filter = crumple > 0.1 ? "url(#crumple)" : "none";
    text.style.transform = p >= .82 ? "none" : `rotate(${(-1.2 * crumple / 7).toFixed(2)}deg)`;

    // 커서 + 드래그
    const cs = chars(), sr = stage.getBoundingClientRect();
    const n = mode === "before" ? Math.round(seg(p, .18, .4) * cs.length) : 0;
    cs.forEach((c, i) => c.classList.toggle("sel", i < n));
    if (cs.length) {
      const first = cs[0].getBoundingClientRect(), target = cs[Math.max(0, n - 1)].getBoundingClientRect();
      let x, y;
      if (p < .18) { const t = seg(p, .02, .18); x = lerp(sr.width * .85, first.left - sr.left - 2, t); y = lerp(sr.height * .15, first.top - sr.top + 4, t); }
      else { x = (n ? target.right : first.left) - sr.left - 2; y = (n ? target.top : first.top) - sr.top + 4; }
      cur.style.transform = `translate(${x}px, ${y}px)`;
    }
    cur.style.opacity = p < .5 ? 1 : 0;

    // 키 누르기
    kOpt.classList.toggle("down", p > .43 && p < .6);
    kM.classList.toggle("down", p > .48 && p < .6);

    // 다듬이 등장 → 탕탕 → 기뻐하기
    if (p < .54) { dd.style.opacity = 0; }
    else {
      const fly = seg(p, .54, .6);
      dd.style.opacity = 1;
      dd.src = p >= .82 ? "img/k/green-happy.png" : "img/k/green-work.png";
      const frac = (hitP * 3) % 1;
      const swing = p >= .6 && p < .8 ? Math.sin(Math.PI * frac) : 0;
      dd.style.transform = `translate(${lerp(160, 0, fly)}px, ${lerp(-120, 0, fly) + swing * 18}px) rotate(${(-28 * swing).toFixed(1)}deg)`;
      bang.classList.toggle("on", p >= .6 && p < .8 && frac > .35 && frac < .75);
    }
  }
  setBefore(); mode = "before";
  let raf = 0;
  addEventListener("scroll", () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; frame(); }); }, { passive: true });
  addEventListener("resize", frame);
  frame();
})();
