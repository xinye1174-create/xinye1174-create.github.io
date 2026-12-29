const ids=['buyer-agent','nasi','jodoo','squeeze'],order=[0,2,1,3];
function catalog(){let a=works()
a[0]=['RiskChat · 海外买方尽调助手','RiskChat · Buyer due diligence','','当买方公开信息有限时，帮助出口企业判断付款风险，明确能否发货、可发多少、还需满足哪些条件。','Help exporters assess payment risk with limited public information and decide whether, how much and under what conditions to ship.']
a[2]=['Jodoo 与简道云 · 产品迭代','Jodoo & Jiandaoyun',tr('帆软','FanRuan'),'从 38 条反馈中梳理 8 类流程提醒场景，优先解决异常结束后发起人不知情的问题。为海外用户梳理日期、数字和周起始日规则。','Grouped 38 requests into eight scenarios to prioritize alerts for unexpected workflow endings. Defined date, number and week settings for international users.']
a[3]=['捏捏来电','Nienie Calling','TapTap','捏碎菠萝包的脆皮，或让水果茶冒出气泡。五种材质，五种手感。现在可以在 TapTap 玩啦！','Crack a pineapple bun or squeeze bubbles out of fruit tea. Five textures to try, now on TapTap.']
a[1][3]='2023 年，我带领团队把 GPT-3.5 接入微信小程序，将开放式对话拆成口语陪练、作业辅导等学习场景。内测首周日活突破 3,000。'
a[1][4]='In 2023, I led a team building a GPT-3.5 WeChat mini program around speaking practice and homework help. Daily users passed 3,000 in the first beta week.'
return a}
function credit(k){
return '<div class="authorship">'+[
tr('产品负责人 · 独立开发 · Vibe Coding','Product lead · Solo developer · AI-assisted coding'),
tr('团队项目 · 项目负责人','Team project · Project lead'),
tr('产品经理 · 独立负责需求分析与方案设计','Product manager · Owned requirements and design'),
tr('独立开发 · 交互设计与 3D 实现','Solo developer · Interaction design and 3D implementation')
][k]+'</div>'}
function workList(){return order.map(k=>{
const [zh,eng,tag,c,e]=catalog()[k],active=k===part
return '<div class="entry"><button data-part="'+k+'" aria-expanded="'+active+'">'+tr(zh,eng)+'<small>'+(k===0?tr('原型','Prototype'):tag)+'　'+(active?'−':'+')+'</small></button>'+(active?credit(k)+'<p>'+tr(c,e)+'</p><div class="actions" style="align-items:center;flex-wrap:wrap;gap:12px">'+(k===3?tapLink():'')+'<button id="detail">'+tr('阅读完整案例','Explore case study')+'</button></div>':'')+'</div>'}).join('')}
function casePanel(){
if(part===3)return '<figure class="realgame"><video style="position:absolute;inset:0;width:100%;height:100%;object-fit:contain;background:#f6e6df" controls playsinline preload="none" poster="nienie.webp" src="nienie.mp4" aria-label="'+tr('捏捏来电实机演示','Nienie Calling gameplay')+'"></video></figure>'
if(part===1)return '<figure class="nasi"><button class="phone" aria-label="'+tr('查看纳思案例','Read Nasi case')+'"></button><div>'+[tr('产品界面','Overview'),tr('口语陪练','Speaking'),tr('作业辅导','Homework')].map((label,i)=>'<button data-nasi="'+[19,18,17][i]+'">'+label+'</button>').join('')+'</div></figure>'
const risk=part===0
return `<figure class="studio ${risk?'sand':'sage'}"><div class="sample">
<div class="mast">${risk?'RiskChat':tr('简道云','Jiandaoyun')}<small>${tr('交互演示','Interactive study')}</small></div>
<div class="example">${risk?tr('订单 20 万美元　·　账期 90 天','US$200,000 order　·　90 days'):tr('我发起的审批　·　结束状态','My request　·　Final status')}</div>
<output aria-live="polite"></output><div class="subline"></div>
${risk?`<div class="slider"><label for="pay">${tr('预付比例','Advance payment')}</label><b></b></div><input id="pay" type="range" value="30" min="0" max="100" step="5">`:`<div class="options">${[tr('否决','Rejected'),tr('手动结束','Closed manually'),tr('正常完成','Completed')].map((x,i)=>'<button data-event="'+i+'">'+x+'</button>').join('')}</div>`}
</div><figcaption>${risk?tr('拖动预付比例，查看发货后还有多少货款待收。','Change the advance to see the balance due after shipment.'):tr('切换结束状态，看看发起人是否收到提醒。','Choose an outcome to test the proposed notification rule.')}</figcaption></figure>`
}
function bindGallery(){
if(part===1){const tabs=main.querySelectorAll('[data-nasi]');tabs.forEach(b=>b.onclick=()=>{tabs.forEach(x=>x.setAttribute('aria-pressed',b===x));q('.phone').innerHTML='<img alt="'+b.textContent+'" src="nasi'+b.dataset.nasi+'.png">' });tabs[0].click();q('.phone').onclick=story}
if(part===0){
const input=q('#pay')
input.oninput=()=>{const v=Number(input.value);q('.slider b').textContent=v+'%';input.style.setProperty('--v',v+'%');q('.sample output').textContent='$'+((100-v)*2000).toLocaleString('en-US');q('.subline').textContent=tr('待收尾款 · 未计保险或担保','Outstanding balance before insurance or guarantees')}
input.oninput()
}
if(part===2){const bs=main.querySelectorAll('[data-event]');bs.forEach((b,i)=>b.onclick=()=>{
bs.forEach(x=>x.setAttribute('aria-pressed',x===b));q('.sample output').textContent=i===2?tr('不额外提醒','No extra alert'):tr('通知发起人','Notify initiator')
q('.subline').textContent=[tr('审批未通过，可及时核对否决原因。','Review the reason for rejection.'),tr('流程提前终止，需确认后续安排。','Check next steps after early closure.'),tr('流程按预期完成，减少重复打扰。','Routine completion needs no duplicate alert.')][i]});bs[0].click()}
}
function story(){
const d=q('dialog'),risk=part===0,fan=part===2
const chapter=(h,p)=>'<h3>'+h+'</h3><p>'+p+'</p>'
const pic=(src,caption)=>'<details class="proof"><summary><img src="'+src+'.png" alt="'+caption+'"><span>'+caption+' <i>'+tr('放大','Zoom')+'</i></span></summary></details>'
const bars=[[ 'GLM-5.4',55,96],['Hy4',59,85],['DeepSeek V4 Pro',43,83]].map(([name,a,b])=>`<div class="pair"><div>${name}<strong>${a} → ${b}</strong></div><div class="track"><div style="width:${b}%"><div style="width:${100*a/b}%"></div></div></div></div>`).join('')
const body=risk?
chapter(tr('资信报告到手后，谁来判断能不能发货？','Who makes the call after the credit report arrives?'),tr('在海外能源咨询实习时，我发现一些中小出口企业没有专职风控人员。即使付费购买邓白氏等机构的资信报告，遇到公开信息有限的非上市买家，业务员仍需要请教专家，才能判断付款风险。','During my overseas energy consulting internship, I saw small exporters without dedicated risk teams buy credit reports and still need expert help. Private buyers often disclosed too little for a salesperson to assess payment risk.'))+
chapter(tr('把专家会追问的问题做进产品','Turning expert questions into a product'),tr('我从过往交易案例中梳理专家的判断依据，独立设计并用 Vibe Coding 开发了 RiskChat 原型。比如一笔 20 万美元的订单，买方预付 30%，余款账期 90 天。业务员真正需要判断的是，能否承担这 14 万美元的回款风险，以及发货前还要核实什么。','I distilled expert reasoning from past deals, then designed and coded the RiskChat prototype using AI coding tools. On a $200,000 order with 30% upfront and 90-day terms, the question becomes concrete. Can the exporter carry $140,000 in receivables, and what needs checking before shipment?'))+
pic('terms',tr('原型截图 · 从交易描述提取条款，交由用户确认','Prototype · Extracted terms for confirmation'))+
chapter(tr('我把金额计算和发货判断交给程序','Where the model stops'),tr('同一笔交易，金额和账期必须能复算。我把明确的专家判断标准写成规则。先核对 11 个必填项，缺什么就追问什么。程序计算金额和日期，按规则生成发货建议。模型负责解释证据，告诉业务员还要满足哪些条件。含检索在内，原型生成一份报告约需两分钟。','I split the workflow into confirmation, research and a shipment decision. Missing details trigger follow-ups across 11 required fields. Code calculates dates and amounts and applies shipment rules. The model explains the evidence and conditions. A prototype run takes about two minutes including search.'))+
chapter(tr('同一个模型，加上规则后会怎样？','What changes with the same model?'),tr('用同一组 10 个真实案例，对比单独使用模型和加入资料、规则及程序计算后的报告。Claude 从九个维度评分，三款模型分别提高 41、26 和 40 分。','We compared each model alone with the same model given evidence, rules and calculations on 10 real cases. Claude scored nine dimensions. Gains were 41, 26 and 40 points.'))+
'<div class="plot">'+tr('报告质量分　·　单独使用模型 → 加入工具后，满分 100','Report quality　·　Model alone → with tools, out of 100')+bars+'</div>'+
chapter(tr('删掉一半篇幅，保留决策依据','Shorter reports, clearer decisions'),tr('我调整了判断规则和报告结构，把发货建议与条件放在前面。复测中，Hy4 平均篇幅从 8,547 字缩短至 3,668 字，减少 57%，评分从 85 升至 92。','I revised decision rules and put recommendations and conditions first. Average Hy4 length fell 57%, from 8,547 to 3,668 Chinese characters. Scores rose from 85 to 92.'))+
pic('case-0-2',tr('评测平台 · 10 个真实案例与 17 个合成案例','Evaluation dashboard · 10 real and 17 synthetic cases'))+
chapter(tr('27/27 能说明什么？','What does 27/27 mean?'),tr('GLM-5.4 的发货建议与 27 个预设答案一致。评测未覆盖实时搜索，评分尚未经过人工校准，也缺少已正常回款的案例。因此目前只能验证规则执行情况，无法据此判断实际回款预测能力。','GLM-5.4 matched all 27 expected recommendations. Live search was excluded, scoring awaits human calibration and confirmed successful repayments are missing. Agreement with rules cannot establish predictive accuracy.')):
fan?
chapter(tr('流程已经结束，为什么发起人还在等？','Why was the applicant still waiting?'),tr('原有提醒覆盖节点负责人和抄送人，但发起人可能要反复打开系统，才知道审批已被否决。我把 38 条反馈拆成 8 类场景，比较每类问题的频率和用户需要采取的行动。','Existing reminders reached assignees and copied users. Applicants might repeatedly check for a rejection. I grouped 38 requests into eight scenarios by frequency and what the applicant needed to do next.'))+
'<div class="plot">'+tr('涉及该场景的需求数 · 同一条需求可涉及多个场景','Requests by scenario · categories may overlap')+[[tr('否决后通知','Rejection'),12],[tr('手动结束后通知','Manual closure'),8]].map(([n,v])=>'<div class="pair"><div>'+n+'<strong>'+v+'/38　'+(100*v/38).toFixed(1)+'%</strong></div><div class="track"><div style="width:'+100*v/38+'%"></div></div></div>').join('')+'</div>'+
chapter(tr('优先通知需要行动的人','Prioritizing actionable alerts'),tr('否决后，发起人需要核对原因。手动结束后，发起人需要确认后续安排。两种情况都值得主动提醒。正常完成暂不增加通知，避免每次审批都多发一条消息。','Rejection calls for a reason check. Early closure calls for next steps. I proposed alerts for both while leaving routine completion unchanged.'))+
pic('case-2-23',tr('原有流程设置 · 提醒对象与发起人权限','Existing workflow settings · recipients and permissions'))+
chapter(tr('海外版的日期，改个格式就够了吗？','Does changing a date format suffice?'),tr('在地区设置需求中，我区分了显示和计算。数字分隔符只影响读法，订单编号不应被自动加上千分位。但把一周的起始日从周一换到周日，会影响「本周」筛选和周报汇总的范围。','I separated presentation from calculation. Number separators should not change identifiers. Moving the week start from Monday to Sunday affects both filtering and weekly totals.'))+
pic('calendar',tr('地区设置调研 · 日历的每周起始日','Regional settings research · first day of the week'))+
chapter(tr('哪些已经落地？','What shipped?'),tr('流程提醒和地区设置形成了需求方案。另一个已上线的项目中，我设计了跨应用工单流程，海外客户在 Jodoo 提交表单，Webhook 将工单发到简道云，处理结果再回传 Jodoo。我也调研了数据驻留和合规披露，提出信任中心的分级迭代建议。','Alerts and regional settings were proposals. Separately, I designed a shipped workflow routing Jodoo requests to Jiandaoyun by webhook and returning results. I also proposed Trust Center priorities after researching data residency and disclosure.')):
part===1?
chapter(tr('第一次打开，学生可以从哪里开始？','Where does a student start?'),tr('2023 年，作为项目负责人，我负责产品设计和技术对接。比起让用户先想好怎么提问，我们把学习任务做成入口。学生选择口语陪练，就可以直接进入英语对话。','I led product design and coordinated development in 2023. Task-based entry points let learners start a speaking exercise without having to compose a prompt.'))+
pic('nasi16',tr('早期产品介绍 · 口语训练','Early product introduction · speaking practice'))+
chapter(tr('同样是对话，两种学习节奏','Two different learning rhythms'),tr('口语练习需要一来一回，用户可以听示例、看提示，再接着说。作业辅导则需要保留题目和分步解释，方便随时回看。下面是当时发布的两组界面。','Conversation benefits from audio and prompts for the next turn. Homework help needs a question and an explanation that learners can reread. These screens come from our original posts.'))+
'<div class="duo">'+pic('nasi18',tr('口语陪练','Speaking'))+pic('nasi17',tr('作业辅导','Homework'))+'</div>'+
chapter(tr('从校园内测到订阅尝试','From campus beta to subscriptions'),tr('我以「情感助手」为传播主题，通过校园社群招募体验用户，内测首周日活突破 3,000。项目以校内第一名获国家级大创立项。后续尝试了月卡订阅，但没有持续运营，早期活跃度还不能说明长期留存。','I introduced the emotional support feature in student communities. Daily users passed 3,000 during beta week one. The project ranked first on campus and received national approval. We tested monthly passes but did not continue operations long enough to establish retention.'))+
'<div class="duo">'+pic('nasi15',tr('公众号体验入口','WeChat entry'))+pic('nasi19',tr('功能更新与会员页','Updates and membership'))+'</div>':
chapter(tr('看别人捏已经很解压了，自己动手呢？','What if I could squeeze it myself?'),tr('我喜欢看脆皮捏捏一片片裂开。可实体玩具要花钱买，有些脆皮捏碎后很难复原。一遍遍买新的，也会多出不少废弃材料。我想做一个打开网页就能玩的版本，让人自己决定从哪里捏、捏多深，碎了还能再来一次。','I love watching brittle shells crack. Some physical toys are hard to restore, and replacing them costs money and creates waste. I wanted a version anyone could open, squeeze exactly where they wanted, and reset.'))+
chapter(tr('用声音和形变回应每一次按压','Making each press feel different'),tr('我独立设计并开发了这个 3D 玩具。手指戳会让局部凹下去，整手抓则挤压更大的范围。按得越久，凹得越深。脆皮从指尖附近逐片裂开，每掉一片都触发碎屑和声音。松开慢回弹吐司，它会一点点鼓回来。','I designed and coded the 3D toy. A poke makes a local dent, a grab squeezes a wider area, and holding deepens the press. Shell fragments break away with synchronized sound and crumbs. The toast slowly recovers when released.'))+
chapter(tr('同一个动作，五种反馈','Five responses to one gesture'),tr('除了脆皮和慢回弹，还有抓紧时冒泡的碳酸、捏过的地方会发亮的荧光，以及松手后还会晃动的软糯。也可以上传图片，自动抠图或手动圈选，把喜欢的图案变成捏捏。','Alongside brittle shells and slow rebound, there are sparkling bubbles, glowing pressure marks and a soft wobble. Upload a photo and use the automatic cutout or trace a shape to make your own toy.'))+
chapter(tr('想捏就捏，碎了也没关系','Crack it again'),tr('按「#」复原，或按「随机」换一款。在 TapTap 搜索「捏捏来电」就能玩。','Press # to reset or try a random toy. Search for 捏捏来电 on TapTap.'))+tapLink()


d.innerHTML='<div class="reading"><div class="readerbar">'+catalog()[part][+en]+'<button id="close">'+tr('返回作品集','Back to portfolio')+'　×</button></div><article>'+credit(part)+body+'</article></div>'
q('#close').onclick=()=>d.close();d.showModal();d.scrollTop=0
}
const roles=[
['fr.png','产品经理','Product Manager','2026.01 – 2026.06','无锡 · 访谈、PRD、Webhook','Wuxi · Interviews, PRDs, webhooks'],
['wmo.svg','科学与技术支持实习生','Science & Technology Intern','2026.07 – 2027.01','日内瓦 · 英文协作、数据核验','Geneva · Coordination and data checks'],
['jd.ico','运营实习生','Operations Intern','2024.11 – 2025.04','招聘数据分析、指标核查','Recruiting analytics and metric checks'],
['co1.png','项目助理','Project Assistant','2026.07 – 至今','远程 · 市场研究、财务建模','Remote · Market research and financial modelling'],
['capital.png','投后管理实习生','Portfolio Management Intern','2023.06 – 2023.10','财务分析、季度访谈','Financial analysis and quarterly interviews']];
function experience(){return [jobs[0],jobs[2],jobs[1],jobs[3],['中信建投资本','China Capital Management','2023','跟踪被投企业财务报表和经营指标，参与季度访谈，向企业负责人核实业绩变化原因，整理经营进展与风险要点。','Reviewed financial statements and operating metrics, joined quarterly interviews and summarized performance drivers and risks.']].map(([zh,eng,_,c,e],k)=>{let [logo,z,r,date,place,city]=roles[[1,3,0,2,4][k]];return '<div class="entry job"><button data-part="'+k+'" aria-expanded="'+(k===part)+'"><img src="'+logo+'" alt=""><span>'+tr(zh,eng)+'<em>'+tr(z,r)+'</em></span><small>'+date.replace('至今',tr('至今','Present'))+' '+(k===part?'−':'+')+'</small></button>'+(k===part?'<p>'+tr(c,e)+'</p>':'')+'</div>'}).join('')}
const skillNotes=[
['用 SQL 比对模型回复与人工核验记录。','I compare model outputs with manual reviews using SQL.'],
['用 AI 辅助编程探索「捏捏来电」的按压反馈。','Exploring tactile feedback in Nienie Calling with AI-assisted coding.'],
['从六岁开始学习中国古典舞，大学加入舞蹈团。','I started classical Chinese dance at six and joined my university troupe.'],
['K-pop 舞蹈与节奏','K-pop dance and rhythm'],['说唱音乐','Rap music'],['单板滑雪','Snowboarding'],['从日内瓦出发，坐火车看欧洲。','Exploring Europe by train from Geneva.'],
['从交易案例出发，研究 Agent 何时应该继续追问。','Exploring when an agent should ask for more evidence.'],
['参与泰国、安哥拉等市场的投资可行性研究。','Investment feasibility research in Thailand and Angola.'],
['将市场供需分析用于投资项目收益测算。','Using market research to model investment returns.']];

function tapLink(){return '<a style="display:inline-block;color:white;background:#9c3451;padding:10px 18px;font:13px sans-serif;text-decoration:none;border-radius:28px" href="https://www.taptap.cn/search/'+encodeURIComponent('捏捏来电')+'" target="_blank" rel="noopener noreferrer">'+tr('去 TapTap 搜索 ↗','Find on TapTap ↗')+'</a>'}
