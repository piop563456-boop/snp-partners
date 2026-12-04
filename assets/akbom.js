/* 아껴봄 공통 스크립트: 상담 폼 */
(function(){
  const CFG=window.AKBOM||{};
  const f=document.getElementById('cf');if(!f)return;
  const $=s=>f.querySelector(s);
  // 관심 상품 기본 체크 (페이지별)
  (CFG.pick||[]).forEach(v=>{const i=f.querySelector(`input[name=pick][value="${v}"]`);if(i&&!i.disabled)i.checked=true;});
  // 사전승낙 심사 중: 휴대폰 상담만 잠금
  if(CFG.pending){const ph=f.querySelector('input[name=pick][value="휴대폰"]');if(ph){ph.disabled=true;ph.checked=false;ph.parentElement.title='사전승낙 완료 후 오픈';}}
  // 매장 QR 파라미터
  const shop=new URLSearchParams(location.search).get('s');
  f.addEventListener('submit',e=>{
    e.preventDefault();const err=document.getElementById('err');err.textContent='';
    const picks=[...f.querySelectorAll('input[name=pick]:checked')].map(i=>i.value);
    if(!f.name.value.trim()||!f.tel.value.trim()){err.textContent='이름과 연락처를 입력해 주세요.';return;}
    if(!picks.length){err.textContent='관심 있는 상품을 하나 이상 골라 주세요.';return;}
    if(!f.agree.checked){err.textContent='개인정보 수집·이용 동의(필수)에 체크해 주세요.';return;}
    const txt=`[아껴봄 상담 신청]\n이름: ${f.name.value.trim()}\n연락처: ${f.tel.value.trim()}\n사는 곳: ${f.area.value.trim()||'-'}\n관심 상품: ${picks.join(', ')}\n희망 시간: ${f.time.value}\n요청사항: ${f.memo.value.trim()||'-'}\n광고 수신: ${f.ad.checked?'동의':'미동의'}${shop?`\n추천 매장: ${shop}`:''}`;
    document.getElementById('out').textContent=txt;
    document.getElementById('smsgo').href='sms:01073574855?body='+encodeURIComponent(txt);
    document.getElementById('done').style.display='block';
  });
  document.getElementById('copy').onclick=()=>navigator.clipboard.writeText(document.getElementById('out').textContent).then(()=>document.getElementById('cmsg').textContent='복사됐어요',()=>document.getElementById('cmsg').textContent='길게 눌러 복사해 주세요');
})();
