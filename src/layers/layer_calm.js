// ===== 極巨大冒險：關閉鏡頭漂移、持續脈動、晃動，只留短暫的受擊閃光與小幅前衝 =====
{const st=document.createElement("style");st.textContent=`
.rd .rdcam,.rdcam{animation:none!important;transform:none!important}
.rdn2 .rdm2 img,.rdn2 .rdal2>div img,.rdn2 .rdb2 img,.rdn2 .rdm2.dmx3 img,.rdboss img,.rdb2 img{animation:none!important}
.rdn2 .rdm2.dmxgrow img{animation:dmgi 1.2s .2s both!important}
.rdn2 .lunge{animation:rdcl .5s ease-out!important}
.rdn2 .rdb2.atk,.rdb2.atk{animation:rdcl .5s ease-out!important}
.rdn2 .rdb2.hit,.rdb2.hit,.rdn2 .rdm2.shk,.rdm2.shk{animation:none!important}
.rdn2 .rdb2.hit img,.rdn2 .rdm2.shk img{animation:rdhf .45s ease-out!important}
@keyframes rdcl{0%,100%{transform:none}35%{transform:translateX(10px)}}
@keyframes rdhf{0%,100%{filter:none}30%{filter:brightness(1.8) saturate(.6)}}
`;document.head.appendChild(st)}
