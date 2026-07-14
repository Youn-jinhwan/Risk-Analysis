// === STATE ===
const S = { year:'2025', section:'sec-1', data:{} };
let sigCtx=null, sigDrawing=false, sigRowId=null;

// === INIT ===
document.addEventListener('DOMContentLoaded', () => {
    ['2021','2022','2023','2024','2025','2026','2027','2028','2029','2030'].forEach(y => {
        S.data[y] = getDefaultDataForYear(y);
    });
    const saved = localStorage.getItem('dsr_risk_v4');
    if(saved) {
        try { 
            Object.assign(S.data, JSON.parse(saved)); 
        } catch(e){}
    }
    // Auto-clone 2026 from 2025 if 2026 is empty
    if (!S.data['2026'] || !S.data['2026'].sec1 || S.data['2026'].sec1.length === 0) {
        S.data['2026'] = cloneDataForNextYear(S.data['2025'], '2026');
        save();
    }
    initUI(); renderAll(); initSigPad();
});

function save() { localStorage.setItem('dsr_risk_v4', JSON.stringify(S.data)); }
function D() { return S.data[S.year]; }
function uid() { return '_'+Math.random().toString(36).substr(2,8); }
function riskClass(v) { v=parseInt(v)||0; return v>=7?'risk-high':v>=4?'risk-med':v>0?'risk-low':''; }

// === UI INIT ===
function initUI() {
    const ys = document.getElementById('yearSelect');
    ys.value = S.year;
    ys.onchange = e => { S.year=e.target.value; document.getElementById('headerYearBadge').textContent=S.year+'년'; renderAll(); };
    document.querySelectorAll('.nav-btn').forEach(b => b.onclick = () => {
        document.querySelectorAll('.nav-btn').forEach(x=>x.classList.remove('active'));
        document.querySelectorAll('.page-section').forEach(x=>x.classList.remove('active'));
        b.classList.add('active');
        document.getElementById(b.dataset.target).classList.add('active');
        document.getElementById('currentSectionTitle').textContent = b.dataset.title;
        S.section = b.dataset.target;
    });
    const sb=document.getElementById('sidebar'), ov=document.getElementById('sidebarOverlay');
    document.getElementById('mobileMenuBtn').onclick = () => { sb.classList.add('open'); ov.classList.add('active'); };
    ov.onclick = () => { sb.classList.remove('open'); ov.classList.remove('active'); };
    document.getElementById('exportCurrentBtn').onclick = exportCurrent;
    document.getElementById('exportAllBtn').onclick = exportAll;
    
    // Copy Previous Year Data
    document.getElementById('copyPrevYearBtn').onclick = () => {
        const currentYear = S.year;
        const prevYear = String(parseInt(currentYear) - 1);
        const prevData = S.data[prevYear];
        if (!prevData || !prevData.sec1 || prevData.sec1.length === 0) {
            alert(prevYear + '년도 데이터가 비어있거나 존재하지 않아 복사할 수 없습니다.');
            return;
        }
        if (confirm(prevYear + '년도의 데이터를 복사하여 ' + currentYear + '년도 기초 자료로 설정하시겠습니까?\n(기존에 설정된 ' + currentYear + '년도 데이터가 덮어씌워집니다.)')) {
            S.data[currentYear] = cloneDataForNextYear(prevData, currentYear);
            save();
            renderAll();
            alert(prevYear + '년도 데이터가 복사 및 이월되어 반영되었습니다.');
        }
    };
}

// === RENDER ALL ===
function renderAll() { renderSec1(); renderSec2(); renderSec3(); renderSec4(); renderSec5(); renderSec6(); }

// === SEC1: 문서목록 ===
function renderSec1() {
    const tb = document.getElementById('tbody-sec1'); tb.innerHTML='';
    (D().sec1||[]).forEach((r,i) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `<td class="center">${i+1}</td>
            <td><input type="text" value="${r.title||''}" data-f="title"></td>
            <td><input type="text" value="${r.rev||''}" data-f="rev" style="text-align:center"></td>
            <td><input type="text" value="${r.date||''}" data-f="date"></td>
            <td><input type="text" value="${r.note||''}" data-f="note"></td>
            <td class="center"><button class="btn-icon delete" onclick="app.del('sec1','${r.id}')"><i class="fa-solid fa-trash"></i></button></td>`;
        tr.querySelectorAll('input').forEach(inp => inp.oninput = () => { r[inp.dataset.f]=inp.value; save(); });
        tb.appendChild(tr);
    });
}

// === SEC2: 위험요인 자기관리 (사업장별 카드) ===
function renderSec2() {
    const c = document.getElementById('sec2-container'); c.innerHTML='';
    (D().sec2||[]).forEach(co => {
        const div = document.createElement('div'); div.className='card glass';
        div.innerHTML = `<div class="sub-card-header"><h3>≪위험성 평가≫ ${co.name||'사업장'}</h3>
            <button class="btn btn-danger" onclick="app.del('sec2','${co.id}')"><i class="fa-solid fa-trash"></i> 삭제</button></div>
            <h4 style="margin:8px 0 6px;font-size:0.9rem">① 사업장 개요</h4>
            <div class="company-info-grid">
                <div><label>사업장명</label><input class="info-input" value="${co.name||''}" data-f="name"></div>
                <div><label>대표자</label><input class="info-input" value="${co.ceo||''}" data-f="ceo"></div>
                <div class="full"><label>소재지</label><input class="info-input" value="${co.address||''}" data-f="address"></div>
                <div><label>TEL</label><input class="info-input" value="${co.tel||''}" data-f="tel"></div>
                <div><label>FAX</label><input class="info-input" value="${co.fax||''}" data-f="fax"></div>
                <div><label>사업자번호</label><input class="info-input" value="${co.bizNo||''}" data-f="bizNo"></div>
                <div><label>근로자수</label><input class="info-input" value="${co.workers||''}" data-f="workers"></div>
                <div><label>업 종</label><input class="info-input" value="${co.industry||''}" data-f="industry"></div>
            </div>
            <h4 style="margin:12px 0 6px;font-size:0.9rem">② 재해발생현황 (최근 3년간)</h4>
            <div class="table-responsive"><table class="data-table disaster-table"><thead><tr>
                <th>년도</th><th>근로자수</th><th>계</th><th>협착</th><th>전도</th><th>추락</th><th>기타</th><th>재해율</th>
            </tr></thead><tbody>${(co.disasters||[]).map((d, d_idx)=>`<tr>
                <td class="center" style="font-size:0.85rem">${d.year}년</td>
                <td class="center"><input type="number" class="dis-input" value="${d.count||0}" data-didx="${d_idx}" data-f="count" style="width:55px;text-align:center"></td>
                <td class="center" id="total-${co.id}-${d_idx}" style="font-weight:bold">${d.total||0}</td>
                <td class="center"><input type="number" class="dis-input" value="${d.crush||0}" data-didx="${d_idx}" data-f="crush" style="width:45px;text-align:center"></td>
                <td class="center"><input type="number" class="dis-input" value="${d.fall||0}" data-didx="${d_idx}" data-f="fall" style="width:45px;text-align:center"></td>
                <td class="center"><input type="number" class="dis-input" value="${d.drop||0}" data-didx="${d_idx}" data-f="drop" style="width:45px;text-align:center"></td>
                <td class="center"><input type="number" class="dis-input" value="${d.etc||0}" data-didx="${d_idx}" data-f="etc" style="width:45px;text-align:center"></td>
                <td class="center" id="rate-${co.id}-${d_idx}" style="font-size:0.8rem;font-weight:bold">${d.rate||'0.0%'}</td></tr>`).join('')}</tbody></table></div>
            <h4 style="margin:12px 0 6px;font-size:0.9rem">③ 취약계층 근로자 현황</h4>
            <div class="table-responsive"><table class="data-table"><thead><tr>
                <th>구분</th><th>근로자수</th><th>주요작업 내용 및 위험요인</th>
            </tr></thead><tbody>${(co.vulnerable||[]).map((v, v_idx)=>`<tr>
                <td class="center" style="font-weight:bold;font-size:0.85rem;width:80px">${v.type}</td>
                <td class="center"><input type="text" class="vul-input" value="${v.count||''}" data-vidx="${v_idx}" data-f="count" style="width:60px;text-align:center"></td>
                <td><input type="text" class="vul-input" value="${v.desc||''}" data-vidx="${v_idx}" data-f="desc" style="width:100%"></td></tr>`).join('')}</tbody></table></div>`;
        
        div.querySelectorAll('.info-input').forEach(inp => inp.oninput = () => { co[inp.dataset.f]=inp.value; save(); });
        
        div.querySelectorAll('.dis-input').forEach(inp => {
            inp.oninput = () => {
                const d = co.disasters[parseInt(inp.dataset.didx)];
                if (d) {
                    d[inp.dataset.f] = parseInt(inp.value) || 0;
                    // Recalculate total and rate
                    const cnt = parseInt(d.count) || 0;
                    d.total = (parseInt(d.crush)||0) + (parseInt(d.fall)||0) + (parseInt(d.drop)||0) + (parseInt(d.etc)||0);
                    d.rate = cnt > 0 ? ((d.total / cnt) * 100).toFixed(1) + '%' : '0.0%';
                    document.getElementById(`total-${co.id}-${inp.dataset.didx}`).textContent = d.total;
                    document.getElementById(`rate-${co.id}-${inp.dataset.didx}`).textContent = d.rate;
                    save();
                }
            };
        });
        
        div.querySelectorAll('.vul-input').forEach(inp => {
            inp.oninput = () => {
                const v = co.vulnerable[parseInt(inp.dataset.vidx)];
                if (v) {
                    v[inp.dataset.f] = inp.value;
                    save();
                }
            };
        });
        
        c.appendChild(div);
    });
}

// === SEC3: 안전보건상 위험 정보 (공정별 카드) ===
function renderSec3() {
    const c = document.getElementById('sec3-container'); c.innerHTML='';
    (D().sec3||[]).forEach(p => {
        const div = document.createElement('div'); div.className='card glass';
        
        let stepsHtml = (p.steps||[]).map((s, si) => `<tr>
            <td class="center"><input type="text" class="step-input" value="${s.order||''}" data-si="${si}" data-f="order" style="width:40px;text-align:center"></td>
            <td><input type="text" class="step-input" value="${s.name||''}" data-si="${si}" data-f="name"></td>
            <td><input type="text" class="step-input" value="${s.equip||''}" data-si="${si}" data-f="equip"></td>
            <td class="center"><input type="text" class="step-input" value="${s.qty||''}" data-si="${si}" data-f="qty" style="width:50px;text-align:center"></td>
            <td class="center"><input type="text" class="step-input" value="${s.time||''}" data-si="${si}" data-f="time" style="width:60px;text-align:center"></td>
            <td><input type="text" class="step-input" value="${s.chem||''}" data-si="${si}" data-f="chem"></td>
            <td class="center"><input type="text" class="step-input" value="${s.chemQty||''}" data-si="${si}" data-f="chemQty" style="width:60px;text-align:center"></td>
            <td class="center"><input type="text" class="step-input" value="${s.chemTime||''}" data-si="${si}" data-f="chemTime" style="width:60px;text-align:center"></td>
            <td class="center"><button class="btn-icon delete" onclick="app.delStep('${p.id}',${si})"><i class="fa-solid fa-trash"></i></button></td>
        </tr>`).join('');
        
        div.innerHTML = `<div class="sub-card-header">
            <h3><i class="fa-solid fa-gear"></i> 안전보건상 위험 정보 - ${p.process||''}</h3>
            <button class="btn btn-danger" onclick="app.del('sec3','${p.id}')"><i class="fa-solid fa-trash"></i></button></div>
            <div class="process-header-grid">
                <div><label>평가공정명:</label> <input class="info-input" value="${p.process||''}" data-f="process"></div>
                <div><label>원재료:</label> <input class="info-input" value="${p.rawMaterial||''}" data-f="rawMaterial"></div>
                <div><label>평가대상:</label> <input class="info-input" value="${p.target||''}" data-f="target"></div>
                <div><label>근로자수:</label> <input class="info-input" value="${p.workerCount||''}" data-f="workerCount"></div>
                <div><label>생산품:</label> <input class="info-input" value="${p.product||''}" data-f="product"></div>
                <div><label>재해사례:</label> <input class="info-input" value="${p.disasterHistory||''}" data-f="disasterHistory"></div>
            </div>
            <div class="table-responsive"><table class="data-table"><thead><tr>
                <th>순서</th><th>작업(공정)명</th><th>기계·기구/설비명</th><th>수량</th><th>작업시간</th>
                <th>화학물질명</th><th>취급량/일</th><th>취급시간</th><th class="col-action">관리</th>
            </tr></thead><tbody>${stepsHtml}</tbody></table></div>
            <button class="btn btn-add" style="margin-top:8px" onclick="app.addStep('${p.id}')"><i class="fa-solid fa-plus"></i> 작업공정 추가</button>
            <div style="margin-top:10px;font-size:0.82rem;color:#64748b;display:flex;flex-wrap:wrap;gap:12px;align-items:center">
                <label><input type="checkbox" class="chk-input" data-f="shiftWork" ${p.shiftWork?'checked':''}> 교대작업</label>
                <label><input type="checkbox" class="chk-input" data-f="safetyPermit" ${p.safetyPermit?'checked':''}> 안전작업허가</label>
                <label><input type="checkbox" class="chk-input" data-f="envMeasure" ${p.envMeasure?'checked':''}> 작업환경측정</label>
                <label><input type="checkbox" class="chk-input" data-f="specialEdu" ${p.specialEdu?'checked':''}> 특별안전교육</label>
                <label><input type="checkbox" class="chk-input" data-f="healthCheck" ${p.healthCheck?'checked':''}> 특수건강검진</label>
            </div>`;
        
        div.querySelectorAll('.info-input').forEach(inp => inp.oninput = () => { p[inp.dataset.f]=inp.value; save(); });
        div.querySelectorAll('.step-input').forEach(inp => {
            inp.oninput = () => {
                const step = p.steps[parseInt(inp.dataset.si)];
                if (step) { step[inp.dataset.f] = inp.value; save(); }
            };
        });
        div.querySelectorAll('.chk-input').forEach(chk => {
            chk.onchange = () => { p[chk.dataset.f] = chk.checked; save(); };
        });
        
        c.appendChild(div);
    });
}

// === SEC4: 위험성 평가서 (문서별 카드) ===
function renderSec4() {
    const c = document.getElementById('sec4-container'); c.innerHTML='';
    (D().sec4||[]).forEach(doc => {
        const div = document.createElement('div'); div.className='card glass';
        let rowsHtml = (doc.rows||[]).map((r,i) => {
            const rv1=(parseInt(r.p1)||0)*(parseInt(r.s1)||0), rv2=(parseInt(r.p2)||0)*(parseInt(r.s2)||0);
            return `<tr>
                <td><input type="text" value="${r.process||''}" data-i="${i}" data-f="process"></td>
                <td><input type="text" value="${r.riskType||''}" data-i="${i}" data-f="riskType"></td>
                <td><input type="text" value="${r.situation||''}" data-i="${i}" data-f="situation"></td>
                <td style="font-size:0.75rem"><input type="text" value="${r.law||''}" data-i="${i}" data-f="law"></td>
                <td><input type="number" min="1" max="5" value="${r.p1||''}" data-i="${i}" data-f="p1" style="width:40px"></td>
                <td><input type="number" min="1" max="4" value="${r.s1||''}" data-i="${i}" data-f="s1" style="width:40px"></td>
                <td class="center"><span class="risk-val ${riskClass(rv1)}">${rv1||'-'}</span></td>
                <td><input type="text" value="${r.measure||''}" data-i="${i}" data-f="measure"></td>
                <td><input type="number" min="1" max="5" value="${r.p2||''}" data-i="${i}" data-f="p2" style="width:40px"></td>
                <td><input type="number" min="1" max="4" value="${r.s2||''}" data-i="${i}" data-f="s2" style="width:40px"></td>
                <td class="center"><span class="risk-val ${riskClass(rv2)}">${rv2||'-'}</span></td>
                <td class="center"><button class="btn-icon delete" onclick="app.delAssRow('${doc.id}','${r.id}')"><i class="fa-solid fa-trash"></i></button></td>`;
        }).join('');

        div.innerHTML = `<div class="sub-card-header">
            <h3>문서번호 ${doc.docNo||''} | 평가대상: ${doc.target||''}</h3>
            <button class="btn btn-danger" onclick="app.del('sec4','${doc.id}')"><i class="fa-solid fa-trash"></i></button></div>
            <div class="doc-info" style="margin-bottom:12px">
                <span>평가일자: <strong>${doc.date||''}</strong></span>
                <span>평가자: <strong>${doc.evaluators||''}</strong></span>
                <span>평가구분: <strong>${doc.evalType||''}</strong></span>
            </div>
            <div style="font-size:0.82rem;color:#64748b;margin-bottom:10px">관련근거: ${doc.criteria||''}</div>
            <div class="table-responsive"><table class="data-table assessment-table"><thead>
                <tr><th rowspan="2">세부공정</th><th rowspan="2">위험분류</th><th rowspan="2">위험발생 상황 및 결과</th>
                <th rowspan="2">관련근거(법규기준)</th><th colspan="3">현재위험성</th><th rowspan="2">감소대책</th>
                <th colspan="3">감소 대책 조치</th><th rowspan="2" class="col-action">관리</th></tr>
                <tr><th class="col-sm">가능성</th><th class="col-sm">중대성</th><th class="col-sm">위험성</th>
                <th class="col-sm">가능성</th><th class="col-sm">중대성</th><th class="col-sm">위험성</th></tr>
            </thead><tbody>${rowsHtml}</tbody></table></div>
            <button class="btn btn-add" style="margin-top:10px" onclick="app.addAssRow('${doc.id}')"><i class="fa-solid fa-plus"></i> 위험요인 추가</button>`;
        // Bind inputs
        div.querySelectorAll('input[data-i]').forEach(inp => {
            inp.oninput = () => {
                const row = doc.rows[parseInt(inp.dataset.i)];
                if(row) { row[inp.dataset.f] = inp.value; save(); }
                if(['p1','s1','p2','s2'].includes(inp.dataset.f)) renderSec4(); // recalc
            };
        });
        c.appendChild(div);
    });
}

// === SEC5: 개선대책 ===
function renderSec5() {
    const tb = document.getElementById('tbody-sec5'); tb.innerHTML='';
    const dateInp = document.getElementById('sec5-date');
    if(D().sec5Date) dateInp.value = D().sec5Date;
    dateInp.oninput = () => { D().sec5Date = dateInp.value; save(); };
    (D().sec5||[]).forEach((r,i) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `<td class="center">${i+1}</td>
            <td><input type="text" value="${r.target||''}" data-f="target"></td>
            <td><input type="text" value="${r.situation||''}" data-f="situation"></td>
            <td><input type="number" value="${r.p1||''}" data-f="p1" style="width:40px"></td>
            <td><input type="number" value="${r.s1||''}" data-f="s1" style="width:40px"></td>
            <td class="center"><span class="risk-val ${riskClass(r.r1)}">${r.r1||'-'}</span></td>
            <td><input type="text" value="${r.measure||''}" data-f="measure"></td>
            <td><input type="text" value="${r.dueDate||''}" data-f="dueDate" style="width:80px"></td>
            <td><input type="number" value="${r.p2||''}" data-f="p2" style="width:40px"></td>
            <td><input type="number" value="${r.s2||''}" data-f="s2" style="width:40px"></td>
            <td class="center"><span class="risk-val ${riskClass(r.r2)}">${r.r2||'-'}</span></td>
            <td><input type="text" value="${r.note||''}" data-f="note"></td>
            <td class="center"><button class="btn-icon delete" onclick="app.del('sec5','${r.id}')"><i class="fa-solid fa-trash"></i></button></td>`;
        tr.querySelectorAll('input').forEach(inp => inp.oninput = () => {
            r[inp.dataset.f] = inp.value;
            if(['p1','s1','p2','s2'].includes(inp.dataset.f)) {
                r.r1 = (parseInt(r.p1)||0)*(parseInt(r.s1)||0);
                r.r2 = (parseInt(r.p2)||0)*(parseInt(r.s2)||0);
                renderSec5();
            }
            save();
        });
        tb.appendChild(tr);
    });
}

// === SEC6: 참석인원명부 ===
function renderSec6() {
    const tb = document.getElementById('tbody-sec6'); tb.innerHTML='';
    (D().sec6||[]).forEach((r,i) => {
        const tr = document.createElement('tr');
        const sigHtml = r.signature
            ? `<img src="${r.signature}" class="sig-img" onclick="app.openSig('${r.id}','${r.name||''}')" title="클릭하여 다시 서명">`
            : `<button class="btn-sign" onclick="app.openSig('${r.id}','${r.name||'참석자'}')">서명하기</button>`;
        tr.innerHTML = `<td class="center">${i+1}</td>
            <td><input type="text" value="${r.dept||''}" data-f="dept"></td>
            <td><input type="text" value="${r.role||''}" data-f="role"></td>
            <td><input type="text" value="${r.name||''}" data-f="name"></td>
            <td class="center">${sigHtml}</td>
            <td class="center"><button class="btn-icon delete" onclick="app.del('sec6','${r.id}')"><i class="fa-solid fa-trash"></i></button></td>`;
        tr.querySelectorAll('input').forEach(inp => inp.oninput = () => { r[inp.dataset.f]=inp.value; save(); });
        tb.appendChild(tr);
    });
}

// === SIGNATURE PAD ===
function initSigPad() {
    const cv = document.getElementById('signaturePad');
    sigCtx = cv.getContext('2d');
    sigCtx.lineWidth=3; sigCtx.lineCap='round'; sigCtx.strokeStyle='#0f172a';
    const pos = e => { const rc=cv.getBoundingClientRect(); const t=e.touches?e.touches[0]:e; return {x:t.clientX-rc.left, y:t.clientY-rc.top}; };
    const start = e => { sigDrawing=true; const p=pos(e); sigCtx.beginPath(); sigCtx.moveTo(p.x,p.y); };
    const draw = e => { if(!sigDrawing)return; e.preventDefault(); const p=pos(e); sigCtx.lineTo(p.x,p.y); sigCtx.stroke(); };
    const stop = () => { sigDrawing=false; };
    cv.addEventListener('mousedown',start); cv.addEventListener('mousemove',draw);
    cv.addEventListener('mouseup',stop); cv.addEventListener('mouseout',stop);
    cv.addEventListener('touchstart',start,{passive:false}); cv.addEventListener('touchmove',draw,{passive:false});
    cv.addEventListener('touchend',stop);
}

// === APP API ===
const app = {
    // Add rows
    addDocRow() { D().sec1.push({id:uid(),title:'',rev:'',date:'',note:''}); save(); renderSec1(); },
    addCompany() {
        D().sec2.push({id:uid(),name:'',ceo:'',address:'',tel:'',fax:'',bizNo:'',workers:'',industry:'제조업',
            disasters:[{year:S.year,count:0,total:0,crush:0,fall:0,drop:0,etc:0,rate:'0%'}],
            vulnerable:[{type:'외국인',count:'0명',desc:''},{type:'임시직',count:'0명',desc:'없음'},{type:'일용직',count:'0명',desc:'없음'}]
        }); save(); renderSec2();
    },
    addProcessInfo() {
        D().sec3.push({id:uid(),process:'',rawMaterial:'',product:'',target:'',workerCount:'',
            steps:[{order:'1',name:'',equip:'',qty:'',time:'',chem:'',chemQty:'',chemTime:''}],
            disasterHistory:'없음',shiftWork:false,transport:'',safetyPermit:false,envMeasure:false,specialEdu:false,healthCheck:false
        }); save(); renderSec3();
    },
    addStep(processId) {
        const p = D().sec3.find(x => x.id === processId);
        if(p) {
            const orderStr = p.steps.length > 0 ? String(parseInt(p.steps[p.steps.length-1].order||0) + 1) : '1';
            p.steps.push({order: orderStr, name:'', equip:'', qty:'', time:'', chem:'', chemQty:'', chemTime:''});
            save(); renderSec3();
        }
    },
    delStep(processId, stepIdx) {
        if(!confirm('작업공정을 삭제하시겠습니까?')) return;
        const p = D().sec3.find(x => x.id === processId);
        if(p) { p.steps.splice(stepIdx, 1); save(); renderSec3(); }
    },
    addAssessmentDoc() {
        D().sec4.push({id:uid(),docNo:String((D().sec4||[]).length+1),date:S.year+'.11.24',target:'',
            evaluators:'',evalType:'정기',criteria:'가능성 최대 5점, 중대성 최대 4점, 감소 대책수립 기준 7점 이상',
            rows:[]
        }); save(); renderSec4();
    },
    addAssRow(docId) {
        const doc = D().sec4.find(d=>d.id===docId);
        if(doc) { doc.rows.push({id:uid(),process:'',riskType:'',situation:'',law:'',p1:'',s1:'',measure:'',p2:'',s2:'',note:''}); save(); renderSec4(); }
    },
    delAssRow(docId,rowId) {
        if(!confirm('삭제?')) return;
        const doc = D().sec4.find(d=>d.id===docId);
        if(doc) { doc.rows = doc.rows.filter(r=>r.id!==rowId); save(); renderSec4(); }
    },
    addImprovementRow() {
        D().sec5.push({id:uid(),target:'',situation:'',p1:'',s1:'',r1:0,measure:'',dueDate:'',p2:'',s2:'',r2:0,note:''});
        save(); renderSec5();
    },
    addAttendeeRow() { D().sec6.push({id:uid(),dept:'',role:'',name:'',signature:''}); save(); renderSec6(); },

    // Delete
    del(sec,id) {
        if(!confirm('삭제하시겠습니까?')) return;
        D()[sec] = D()[sec].filter(r=>r.id!==id); save(); renderAll();
    },

    // Signature
    openSig(id,name) {
        sigRowId=id;
        document.getElementById('sig-person-name').textContent = (name||'참석자')+'님의 서명';
        document.getElementById('signatureModal').classList.add('active');
        app.clearSignature();
    },
    closeSignatureModal() { document.getElementById('signatureModal').classList.remove('active'); sigRowId=null; },
    clearSignature() { const cv=document.getElementById('signaturePad'); sigCtx.clearRect(0,0,cv.width,cv.height); },
    saveSignature() {
        if(!sigRowId) return;
        const cv=document.getElementById('signaturePad'), blank=document.createElement('canvas');
        blank.width=cv.width; blank.height=cv.height;
        if(cv.toDataURL()===blank.toDataURL()) { alert('서명을 입력해주세요.'); return; }
        const row = D().sec6.find(r=>r.id===sigRowId);
        if(row) { row.signature=cv.toDataURL('image/png'); save(); renderSec6(); app.closeSignatureModal(); }
    },
    
    // Auto-register evaluators into attendance list
    syncEvaluators() {
        const evaluatorsSet = new Set();
        (D().sec4 || []).forEach(doc => {
            if (doc.evaluators) {
                doc.evaluators.split(',').forEach(name => {
                    const cleanName = name.trim();
                    if (cleanName) evaluatorsSet.add(cleanName);
                });
            }
        });
        
        if (evaluatorsSet.size === 0) {
            alert('등록된 위험성 평가서에서 평가자 이름을 찾을 수 없습니다.');
            return;
        }
        
        const personMap = {
            '홍석빈': { dept: 'DSR주식회사', role: '대표자' },
            '이만재': { dept: '부흥산업', role: '대표자' },
            '황병권': { dept: '동산실업', role: '대표자' },
            '윤진환': { dept: '총무관리팀', role: '안전관리자' },
            '오영균': { dept: '생산팀', role: '현장책임자' },
            '장학기': { dept: '동산실업', role: '공장장' },
            '김경희': { dept: '동산실업', role: '반장' }
        };
        
        let addedCount = 0;
        evaluatorsSet.forEach(name => {
            const exists = D().sec6.some(r => r.name === name);
            if (!exists) {
                const mapping = personMap[name] || { dept: '', role: '' };
                D().sec6.push({
                    id: uid(),
                    dept: mapping.dept,
                    role: mapping.role,
                    name: name,
                    signature: ''
                });
                addedCount++;
            }
        });
        
        if (addedCount > 0) {
            save();
            renderSec6();
            alert(`총 ${addedCount}명의 평가자가 참석인원명부에 추가되었습니다.`);
        } else {
            alert('모든 평가자가 이미 참석인원명부에 등록되어 있습니다.');
        }
    }
};
window.app = app;

// === PDF LOADING OVERLAY ===
function showLoading(msg) {
    let loader = document.getElementById('pdf-loader');
    if (!loader) {
        loader = document.createElement('div');
        loader.id = 'pdf-loader';
        loader.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(15,23,42,0.8);z-index:9999;display:flex;flex-direction:column;align-items:center;justify-content:center;color:white;font-size:1.2rem;font-weight:500;backdrop-filter:blur(3px);';
        loader.innerHTML = `<i class="fa-solid fa-spinner fa-spin" style="font-size:3.5rem;margin-bottom:20px;color:#3b82f6;"></i><span id="pdf-loader-text"></span>`;
        document.body.appendChild(loader);
    }
    document.getElementById('pdf-loader-text').textContent = msg;
    loader.style.display = 'flex';
}

function hideLoading() {
    const loader = document.getElementById('pdf-loader');
    if (loader) loader.style.display = 'none';
}

// === PDF EXPORT ===
function cloneForPrint(el) {
    const c = el.cloneNode(true);
    
    const origInputs = el.querySelectorAll('input, textarea');
    const cloneInputs = c.querySelectorAll('input, textarea');
    cloneInputs.forEach((inp, i) => {
        if (!origInputs[i]) return;
        const s = document.createElement('span');
        // Handle checkboxes
        if (origInputs[i].type === 'checkbox') {
            s.textContent = origInputs[i].checked ? '☑' : '☐';
        } else {
            s.textContent = origInputs[i].value || '-';
        }
        s.style.fontSize = '0.85rem';
        inp.parentNode.replaceChild(s, inp);
    });
    
    const origSelects = el.querySelectorAll('select');
    const cloneSelects = c.querySelectorAll('select');
    cloneSelects.forEach((sel, i) => {
        if (!origSelects[i]) return;
        const s = document.createElement('span');
        s.textContent = origSelects[i].options[origSelects[i].selectedIndex]?.text || '-';
        sel.parentNode.replaceChild(s, sel);
    });
    
    c.querySelectorAll('.btn-icon,.btn-add,.btn-add-block,.btn-danger,.btn-sign,.col-action').forEach(e=>e.remove());
    // Remove action header columns
    c.querySelectorAll('th').forEach(th => { if(th.textContent.trim()==='관리') th.remove(); });
    return c;
}

function pdfOpts(name) {
    return { margin:[8,8,8,8], filename:`${name}_${S.year}.pdf`,
        image:{type:'jpeg',quality:0.95}, html2canvas:{scale:2,useCORS:true,logging:false},
        jsPDF:{unit:'mm',format:'a4',orientation:'landscape'} };
}

function exportCurrent() {
    showLoading('현재 섹션 PDF 변환 중입니다. 잠시만 기다려주세요...');
    setTimeout(() => {
        const sec = document.getElementById(S.section);
        const clone = cloneForPrint(sec);
        const wrap = document.createElement('div');
        wrap.style.cssText = 'width:280mm;padding:15px;background:white;font-family:Noto Sans KR,sans-serif;font-size:13px;position:absolute;top:0;left:-9999px;';
        wrap.appendChild(clone);
        document.body.appendChild(wrap);
        const title = document.getElementById('currentSectionTitle').textContent;
        html2pdf().set(pdfOpts(title)).from(wrap).save().then(()=>{
            document.body.removeChild(wrap);
            hideLoading();
        }).catch(err => {
            console.error(err);
            alert('PDF 변환 오류: ' + err);
            hideLoading();
        });
    }, 100);
}

function exportAll() {
    showLoading('전체 보고서 PDF 변환 중입니다. 용량이 커서 최대 1분 정도 소요될 수 있습니다...');
    setTimeout(() => {
        const wrap = document.createElement('div');
        wrap.style.cssText = 'width:280mm;background:white;padding:10px;font-family:Noto Sans KR,sans-serif;font-size:13px;position:absolute;top:0;left:-9999px;';
        ['sec-1','sec-2','sec-3','sec-4','sec-5','sec-6'].forEach((id,i) => {
            const sec = document.getElementById(id);
            const clone = cloneForPrint(sec);
            const title = document.querySelector(`.nav-btn[data-target="${id}"]`).dataset.title;
            const h = document.createElement('h2');
            h.textContent = `${title} (${S.year})`;
            h.style.cssText = 'text-align:center;margin:16px 0;font-size:1.3rem;border-bottom:2px solid #1e293b;padding-bottom:8px';
            const s = document.createElement('div');
            if(i<5) s.style.pageBreakAfter='always';
            s.appendChild(h); s.appendChild(clone); wrap.appendChild(s);
        });
        document.body.appendChild(wrap);
        html2pdf().set(pdfOpts('4M_전체_위험성평가보고서')).from(wrap).save().then(()=>{
            document.body.removeChild(wrap);
            hideLoading();
        }).catch(err => {
            console.error(err);
            alert('PDF 변환 오류: ' + err);
            hideLoading();
        });
    }, 100);
}
