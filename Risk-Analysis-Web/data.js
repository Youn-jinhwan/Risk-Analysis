// 2025년 기본 데이터 - PDF 원본에서 추출
const DEFAULT_DATA_2025 = {
    sec1: [
        { id:'d1', title:'방사', rev:'10', date:'2025.11.25', note:'' },
        { id:'d2', title:'KP 합사', rev:'10', date:'2025.11.25', note:'' },
        { id:'d3', title:'KR-10 합사', rev:'10', date:'2025.11.25', note:'' },
        { id:'d4', title:'TWINE', rev:'10', date:'2025.11.25', note:'' },
        { id:'d5', title:'제직미싱', rev:'10', date:'2025.11.25', note:'' },
        { id:'d6', title:'3연 로프 제조', rev:'10', date:'2025.11.25', note:'' },
        { id:'d7', title:'8연로프제조', rev:'10', date:'2025.11.25', note:'' },
        { id:'d8', title:'포장', rev:'10', date:'2025.11.25', note:'' },
        { id:'d9', title:'출하', rev:'10', date:'2025.11.25', note:'' },
        { id:'d10', title:'가공', rev:'10', date:'2025.11.25', note:'' },
        { id:'d11', title:'코팅', rev:'10', date:'2025.11.25', note:'' },
        { id:'d12', title:'ROUND SLING', rev:'10', date:'2025.11.25', note:'' },
        { id:'d13', title:'12연로프 제조', rev:'10', date:'2025.11.25', note:'' },
        { id:'d14', title:'브레이드 로프', rev:'10', date:'2025.11.25', note:'' },
        { id:'d15', title:'콤프레셔', rev:'10', date:'2025.11.25', note:'' },
        { id:'d16', title:'사이로', rev:'10', date:'2025.11.25', note:'' },
        { id:'d17', title:'크레인', rev:'10', date:'2025.11.25', note:'' },
        { id:'d18', title:'보일러', rev:'10', date:'2025.11.25', note:'' },
        { id:'d19', title:'공무반', rev:'10', date:'2025.11.25', note:'' },
        { id:'d20', title:'교육장', rev:'10', date:'2025.11.25', note:'' },
        { id:'d21', title:'사무실/경비', rev:'10', date:'2025.11.25', note:'' },
        { id:'d22', title:'기숙사', rev:'10', date:'2025.11.25', note:'' },
        { id:'d23', title:'샤워실/탈의실', rev:'10', date:'2025.11.25', note:'' },
        { id:'d24', title:'식당', rev:'10', date:'2025.11.25', note:'' },
        { id:'d25', title:'배전실', rev:'10', date:'2025.11.25', note:'' },
        { id:'d26', title:'시험실', rev:'10', date:'2025.11.25', note:'' },
        { id:'d27', title:'전산', rev:'10', date:'2025.11.25', note:'' },
        { id:'d28', title:'로봇 도핑 설비', rev:'7', date:'2025.11.25', note:'' },
        { id:'d29', title:'차량운행', rev:'6', date:'2025.11.25', note:'' },
        { id:'d30', title:'얀코팅', rev:'4', date:'2025.11.25', note:'' },
        { id:'d31', title:'폐기물장', rev:'3', date:'2025.11.25', note:'' },
        { id:'d32', title:'청소작업', rev:'2', date:'2025.11.25', note:'' },
        { id:'d33', title:'설비 해체 이관 및 신규설치', rev:'2', date:'2025.11.25', note:'' },
        { id:'d34', title:'대외 AS 활동', rev:'1', date:'2025.11.25', note:'' },
        { id:'d35', title:'야간 작업', rev:'1', date:'2025.11.25', note:'' }
    ],
    sec2: [
        {
            id:'c1', name:'DSR주식회사', ceo:'홍석빈',
            address:'(46753) 부산광역시 강서구 녹산산업중로 192번길 7(송정동)',
            tel:'979-0554', fax:'979-0606', bizNo:'907-00-770591',
            workers:'82명 (남68, 여14)', industry:'제조업',
            disasters: [
                { year:'2025', count:82, total:0, crush:0, fall:0, drop:0, etc:0, rate:'0.0%' },
                { year:'2024', count:87, total:1, crush:1, fall:0, drop:0, etc:0, rate:'1.1%' },
                { year:'2023', count:84, total:2, crush:0, fall:0, drop:1, etc:1, rate:'2.4%' }
            ],
            vulnerable: [
                { type:'외국인', count:'4명', desc:'합사 <얀에의한 손가락 부상 위험 및 설비에 협착될 위험>' },
                { type:'임시직', count:'0명', desc:'없음' },
                { type:'일용직', count:'0명', desc:'없음' }
            ]
        },
        {
            id:'c2', name:'부흥산업', ceo:'이만재',
            address:'(46753) 부산광역시 강서구 녹산산업중로 192번길 7, DSR내',
            tel:'979-0681', fax:'979-0606', bizNo:'567-78-00104',
            workers:'13명 (남10, 여2)', industry:'제조업',
            disasters: [
                { year:'2025', count:13, total:0, crush:0, fall:0, drop:0, etc:0, rate:'0.0%' },
                { year:'2024', count:13, total:1, crush:0, fall:0, drop:0, etc:1, rate:'7.7%' },
                { year:'2023', count:14, total:1, crush:1, fall:0, drop:0, etc:0, rate:'7.1%' }
            ],
            vulnerable: [
                { type:'외국인', count:'2명', desc:'가공,출하 <전동 지게차 및 칼 사용 부주의에 의한 사고위험>' },
                { type:'임시직', count:'0명', desc:'없음' },
                { type:'일용직', count:'0명', desc:'없음' }
            ]
        },
        {
            id:'c3', name:'동산실업', ceo:'황병권',
            address:'(46753) 부산광역시 강서구 녹산산업중로 192번길 7, DSR내',
            tel:'979-0681', fax:'979-0606', bizNo:'606-32-98865',
            workers:'7명 (남7)', industry:'제조업',
            disasters: [
                { year:'2025', count:7, total:1, crush:1, fall:0, drop:0, etc:0, rate:'14.3%' },
                { year:'2024', count:7, total:0, crush:0, fall:0, drop:0, etc:0, rate:'0.0%' },
                { year:'2023', count:7, total:0, crush:0, fall:0, drop:0, etc:0, rate:'0.0%' }
            ],
            vulnerable: [
                { type:'외국인', count:'1명', desc:'없음' },
                { type:'임시직', count:'0명', desc:'없음' },
                { type:'일용직', count:'0명', desc:'없음' }
            ]
        }
    ],
    sec3: [], // Loaded from data_sec3.js
    sec4: [], // Loaded from data_sec4.js
    sec5: [
        { id:'i1', target:'브레이드', situation:'발판끝단에서 미끄러짐', p1:2, s1:4, r1:8, measure:'발판끝단에 페인트 도색', dueDate:'즉시', p2:1, s2:2, r2:2, note:'' },
        { id:'i2', target:'브레이드', situation:'설비에 보빈 교체 중 하부 공간으로 추락할 위험', p1:2, s1:4, r1:8, measure:'보빈교체 작업 접근시 안전 경광등 울림', dueDate:'즉시', p2:1, s2:2, r2:2, note:'' },
        { id:'i3', target:'브레이드', situation:'발빠짐 위험', p1:2, s1:4, r1:8, measure:'발빠짐 주의 스티커 부착', dueDate:'즉시', p2:1, s2:2, r2:2, note:'' },
        { id:'i4', target:'브레이드', situation:'손미끌림 위험', p1:2, s1:4, r1:8, measure:'손미끌림시 예방을 해주는 전용 케이스 제작', dueDate:'즉시', p2:1, s2:2, r2:2, note:'' },
        { id:'i5', target:'브레이드', situation:'얀 교체 작업중 칼날에 손이 베일 위험', p1:2, s1:4, r1:8, measure:'착용감이 좋고 CUT LEVEL이 높은 장갑으로 제공함', dueDate:'즉시', p2:1, s2:2, r2:2, note:'' },
        { id:'i6', target:'브레이드', situation:'칼작업시 베임 위험', p1:2, s1:4, r1:8, measure:'작업자가 칼작업시에는 반드시 절단방지 장갑 착용하도록 함', dueDate:'즉시', p2:1, s2:2, r2:2, note:'' },
        { id:'i7', target:'식당', situation:'작업자의 주의부족으로 인한 기름 화재(튀김기)', p1:3, s1:3, r1:9, measure:'레이저 온도 측정 및 자동 소화장치 설치', dueDate:'12월22일', p2:1, s2:1, r2:1, note:'' },
        { id:'i8', target:'', situation:'안전사고시 조치가 늦을 위험', p1:3, s1:3, r1:9, measure:'현장 책임자 각 1명씩 선임하여 교육 수료 함', dueDate:'12월 11일', p2:1, s2:2, r2:2, note:'' },
        { id:'i9', target:'야간작업', situation:'야간작업 단독 작업시 안전사고 대응의 위험성', p1:4, s1:2, r1:8, measure:'관리감독자의 야간작업시 인원점검의 횟수 강화', dueDate:'12월 11일', p2:1, s2:2, r2:2, note:'' },
        { id:'i10', target:'', situation:'설비수리를 자체적으로 하다가 사고날 위험', p1:2, s1:4, r1:8, measure:'야간 수리 불가하도록 규정하고, 필요시 LOTO 절차 준수하여 작업함', dueDate:'즉시', p2:2, s2:2, r2:4, note:'' }
    ],
    sec6: [
        { id:'a1', dept:'DSR주식회사', role:'대표자', name:'홍석빈', signature:'' },
        { id:'a2', dept:'부흥산업', role:'대표자', name:'이만재', signature:'' },
        { id:'a3', dept:'동산실업', role:'대표자', name:'황병권', signature:'' },
        { id:'a4', dept:'총무관리팀', role:'안전관리자', name:'', signature:'' },
        { id:'a5', dept:'생산팀', role:'현장책임자', name:'', signature:'' }
    ],
    sec5Date: '2025.12.10'
};

function getDefaultDataForYear(year) {
    if (year === '2025') return JSON.parse(JSON.stringify(DEFAULT_DATA_2025));
    if (year === '2026') {
        const base = JSON.parse(JSON.stringify(DEFAULT_DATA_2025));
        
        // 1. Update dates in sec1 (문서목록)
        if (base.sec1) {
            base.sec1.forEach(item => {
                if (item.date && item.date.startsWith('2025')) {
                    item.date = item.date.replace('2025', '2026');
                }
            });
        }
        
        // 2. Shift disasters in sec2 (위험요인 자기관리)
        if (base.sec2) {
            base.sec2.forEach(co => {
                const d2025 = co.disasters.find(d => d.year === '2025') || { count: co.workers.replace(/명.*/, '') || 0, total: 0, crush: 0, fall: 0, drop: 0, etc: 0, rate: '0.0%' };
                const d2024 = co.disasters.find(d => d.year === '2024') || { count: 0, total: 0, crush: 0, fall: 0, drop: 0, etc: 0, rate: '0.0%' };
                
                co.disasters = [
                    { year: '2026', count: d2025.count, total: 0, crush: 0, fall: 0, drop: 0, etc: 0, rate: '0.0%' },
                    { year: '2025', count: d2025.count, total: d2025.total, crush: d2025.crush, fall: d2025.fall, drop: d2025.drop, etc: d2025.etc, rate: d2025.rate },
                    { year: '2024', count: d2024.count, total: d2024.total, crush: d2024.crush, fall: d2024.fall, drop: d2024.drop, etc: d2024.etc, rate: d2024.rate }
                ];
            });
        }
        
        // 3. Update dates in sec4 (위험성 평가서)
        if (base.sec4) {
            base.sec4.forEach(doc => {
                if (doc.date && doc.date.startsWith('2025')) {
                    doc.date = doc.date.replace('2025', '2026');
                }
            });
        }
        
        // 4. Update sec5Date
        if (base.sec5Date && base.sec5Date.startsWith('2025')) {
            base.sec5Date = base.sec5Date.replace('2025', '2026');
        }
        
        return base;
    }
    // 다른 연도 (2021-2024)
    return {
        sec1: [], sec2: [], sec3: [], sec4: [], sec5: [], sec6: [],
        sec5Date: year + '.01.01'
    };
}

function cloneDataForNextYear(src, targetYear) {
    if (!src) return { sec1: [], sec2: [], sec3: [], sec4: [], sec5: [], sec6: [], sec5Date: targetYear + '.01.01' };
    const base = JSON.parse(JSON.stringify(src));
    const srcYear = String(parseInt(targetYear) - 1);
    
    // 1. Update dates in sec1
    if (base.sec1) {
        base.sec1.forEach(item => {
            if (item.date && item.date.startsWith(srcYear)) {
                item.date = item.date.replace(srcYear, targetYear);
            }
        });
    }
    
    // 2. Shift disasters in sec2
    if (base.sec2) {
        base.sec2.forEach(co => {
            const dPrev = co.disasters.find(d => d.year === srcYear) || { count: co.workers.replace(/명.*/, '') || 0, total: 0, crush: 0, fall: 0, drop: 0, etc: 0, rate: '0.0%' };
            const dPrev2 = co.disasters.find(d => d.year === String(parseInt(srcYear)-1)) || { count: 0, total: 0, crush: 0, fall: 0, drop: 0, etc: 0, rate: '0.0%' };
            
            co.disasters = [
                { year: targetYear, count: dPrev.count, total: 0, crush: 0, fall: 0, drop: 0, etc: 0, rate: '0.0%' },
                { year: srcYear, count: dPrev.count, total: dPrev.total, crush: dPrev.crush, fall: dPrev.fall, drop: dPrev.drop, etc: dPrev.etc, rate: dPrev.rate },
                { year: String(parseInt(srcYear)-1), count: dPrev2.count, total: dPrev2.total, crush: dPrev2.crush, fall: dPrev2.fall, drop: dPrev2.drop, etc: dPrev2.etc, rate: dPrev2.rate }
            ];
        });
    }
    
    // 3. Update dates in sec4
    if (base.sec4) {
        base.sec4.forEach(doc => {
            if (doc.date && doc.date.startsWith(srcYear)) {
                doc.date = doc.date.replace(srcYear, targetYear);
            }
        });
    }
    
    // 4. Update sec5Date
    if (base.sec5Date && base.sec5Date.startsWith(srcYear)) {
        base.sec5Date = base.sec5Date.replace(srcYear, targetYear);
    }
    
    return base;
}
