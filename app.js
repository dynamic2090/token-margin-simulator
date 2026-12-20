(() => {
  'use strict';

  const $ = selector => document.querySelector(selector);
  const $$ = selector => [...document.querySelectorAll(selector)];
  const svgNS = 'http://www.w3.org/2000/svg';
  // Static copy and messages share the same English source keys. Model names,
  // numbers, JSON properties and the share-link schema never pass through here.
  const languageKey = 'tokenmargin:language';
  let language = 'en';
  const translations = new Map([
    ['Resources','자료','リソース'],
    ['Language','언어 선택','言語の選択'],
    ['Free Starter Kit →','무료 스타터 키트 →','無料スターターキット →'],
    ['Agency edition — $129 →','에이전시 에디션 — $129 →','エージェンシー版 — $129 →'],
    ['Get the Excel Pricing Model — $79 →','엑셀 가격 모델 받기 — $79 →','Excel 価格モデルを入手 — $79 →'],
    ['Toggle dark mode','다크 모드 전환','ダークモードの切り替え'],
    ['Dark mode','다크 모드','ダークモード'],
    ['AI API Cost & SaaS Margin Simulator','AI API 원가 및 SaaS 마진 계산기','AI API コスト・SaaS 利益率シミュレーター'],
    ['Compare model costs and see how much you keep from each subscription.','모델별 API 비용을 비교하고 구독자 한 명당 얼마가 남는지 확인하세요.','モデル別の費用を比較して、契約者1人あたりの利益を確認できます。'],
    ['Load JSON','JSON 열기','JSON 読み込み'],
    ['Save as JSON','JSON 저장','JSON 保存'],
    ['Copy share link','공유 링크 복사','共有リンクをコピー'],
    ['Scenario inputs','시나리오 설정','シナリオ設定'],
    ['Reset','초기화','リセット'],
    ['Reset scenario inputs','입력값 초기화','入力値をリセット'],
    ['Monthly active users','월간 활성 사용자 수','月間アクティブユーザー数'],
    ['Requests per user / day','사용자당 하루 요청 수','1人あたりのリクエスト数 / 日'],
    ['Input tokens / request','요청당 평균 입력 토큰','平均入力トークン数 / 回'],
    ['Output tokens / request','요청당 평균 출력 토큰','平均出力トークン数 / 回'],
    ['Prompt cache hit rate','프롬프트 캐시 적중률','プロンプトのキャッシュヒット率'],
    ['Monthly price / user','사용자당 월 구독료','1人あたりの月額料金'],
    ['Payment processing fee','결제 수수료율','決済手数料率'],
    ['30-day month','월 30일 기준','1か月30日換算'],
    ['Saved locally','기기에 자동 저장','端末に保存済み'],
    ['Session only','현재 세션만 유지','セッション中のみ'],
    ['Monthly net margin','월 순마진','月間純利益'],
    ['How net margin is calculated','순마진 계산 방식','純利益の計算方法'],
    ['Selected model','선택한 모델','選択中のモデル'],
    ['Monthly revenue','월 매출','月間売上'],
    ['Monthly API cost','월 API 원가','月間 API 費用'],
    ['Net margin / user','사용자당 순마진','純利益 / 人'],
    ['Edit prices','단가 수정','単価を編集'],
    ['Monthly API costs in dollars. Select a model to see its margin.','월 API 원가(달러). 모델을 선택하면 순마진을 볼 수 있습니다.','月間 API 費用（ドル）。モデルを選択すると純利益が表示されます。'],
    ['Lowest','최저가','最安'],
    ['View {0} margins','{0} 마진 보기','{0} の利益を表示'],
    ['Show fewer models','모델 목록 접기','表示を減らす'],
    ['Show all {0} models','모델 {0}개 모두 보기','全{0}モデルを表示'],
    ['Model comparison','모델별 비교','モデル比較'],
    ['Add model','모델 추가','モデルを追加'],
    ['Sort by','정렬 기준','並び替え'],
    ['Model','모델','モデル'],
    ['API cost / user','사용자당 API 원가','API 費用 / 人'],
    ['Net margin %','순마진율','純利益率'],
    ['Break-even users','손익분기 유료 사용자 수','損益分岐人数'],
    ['Revenue assumes every active user pays. Break-even users are the paying users needed to cover this API bill after fees, keeping total usage fixed. A count above your active users means the plan loses money even if everyone pays.','모든 활성 사용자가 결제한다고 가정합니다. 손익분기 유료 사용자 수는 현재 사용량을 유지하면서 결제 수수료를 뺀 구독료로 월 API 원가를 충당하는 데 필요한 인원입니다. 이 수가 활성 사용자 수보다 크면 모두 결제해도 적자입니다.','売上は全員が有料ユーザーと仮定して計算します。損益分岐に必要な人数は、現在の利用量を固定し、決済手数料を引いた月額料金で API 費用をまかなえる最少人数です。アクティブユーザー数を超える場合、全員が支払っても赤字です。'],
    ['Never','달성 불가','達成不可'],
    ['N/A','산출 불가','算出不可'],
    ['SaaS Pricing & Unit Economics Calculator','SaaS 가격 및 단위경제성 계산기','SaaS 料金・ユニットエコノミクス計算シート'],
    ['Explore pricing tiers, customer acquisition costs and churn in one spreadsheet.','요금제별 수익성, 고객 획득 비용, 이탈률을 시트 하나에서 비교하세요.','料金プラン、顧客獲得費用、解約率を1つのシートで比較できます。'],
    ['No accounts, no cookies, no analytics — everything is calculated locally. Your inputs stay in your browser unless you share them.','계정, 쿠키, 방문 분석 없이 브라우저에서만 계산합니다. 직접 공유하지 않는 한 입력값은 브라우저 밖으로 전송되지 않습니다.','アカウント、Cookie、アクセス解析は使用しません。計算はすべてブラウザ内で行い、ご自身で共有しない限り入力内容は外部に送信されません。'],
    ["Prices are editable estimates — verify against your provider's latest rate card.",'단가는 수정 가능한 추정치입니다. 제공업체의 최신 요금표를 확인하세요.','単価は編集可能な概算値です。各社の最新料金表をご確認ください。'],
    ['Results are planning estimates, not financial advice.','결과는 계획 수립용 추정치이며 재무 자문이 아닙니다.','結果は計画用の概算であり、財務上の助言ではありません。'],
    ['Model prices','모델별 단가','モデル別の単価'],
    ['Close prices','단가표 닫기','単価表を閉じる'],
    ['USD per 1M text tokens. Edit any rate to update the simulator instantly. Leave cached input blank to use the regular input rate.','텍스트 토큰 100만 개당 미국 달러 기준입니다. 단가를 수정하면 즉시 반영됩니다. 캐시 입력 단가를 비워 두면 일반 입력 단가를 적용합니다.','テキスト100万トークンあたりの米ドル単価です。変更は即座に反映されます。キャッシュ入力を空欄にすると通常の入力単価が適用されます。'],
    ['2025–26 list prices include legacy models. Gemini 2.5 Pro uses the ≤200K tier. Cache writes and storage are excluded.','2025~2026년 공개 가격이며 이전 모델도 포함합니다. Gemini 2.5 Pro는 200K 이하 단가입니다. 캐시 쓰기 및 저장 비용은 제외합니다.','旧モデルを含む2025～2026年の公開価格です。Gemini 2.5 Pro は200K以下の単価です。キャッシュの書き込みと保存費用は含みません。'],
    ['Reset prices','단가 초기화','単価をリセット'],
    ['Custom Model Price Override','모델별 단가 직접 설정','モデル単価を個別に設定'],
    ['Editable estimate','수정 가능한 추정치','編集可能な概算値'],
    ['Input','입력','入力'],
    ['Output','출력','出力'],
    ['Cached input','캐시 입력','キャッシュ入力'],
    ['Remove','삭제','削除'],
    ['Done','완료','完了'],
    ['Add a custom model','사용자 지정 모델 추가','カスタムモデルを追加'],
    ['Close','닫기','閉じる'],
    ['Enter prices in USD per 1M tokens.','토큰 100만 개당 가격을 미국 달러로 입력하세요.','100万トークンあたりの単価を米ドルで入力してください。'],
    ['Model name','모델명','モデル名'],
    ['Cached input (optional)','캐시 입력(선택)','キャッシュ入力（任意）'],
    ['Use input rate','일반 입력 단가 적용','通常の入力単価を使用'],
    ['Cancel','취소','キャンセル'],
    ['Share link','공유 링크','共有リンク'],
    ['OK','확인','OK'],
    ['Copy this share link','공유 링크를 복사하세요','共有リンクをコピーしてください'],
    ['Local link copied','로컬 링크가 복사되었습니다','ローカルリンクをコピーしました'],
    ['Share link copied','공유 링크가 복사되었습니다','共有リンクをコピーしました'],
    ['This file link includes the local path and works only where the app has the same path. For another device, share a saved JSON file or use a hosted copy.','로컬 경로가 포함되어 있어 같은 경로에 앱이 있는 경우에만 이 링크가 열립니다. 다른 기기에서는 저장한 JSON 파일이나 웹에 게시한 앱의 링크를 사용하세요.','このリンクには端末内のパスが含まれ、同じ場所にアプリがある場合のみ開けます。別の端末には保存した JSON ファイルか、公開したアプリのリンクを共有してください。'],
    ['The link includes your scenario and model prices.','링크에는 시나리오와 모델별 단가가 포함됩니다.','リンクにはシナリオとモデル単価が含まれます。'],
    ['Scenario loaded','시나리오를 불러왔습니다','シナリオを読み込みました'],
    ['Could not load this file','파일을 불러오지 못했습니다','ファイルを読み込めませんでした'],
    ['Choose a valid TokenMargin JSON file up to 250 KB. Your current scenario is unchanged.','250 KB 이하의 올바른 TokenMargin JSON 파일을 선택하세요. 현재 시나리오는 그대로 유지됩니다.','250 KB 以下の有効な TokenMargin JSON ファイルを選択してください。現在のシナリオは変更されていません。'],
    ['Shared scenario loaded','공유받은 시나리오를 불러왔습니다','共有シナリオを読み込みました'],
    ['Invalid link. Kept your saved scenario.','유효하지 않은 링크입니다. 저장된 시나리오를 유지합니다.','無効なリンクです。保存済みのシナリオを保持します。'],
    ['Scenario inputs reset','입력값을 초기화했습니다','入力値をリセットしました'],
    ['Enter a whole number from 0 to {0}.','0~{0} 사이의 정수를 입력하세요.','0～{0} の整数を入力してください。'],
    ['Enter a number with up to 6 decimal places from 0 to {0}.','0~{0} 사이의 숫자를 소수점 아래 6자리까지 입력하세요.','0～{0} の数値を小数点以下6桁以内で入力してください。'],
    ['Last valid value restored.','마지막 유효한 값으로 복원했습니다.','直前の有効な値に戻しました。'],
    [' in percent','(%)','（%）'], [' in dollars','(달러)','（ドル）'],
    ['Adjust {0}','{0} 조절','{0} を調整'],
    [' / month',' / 월',' / 月'],
    ['{0} {1} price per million tokens','{0} {1} 단가(100만 토큰당)','{0} {1} 単価（100万トークンあたり）'],
    ['Enter 0–1,000,000 with up to 6 decimal places.','0~1,000,000 사이의 값을 소수점 아래 6자리까지 입력하세요.','0～1,000,000 の数値を小数点以下6桁以内で入力してください。'],
    ['Last valid price restored.','마지막 유효한 단가로 복원했습니다.','直前の有効な単価に戻しました。'],
    ['Remove {0}','{0} 삭제','{0} を削除'],
    ['Remove model?','모델을 삭제할까요?','モデルを削除しますか？'],
    ['Remove {0} from this scenario?','현재 시나리오에서 {0} 모델을 삭제할까요?','このシナリオから {0} を削除しますか？'],
    ['Model limit reached','모델 개수 한도에 도달했습니다','モデル数が上限に達しました'],
    ['Remove a custom model in Edit prices to add another one.','단가 수정에서 사용자 지정 모델을 삭제한 후 새 모델을 추가하세요.','「単価を編集」でカスタムモデルを削除してから追加してください。'],
    ['Enter a unique model name of 1–60 characters.','중복되지 않는 모델명을 1~60자로 입력하세요.','他と重複しないモデル名を1～60文字で入力してください。'],
    ['Use prices from 0 to 1,000,000 with up to 6 decimal places.','0~1,000,000 사이의 단가를 소수점 아래 6자리까지 입력하세요.','0～1,000,000 の単価を小数点以下6桁以内で入力してください。'],
    ['How net margin works','순마진 계산 방식','純利益の計算方法'],
    ['Monthly revenue of {0} minus {1} in payment fees and {2} in API costs leaves {3} before other expenses. The margin percentage uses gross revenue. We assume each active user pays for a 30-day month. Cache hits apply to input tokens only.','월 매출 {0}에서 결제 수수료 {1}와 API 원가 {2}를 빼면 기타 비용 차감 전 {3}가 남습니다. 순마진율은 월 매출 기준입니다. 활성 사용자 모두가 30일분의 구독료를 낸다고 가정합니다. 캐시 적중률은 입력 토큰에만 적용합니다.','月間売上 {0} から決済手数料 {1} と API 費用 {2} を引くと、その他の経費を引く前の利益は {3} です。利益率は売上総額に対する割合です。全員が30日分の料金を支払うと仮定します。キャッシュヒット率は入力トークンのみに適用します。'],
    ['Reset prices?','단가를 초기화할까요?','単価をリセットしますか？'],
    ['Restore the 11 original prices and remove any custom models. Your usage and subscription inputs will stay the same.','기본 모델 11개의 단가를 복원하고 사용자 지정 모델을 모두 삭제합니다. 사용량과 구독료 입력값은 유지됩니다.','11モデルの単価を初期値に戻し、カスタムモデルをすべて削除します。利用量と料金の入力内容は保持されます。']
  ].map(([en, ko, ja]) => [en, { ko, ja }]));

  function t(key, ...values) {
    const copy = translations.get(key)?.[language] ?? key;
    return copy.replace(/\{(\d+)\}/g, (token, index) => values[index] ?? token);
  }
  function collectCopy() {
    const entries = [];
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const target = walker.currentNode;
      const original = target.nodeValue;
      const key = original.trim();
      if (translations.has(key)) entries.push(() => { target.nodeValue = original.replace(key, () => t(key)); });
    }
    for (const attr of ['aria-label', 'title', 'placeholder']) {
      for (const el of $$('[' + attr + ']')) {
        const key = el.getAttribute(attr);
        if (translations.has(key)) entries.push(() => el.setAttribute(attr, t(key)));
      }
    }
    return entries;
  }
  const staticCopy = collectCopy();
  function setLanguage(code) {
    language = ['ko', 'ja'].includes(code) ? code : 'en';
    document.documentElement.lang = language;
    document.title = 'TokenMargin — ' + t('AI API Cost & SaaS Margin Simulator');
    for (const render of staticCopy) render();
    for (const button of $$('[data-lang]')) button.setAttribute('aria-pressed', String(button.dataset.lang === language));
    $('#fields').replaceChildren();
    $('#results thead tr').replaceChildren();
    $('#sort').replaceChildren();
    $('#sort').onchange = null;
    $('#toast').textContent = '';
    buildFields();
    setupTable();
    try { localStorage.setItem(languageKey, language); } catch { /* session only */ }
  }

  const storageKey = 'tokenmargin:scenario:v1';
  const themeKey = 'tokenmargin:theme';
  const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
  const plain = new Intl.NumberFormat('en-US', { maximumFractionDigits: 6 });
  const decimals = new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const modelLimit = 100;
  const maxRate = 1000000;
  const presets = [
    // ID, display name, provider, input, output, cached read (USD per 1M tokens).
    ['gpt-4o', 'GPT-4o', 'OpenAI', 2.5, 10, 1.25],
    ['gpt-4o-mini', 'GPT-4o mini', 'OpenAI', 0.15, 0.6, 0.075],
    ['o3', 'o3', 'OpenAI', 2, 8, 0.5],
    ['o1', 'o1', 'OpenAI', 15, 60, 7.5],
    ['gpt-4.1', 'GPT-4.1', 'OpenAI', 2, 8, 0.5],
    ['gpt-4.1-mini', 'GPT-4.1 mini', 'OpenAI', 0.4, 1.6, 0.1],
    ['claude-3.7-sonnet', 'Claude 3.7 Sonnet', 'Anthropic', 3, 15, 0.3],
    ['claude-3.5-sonnet', 'Claude 3.5 Sonnet', 'Anthropic', 3, 15, 0.3],
    ['claude-3.5-haiku', 'Claude 3.5 Haiku', 'Anthropic', 0.8, 4, 0.08],
    ['gemini-2.5-pro', 'Gemini 2.5 Pro', 'Google', 1.25, 10, 0.125],
    ['gemini-2.5-flash', 'Gemini 2.5 Flash', 'Google', 0.3, 2.5, 0.03]
  ].map(([id, name, provider, input, output, cached]) => ({ id, name, provider, input, output, cached }));

  // Each slider covers a common range. Typed values can extend it.
  const fields = [
    ['mau', 'Monthly active users', 500, 2000, 1, 1e9, ''],
    ['requests', 'Requests per user / day', 10, 25, 1, 1e6, ''],
    ['input', 'Input tokens / request', 1500, 3000, 10, 1e9, ''],
    ['output', 'Output tokens / request', 500, 2000, 10, 1e9, ''],
    ['cache', 'Prompt cache hit rate', 30, 100, 1, 100, '%'],
    ['price', 'Monthly price / user', 29, 50, 0.5, 1e6, '$'],
    ['fee', 'Payment processing fee', 3, 10, 0.1, 100, '%']
  ].map(([key, label, initial, range, step, max, unit]) => ({ key, label, initial, range, step, max, unit }));
  const columns = [
    ['name','Model'], ['cost','Monthly API cost'], ['unitCost','API cost / user'],
    ['unitNet','Net margin / user'], ['percent','Net margin %'], ['revenue','Monthly revenue'],
    ['net','Monthly net margin'], ['breakEven','Break-even users']
  ];
  const defaultInputs = () => Object.fromEntries(fields.map(f => [f.key, f.initial]));
  const defaultModels = () => presets.map(m => ({ ...m }));
  const fresh = () => ({ version: 1, inputs: defaultInputs(), models: defaultModels(), selected: 'gpt-4o' });
  let state = fresh();
  let expanded = false;
  let sortKey = 'cost';
  let ascending = true;
  let results = [];
  let timer;
  let pendingAction;
  let loadingHash = false;

  function node(tag, cls, text) {
    const item = document.createElement(tag);
    if (cls) item.className = cls;
    if (text != null) item.textContent = text;
    return item;
  }
  function vector(tag, attributes) {
    const item = document.createElementNS(svgNS, tag);
    for (const [key, value] of Object.entries(attributes)) item.setAttribute(key, value);
    return item;
  }
  function icon(name) {
    const svg = vector('svg', { class: 'icon ' + name, 'aria-hidden': true });
    svg.append(vector('use', { href: '#i-' + name }));
    return svg;
  }
  const brand = model => icon(model.provider.toLowerCase());
  const named = model => [brand(model), node('span', '', model.name)];
  const lowestBadge = () => node('span', 'badge', t('Lowest'));
  const money = value => usd.format(value);
  const pct = value => value == null ? t('N/A') : decimals.format(value) + '%';
  function drawWave() {
    const silk = $('#strands');
    for (let n = 0; n < 47; n++) {
      const t = n / 46;
      const d = 'M 255 ' + (150 + 85*t) +
        ' C 425 ' + (230 - 95*t) + ' 453 ' + (10 + 190*t) + ' 601 ' + (106 + 18*t) +
        ' S 764 ' + (162 - 170*t) + ' 890 ' + (-7 + 103*t);
      silk.append(vector('path', { d, 'stroke-width': 0.95, opacity: 0.52 - t * 0.3 }));
    }
  }

  // Six decimal places for each independent input. Denominators are kept
  // intact through the ceiling operation, including exact whole-seat ratios.
  const D = 1000000n;
  const hundred = 100n * D;
  const denominator = hundred * D ** 4n;
  const micro = n => BigInt(Math.round(n * 1e6));
  // Divide as integers first to avoid losing a half-cent tie when large
  // numerators and denominators are separately converted to floating point.
  function toNumber(n) {
    const abs = n < 0n ? -n : n;
    const fraction = String(abs % denominator).padStart(String(denominator).length - 1, '0');
    return Number((n < 0n ? '-' : '') + String(abs / denominator) + '.' + fraction);
  }
  function calculate(model) {
    const p = state.inputs;
    const users = BigInt(p.mau);
    const hit = micro(p.cache);
    const blended = micro(model.input) * (hundred - hit) + micro(model.cached ?? model.input) * hit;
    const output = micro(p.output) * micro(model.output) * hundred;
    const unitCost = 30n * micro(p.requests) * (micro(p.input) * blended + output);
    const cost = unitCost * users;
    const price = micro(p.price) * (denominator / D);
    const paid = price * (hundred - micro(p.fee)) / hundred;
    const unitNet = paid - unitCost;
    const revenue = users * price;
    const required = cost === 0n ? 0n : paid === 0n ? null : (cost + paid - 1n) / paid;
    return {
      model, name: model.name, raw: cost, cost: toNumber(cost), unitCost: toNumber(unitCost),
      unitNet: toNumber(unitNet), net: toNumber(unitNet * users), revenue: toNumber(revenue),
      fees: toNumber((price - paid) * users), breakEven: required,
      percent: revenue ? toNumber(unitNet * 100n * denominator / price) : null
    };
  }

  function inRange(x, max, integer = false) {
    return typeof x === 'number' && Number.isFinite(x) && x >= 0 && x <= max &&
      (integer ? Number.isInteger(x) : Number(x.toFixed(6)) === x);
  }
  function parseNumber(text) {
    const value = text.trim();
    if (!/^(?:(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d*)?|\.\d+)$/.test(value)) return NaN;
    return Number(value.replaceAll(',', ''));
  }
  function validName(value) {
    return typeof value === 'string' && value.length <= 60 && value.trim() &&
      !/[\u0000-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069]/.test(value);
  }
  function validate(data) {
    const assert = condition => { if (!condition) throw Error('Invalid scenario'); };
    assert(data && data.version === 1 && data.inputs && Array.isArray(data.models));
    assert(data.models.length >= presets.length && data.models.length <= presets.length + modelLimit);
    const clean = fresh();
    for (const f of fields) {
      const x = data.inputs[f.key];
      assert(inRange(x, f.max, f.key === 'mau'));
      clean.inputs[f.key] = x;
    }
    const ids = new Set();
    const names = new Set();
    clean.models = data.models.map(row => {
      assert(row && typeof row.id === 'string' && !ids.has(row.id));
      const base = presets.find(m => m.id === row.id);
      assert(base || (/^custom-\d{1,10}$/.test(row.id) && validName(row.name)));
      const name = base ? base.name : row.name.trim();
      assert(!names.has(name.toLowerCase()));
      assert(inRange(row.input, maxRate) && inRange(row.output, maxRate));
      assert(row.cached === null || inRange(row.cached, maxRate));
      ids.add(row.id);
      names.add(name.toLowerCase());
      return { id: row.id, name, provider: base ? base.provider : 'Custom',
        input: row.input, output: row.output, cached: row.cached };
    });
    assert(presets.every(m => ids.has(m.id)) && ids.has(data.selected));
    clean.selected = data.selected;
    return clean;
  }
  function remember() {
    try {
      localStorage.setItem(storageKey, JSON.stringify(state));
      $('#stored').textContent = t('Saved locally');
    } catch {
      $('#stored').textContent = t('Session only');
    }
    // Drop a stale shared scenario after the first edit, so a refresh keeps the edit.
    if (!loadingHash && location.hash.startsWith('#tm=')) {
      try { history.replaceState(null, '', location.href.split('#')[0]); } catch { /* local browser policy */ }
    }
  }
  function sharedState() {
    const payload = location.hash.slice(4);
    if (!/^[a-zA-Z0-9_-]{1,100000}$/.test(payload)) throw Error('Invalid share link');
    const bytes = Uint8Array.from(atob(payload.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
    const [version, inputs, selected, rates] = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes));
    const models = rates.map(([id, input, output, cached, name]) => ({ id, input, output, cached, name }));
    return validate({ version, inputs, selected, models });
  }
  function encodeLink() {
    const rates = state.models.map(m => [m.id, m.input, m.output, m.cached, ...(m.provider === 'Custom' ? [m.name] : [])]);
    const data = JSON.stringify([1, state.inputs, state.selected, rates]);
    const payload = btoa(Array.from(new TextEncoder().encode(data), n => String.fromCharCode(n)).join(''))
      .replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    return location.href.split('#')[0] + '#tm=' + payload;
  }
  function toast(text) {
    clearTimeout(timer);
    $('#toast').textContent = t(text);
    timer = setTimeout(() => { $('#toast').textContent = ''; }, 3300);
  }
  function notice(title, message, action, label = 'OK', manual = '') {
    $('#notice-title').textContent = t(title);
    $('#message').textContent = t(message);
    $('#manual').hidden = !manual;
    $('#manual').value = manual;
    $('#cancel').hidden = !action;
    $('#ok').textContent = t(label);
    pendingAction = action;
    $('#notice').showModal();
    if (manual) { $('#manual').focus(); $('#manual').select(); }
    else (action ? $('#cancel') : $('#ok')).focus();
  }
  async function share() {
    const link = encodeLink();
    let copied = false;
    try {
      await navigator.clipboard.writeText(link);
      copied = true;
    } catch {
      const area = node('textarea', 'sr');
      area.value = link;
      document.body.append(area);
      area.select();
      try { copied = document.execCommand('copy'); } catch { /* manual copy below */ }
      area.remove();
      $('#share').focus();
    }
    const local = location.protocol === 'file:';
    const detail = local ? 'This file link includes the local path and works only where the app has the same path. For another device, share a saved JSON file or use a hosted copy.' : 'The link includes your scenario and model prices.';
    if (!copied) notice('Copy this share link', detail, null, 'Done', link);
    else if (local) notice('Local link copied', detail);
    else toast('Share link copied');
  }
  function saveJSON() {
    const url = URL.createObjectURL(new Blob([JSON.stringify(state, null, 2) + '\n'], { type: 'application/json' }));
    const a = node('a');
    a.href = url;
    a.download = 'TokenMargin.json';
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
  }
  async function loadJSON(event) {
    const file = event.target.files[0];
    if (!file) return;
    event.target.value = '';
    try {
      if (file.size > 256000) throw Error('Too large');
      const next = validate(JSON.parse(await file.text()));
      state = next;
      paintAll();
      toast('Scenario loaded');
    } catch {
      notice('Could not load this file', 'Choose a valid TokenMargin JSON file up to 250 KB. Your current scenario is unchanged.');
    }
  }
  function readHash() {
    if (!location.hash.startsWith('#tm=')) return false;
    try {
      const next = sharedState();
      loadingHash = true;
      state = next;
      for (const open of $$('dialog[open]')) open.close();
      paintAll();
      toast('Shared scenario loaded');
      return true;
    } catch {
      toast('Invalid link. Kept your saved scenario.');
      return false;
    } finally { loadingHash = false; }
  }

  function sizeValue(input) {
    const box = input.parentElement;
    const length = input.value.length;
    box.style.setProperty('--box-size', length < 7 ? '0px' : (length + 4) + 'ch');
    box.classList.toggle('wide-num', length > 10);
  }
  function syncSlider(f, adjust) {
    sizeValue($('#' + f.key));
    const slider = $('#' + f.key + '-range');
    const value = state.inputs[f.key];
    if (adjust) slider.max = Math.min(f.max, Math.max(f.range, Math.ceil(value / f.range) * f.range));
    slider.value = value;
    slider.style.setProperty('--pos', (Number(slider.value) / Number(slider.max) * 100) + '%');
    slider.setAttribute('aria-valuetext', (f.unit === '$' ? '$' : '') + plain.format(value) + (f.unit === '%' ? '%' : ''));
  }
  function setFields() {
    for (const f of fields) {
      const input = $('#' + f.key);
      input.value = plain.format(state.inputs[f.key]);
      input.removeAttribute('aria-invalid');
      syncSlider(f, true);
    }
  }
  function buildFields() {
    for (const f of fields) {
      const group = node('div', 'field');
      const entry = node('div', 'entry');
      const label = node('label', '', t(f.label));
      label.htmlFor = f.key;
      const box = node('div', 'num');
      const input = node('input');
      input.id = f.key;
      input.type = 'text';
      input.autocomplete = 'off';
      input.inputMode = f.key === 'mau' ? 'numeric' : 'decimal';
      input.maxLength = 22;
      const hint = t(f.key === 'mau' ? 'Enter a whole number from 0 to {0}.' : 'Enter a number with up to 6 decimal places from 0 to {0}.', plain.format(f.max));
      const units = f.unit === '%' ? ' in percent' : f.unit === '$' ? ' in dollars' : '';
      input.setAttribute('aria-label', t(f.label) + t(units));
      input.title = hint;
      if (f.unit === '$') box.append('$');
      box.append(input);
      if (f.unit === '%') box.append('%');
      entry.append(label, box);
      const slider = node('input', 'range');
      slider.id = f.key + '-range';
      slider.type = 'range';
      slider.min = 0;
      slider.max = f.range;
      slider.step = f.step;
      slider.setAttribute('aria-label', t('Adjust {0}', t(f.label) + t(units)));
      slider.addEventListener('input', () => {
        state.inputs[f.key] = Number(slider.value);
        input.value = plain.format(state.inputs[f.key]);
        input.removeAttribute('aria-invalid');
        syncSlider(f, false);
        update();
      });
      input.addEventListener('focus', () => {
        input.value = String(state.inputs[f.key]);
        input.select();
      });
      input.addEventListener('input', () => {
        const x = parseNumber(input.value);
        if (!inRange(x, f.max, f.key === 'mau')) {
          input.setAttribute('aria-invalid', 'true');
          return;
        }
        input.removeAttribute('aria-invalid');
        state.inputs[f.key] = x;
        syncSlider(f, true);
        update();
      });
      input.addEventListener('blur', () => {
        if (input.hasAttribute('aria-invalid')) toast(hint + ' ' + t('Last valid value restored.'));
        input.removeAttribute('aria-invalid');
        input.value = plain.format(state.inputs[f.key]);
        sizeValue(input);
      });
      input.addEventListener('keydown', e => { if (e.key === 'Enter') input.blur(); });
      group.append(entry, slider);
      $('#fields').append(group);
    }
  }
  function modelOptions() {
    const select = $('#model');
    select.replaceChildren();
    for (const provider of ['OpenAI', 'Anthropic', 'Google', 'Custom']) {
      const group = node('optgroup');
      group.label = provider;
      for (const model of state.models.filter(m => m.provider === provider)) {
        const option = node('option', '', model.name);
        option.value = model.id;
        group.append(option);
      }
      if (group.childElementCount) select.append(group);
    }
    select.value = state.selected;
  }
  function summary(row) {
    $('#model').value = row.model.id;
    $('#provider').replaceChildren(brand(row.model));
    $('#active-name').textContent = row.name;
    $('#net').textContent = money(row.net);
    $('#quick strong').textContent = money(row.net) + ' · ' + pct(row.percent);
    $('#net').classList.toggle('long', $('#net').textContent.length > 12);
    $('#percent').textContent = pct(row.percent);
    $('#percent').className = row.percent === null || row.percent === 0 ? 'flat' : row.percent < 0 ? 'loss' : '';
    for (const [id, value] of [['revenue', row.revenue], ['api', row.cost], ['unit-net', row.unitNet]]) {
      const label = $('#' + id);
      label.textContent = money(value);
      label.classList.toggle('compact', label.textContent.length > 10);
    }
    $('#live-bill').textContent = row.name + ' · ' + money(row.cost) + t(' / month');
  }
  function selectModel(id, goToSummary) {
    state.selected = id;
    update();
    if (goToSummary) {
      $('#summary').focus({ preventScroll: true });
      $('#summary').scrollIntoView({ block: 'nearest' });
    }
  }
  function paintBars() {
    const featured = ['gpt-4o-mini', 'gpt-4.1-mini', 'gemini-2.5-flash', 'gpt-4.1',
      'gemini-2.5-pro', 'gpt-4o', 'claude-3.7-sonnet'];
    const ids = new Set([state.selected, results[0].model.id, ...featured, ...results.map(r => r.model.id)]);
    const visible = [...ids].slice(0, 7);
    const rows = expanded ? results : results.filter(r => visible.includes(r.model.id));
    const max = rows[rows.length - 1].cost;
    const bars = $('#bars');
    const prev = bars.contains(document.activeElement) ? document.activeElement.dataset.id : null;
    const fragment = document.createDocumentFragment();
    for (const row of rows) {
      const bar = node('button', 'bar');
      bar.dataset.id = row.model.id;
      bar.setAttribute('aria-pressed', String(row.model.id === state.selected));
      bar.title = t('View {0} margins', row.name);
      const label = node('span', 'model-name');
      label.append(...named(row.model));
      if (row.lowest) {
        bar.classList.add('lowest');
        label.append(lowestBadge());
      }
      const rail = vector('svg', { class: 'rail', 'aria-hidden': 'true', width: '100%', height: '100%' });
      rail.append(vector('rect', { class: 'back', width: '100%', height: '100%', rx: 4 }),
        vector('rect', { class: 'fill', width: (max ? 100 * row.cost / max : 0) + '%', height: '100%', rx: 4 }));
      bar.append(label, rail, node('span', 'cost', money(row.cost)));
      bar.addEventListener('click', () => selectModel(row.model.id, true));
      fragment.append(bar);
    }
    bars.replaceChildren(fragment);
    if (prev) [...bars.children].find(el => el.dataset.id === prev)?.focus({ preventScroll: true });
    $('#expand').setAttribute('aria-expanded', String(expanded));
    $('#expand span').textContent = expanded ? t('Show fewer models') : t('Show all {0} models', results.length);
    $('.workspace').classList.toggle('expanded', expanded);
  }
  function chooseSort(key, dir) {
    ascending = dir ?? (key === sortKey ? !ascending : true);
    sortKey = key;
    paintTable();
  }
  function setupTable() {
    for (const [key, label] of columns) {
      const th = node('th');
      th.scope = 'col';
      const button = node('button', '', t(label));
      button.addEventListener('click', () => chooseSort(key));
      th.append(button);
      $('#results thead tr').append(th);
      for (const asc of [true, false]) {
        const option = node('option', '', t(label) + (asc ? ' ↑' : ' ↓'));
        option.value = key + (asc ? '+' : '-');
        $('#sort').append(option);
      }
    }
    $('#sort').onchange = e => chooseSort(e.target.value.slice(0,-1), e.target.value.endsWith('+'));
  }
  function paintTable() {
    $('#count').textContent = results.length;
    $('#sort').value = sortKey + (ascending ? '+' : '-');
    $$('#results thead th').forEach((th, i) => {
      const current = columns[i][0] === sortKey;
      th.setAttribute('aria-sort', current ? (ascending ? 'ascending' : 'descending') : 'none');
      const marker = icon(current ? 'down' : 'sort');
      if (current && ascending) marker.style.transform = 'rotate(180deg)';
      th.firstChild.replaceChildren(t(columns[i][1]), marker);
    });
    const rows = [...results].sort((a, b) => {
      const left = a[sortKey], right = b[sortKey];
      if (left === null || right === null) return Number(left === null) - Number(right === null);
      const order = sortKey === 'name' ? left.localeCompare(right, 'en') : left < right ? -1 : left > right ? 1 : 0;
      return ascending ? order : -order;
    });
    const body = document.createDocumentFragment();
    for (const row of rows) {
      const selected = row.model.id === state.selected;
      const tr = node('tr', selected ? 'picked' : '');
      tr.dataset.id = row.model.id;
      const th = node('th');
      th.scope = 'row';
      const select = node('button', 'model-name');
      select.setAttribute('aria-pressed', String(selected));
      select.title = t('View {0} margins', row.name);
      select.append(...named(row.model));
      select.addEventListener('click', () => selectModel(row.model.id, true));
      th.append(select);
      if (row.lowest) th.append(lowestBadge());
      tr.append(th);
      for (const [key, label] of columns.slice(1)) {
        const x = row[key];
        const value = key === 'percent' ? pct(x) : key === 'breakEven' ? (x === null ? t('Never') : plain.format(x)) : money(x);
        const cell = node('td', '', value);
        cell.dataset.label = t(label);
        if (key === 'percent' && x !== null && x !== 0) cell.className = x > 0 ? 'positive' : 'negative';
        if ((['unitNet', 'net'].includes(key) && x < 0) || (key === 'breakEven' && (x === null || x > state.inputs.mau))) cell.className = 'negative';
        tr.append(cell);
      }
      body.append(tr);
    }
    $('#results tbody').replaceChildren(body);
  }
  function update() {
    results = state.models.map(calculate).sort((a,b) => a.raw < b.raw ? -1 : a.raw > b.raw ? 1 : 0);
    for (const row of results) row.lowest = row.raw === results[0].raw;
    summary(results.find(r => r.model.id === state.selected));
    paintBars();
    paintTable();
    remember();
  }
  function paintAll() {
    setFields();
    modelOptions();
    update();
    if ($('#prices').open) buildRates();
  }

  function buildRates() {
    const fragment = document.createDocumentFragment();
    for (const model of state.models) {
      const tr = node('tr');
      tr.dataset.id = model.id;
      const th = node('th');
      th.scope = 'row';
      const name = node('div', 'rate-name');
      name.append(...named(model));
      th.append(name, node('small', '', t('Editable estimate')));
      tr.append(th);
      for (const [key, label] of [['input','Input'], ['output','Output'], ['cached','Cached input']]) {
        const td = node('td');
        td.dataset.label = t(label);
        const field = node('input');
        field.type = 'number';
        field.dataset.rate = key;
        field.min = '0';
        field.max = String(maxRate);
        field.step = '0.000001';
        field.inputMode = 'decimal';
        field.required = key !== 'cached';
        field.setAttribute('aria-label', t('{0} {1} price per million tokens', model.name, t(label)));
        field.value = model[key] ?? '';
        field.placeholder = '—';
        field.addEventListener('input', () => {
          const x = field.value === '' && !field.required ? null : field.valueAsNumber;
          if (field.validity.badInput || (x !== null && !inRange(x, maxRate))) {
            field.setAttribute('aria-invalid', 'true');
            $('#live-bill').textContent = t('Enter 0–1,000,000 with up to 6 decimal places.');
            return;
          }
          field.removeAttribute('aria-invalid');
          model[key] = x;
          update();
          const changed = results.find(r => r.model.id === model.id);
          $('#live-bill').textContent = model.name + ' · ' + money(changed.cost) + t(' / month');
        });
        field.addEventListener('blur', () => {
          if (field.hasAttribute('aria-invalid')) $('#live-bill').textContent = t('Last valid price restored.');
          field.value = model[key] ?? '';
          field.removeAttribute('aria-invalid');
        });
        field.addEventListener('keydown', e => { if (e.key === 'Enter') field.blur(); });
        td.append(field);
        tr.append(td);
      }
      const actions = node('td');
      if (model.provider === 'Custom') {
        const remove = node('button', 'square');
        remove.setAttribute('aria-label', t('Remove {0}', model.name));
        remove.append(icon('trash'));
        remove.addEventListener('click', () => notice('Remove model?', t('Remove {0} from this scenario?', model.name), () => {
          state.models = state.models.filter(m => m.id !== model.id);
          if (state.selected === model.id) state.selected = 'gpt-4o';
          paintAll();
          $('#prices .add').focus();
        }, 'Remove'));
        actions.append(remove);
      }
      tr.append(actions);
      fragment.append(tr);
    }
    $('#rates tbody').replaceChildren(fragment);
  }
  function openAdd() {
    if (state.models.length >= presets.length + modelLimit) {
      notice('Model limit reached', 'Remove a custom model in Edit prices to add another one.');
      return;
    }
    $('#custom').reset();
    $('#custom-error').textContent = '';
    $('#new-model').showModal();
  }
  function addModel(e) {
    e.preventDefault();
    const name = $('#custom-name').value.trim();
    if (!validName(name) || state.models.some(m => m.name.toLowerCase() === name.toLowerCase())) {
      $('#custom-error').textContent = t('Enter a unique model name of 1–60 characters.');
      $('#custom-name').focus();
      return;
    }
    const input = $('#custom-input').valueAsNumber;
    const output = $('#custom-output').valueAsNumber;
    const cached = $('#custom-cache').value === '' ? null : $('#custom-cache').valueAsNumber;
    if (![input, output, cached ?? 0].every(n => inRange(n, maxRate))) {
      $('#custom-error').textContent = t('Use prices from 0 to 1,000,000 with up to 6 decimal places.');
      return;
    }
    let index = 1;
    while (state.models.some(m => m.id === 'custom-' + index)) index++;
    const id = 'custom-' + index;
    state.models.push({ id, name, provider: 'Custom', input, output, cached });
    state.selected = id;
    $('#new-model').close();
    paintAll();
    if ($('#prices').open) $('#rates tbody tr:last-child').scrollIntoView({ block: 'nearest' });
    else $('#summary').scrollIntoView({ block: 'nearest' });
  }
  function theme(dark) {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    $('#theme use').setAttribute('href', dark ? '#i-sun' : '#i-moon');
    $('#theme').setAttribute('aria-pressed', String(dark));
    try { localStorage.setItem(themeKey, dark ? 'dark' : 'light'); } catch { /* session only */ }
  }
  function bind() {
    $('#quick').addEventListener('click', () => {
      $('#summary').focus({ preventScroll: true });
      $('#summary').scrollIntoView({ block: 'start' });
    });
    $$('[data-lang]').forEach(btn => btn.addEventListener('click', () => {
      if (btn.dataset.lang === language) return;
      setLanguage(btn.dataset.lang);
      paintAll();
    }));
    $('#model').addEventListener('change', e => selectModel(e.target.value, false));
    $('#theme').addEventListener('click', () => theme(document.documentElement.dataset.theme !== 'dark'));
    $('#reset-inputs').addEventListener('click', () => {
      state.inputs = defaultInputs();
      paintAll();
      toast('Scenario inputs reset');
    });
    $('#expand').addEventListener('click', () => {
      expanded = !expanded;
      paintBars();
      $('#expand').scrollIntoView({ block: 'nearest' });
    });
    $('#explain').addEventListener('click', () => {
      const row = results.find(r => r.model.id === state.selected);
      notice('How net margin works', t('Monthly revenue of {0} minus {1} in payment fees and {2} in API costs leaves {3} before other expenses. The margin percentage uses gross revenue. We assume each active user pays for a 30-day month. Cache hits apply to input tokens only.',
        money(row.revenue), money(row.fees), money(row.cost), money(row.net)));
    });
    $$('.edit').forEach(btn => btn.addEventListener('click', () => {
      buildRates();
      summary(results.find(r => r.model.id === state.selected));
      $('#prices .dialog-body').scrollTop = 0;
      $('#prices').showModal();
    }));
    $$('.add').forEach(btn => btn.addEventListener('click', openAdd));
    $('#custom').addEventListener('submit', addModel);
    $('#reset-prices').addEventListener('click', () => notice('Reset prices?',
      'Restore the 11 original prices and remove any custom models. Your usage and subscription inputs will stay the same.', () => {
        state.models = defaultModels();
        if (!state.models.some(m => m.id === state.selected)) state.selected = 'gpt-4o';
        paintAll();
        $('#prices .dialog-body').scrollTop = 0;
      }, 'Reset prices'));
    $$('.close').forEach(btn => btn.addEventListener('click', () => btn.closest('dialog').close()));
    $('#ok').addEventListener('click', () => {
      $('#notice').close();
      const run = pendingAction;
      pendingAction = null;
      if (run) run();
    });
    $('#share').addEventListener('click', share);
    $('#save').addEventListener('click', saveJSON);
    $('#load').addEventListener('click', () => $('#json-file').click());
    $('#json-file').addEventListener('change', loadJSON);
    window.addEventListener('hashchange', readHash);
  }

  drawWave();
  let preferred = 'en';
  try { preferred = localStorage.getItem(languageKey); } catch { /* first visit */ }
  setLanguage(preferred);
  bind();
  try { theme(localStorage.getItem(themeKey) === 'dark'); } catch { theme(false); }
  try {
    const saved = localStorage.getItem(storageKey);
    if (saved) state = validate(JSON.parse(saved));
  } catch { /* keep the default scenario */ }
  if (!readHash()) paintAll();
})();
