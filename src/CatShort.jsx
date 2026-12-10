
import React from "react";
import {AbsoluteFill, useCurrentFrame, interpolate} from "remotion";

export const CatShort = () => {
  const f = useCurrentFrame();

  const catX = interpolate(f, [0, 100, 250, 390, 450, 600], [-400, -30, 0, 0, 1300, 1300], {extrapolateRight: "clamp"});
  const dogX = interpolate(f, [0, 360, 420, 600], [1300, 1300, 850, 850], {extrapolateRight: "clamp"});
  const tail = Math.sin(f / 8) * 15;
  const cookieY = Math.sin(f / 7) * 5;

  return (
    <AbsoluteFill style={{
      background: "linear-gradient(#86c9ed 0%, #d8f1ff 55%, #b87948 55%, #8b5435 100%)",
      overflow: "hidden",
      fontFamily: "Arial"
    }}>
      <div style={{position:"absolute",top:100,left:100,width:880,height:650,background:"#fff0cf",borderRadius:40,border:"18px solid #9a623e"}} />
      <div style={{position:"absolute",top:150,left:180,width:300,height:250,background:"#8bd3f5",border:"15px solid white",borderRadius:20}} />
      <div style={{position:"absolute",top:150,left:570,width:300,height:250,background:"#8bd3f5",border:"15px solid white",borderRadius:20}} />
      <div style={{position:"absolute",top:760,left:0,width:"100%",height:35,background:"#70452d"}} />
      <div style={{position:"absolute",top:795,left:0,width:"100%",height:1125,background:"linear-gradient(90deg,#bd8658,#e1ad78,#bd8658)"}} />

      <div style={{position:"absolute",top:650,left:330,width:420,height:35,background:"#70452d",borderRadius:15}} />
      <div style={{position:"absolute",top:685,left:370,width:25,height:350,background:"#70452d"}} />
      <div style={{position:"absolute",top:685,left:690,width:25,height:350,background:"#70452d"}} />

      <div style={{position:"absolute",top:590,left:520,transform:`translateY(${cookieY}px)`,fontSize:95}}>🍪</div>

      <div style={{
        position:"absolute",top:650,left:0,width:390,height:330,
        transform:`translateX(${catX}px)`,
        filter:"drop-shadow(12px 18px 8px #593a2b66)"
      }}>
        <svg viewBox="0 0 400 340" width="100%" height="100%">
          <path d={`M75 220 Q${20+tail} 130 65 100`} stroke="#d87522" strokeWidth="24" fill="none" strokeLinecap="round"/>
          <ellipse cx="190" cy="245" rx="115" ry="75" fill="#ed8b2e"/>
          <path d="M105 190 L85 45 L175 115Z" fill="#ed8b2e"/>
          <path d="M220 115 L300 45 L290 195Z" fill="#ed8b2e"/>
          <path d="M105 100 L100 75 L140 112Z" fill="#f5b4a3"/>
          <path d="M250 112 L280 75 L270 130Z" fill="#f5b4a3"/>
          <circle cx="195" cy="145" r="100" fill="#f39a38"/>
          <ellipse cx="160" cy="145" rx="13" ry="19" fill="#211a15"/>
          <ellipse cx="230" cy="145" rx="13" ry="19" fill="#211a15"/>
          <path d="M185 178 Q195 190 205 178" stroke="#542b20" strokeWidth="7" fill="none" strokeLinecap="round"/>
          <ellipse cx="195" cy="169" rx="10" ry="7" fill="#e97883"/>
          <ellipse cx="120" cy="295" rx="35" ry="18" fill="#f7c17d"/>
          <ellipse cx="260" cy="295" rx="35" ry="18" fill="#f7c17d"/>
        </svg>
      </div>

      <div style={{
        position:"absolute",top:620,left:0,width:420,height:330,
        transform:`translateX(${dogX}px)`,
        filter:"drop-shadow(10px 15px 8px #3335)"
      }}>
        <svg viewBox="0 0 400 330" width="100%" height="100%">
          <ellipse cx="190" cy="240" rx="120" ry="75" fill="#5b3829"/>
          <circle cx="195" cy="130" r="105" fill="#8a583c"/>
          <ellipse cx="100" cy="115" rx="45" ry="85" fill="#4a2b21"/>
          <ellipse cx="290" cy="115" rx="45" ry="85" fill="#4a2b21"/>
          <circle cx="160" cy="130" r="13" fill="white"/>
          <circle cx="230" cy="130" r="13" fill="white"/>
          <ellipse cx="195" cy="170" rx="35" ry="25" fill="#e5b38c"/>
          <ellipse cx="195" cy="160" rx="14" ry="10" fill="#211a15"/>
          <path d="M175 190 Q195 210 215 190" stroke="#211a15" strokeWidth="6" fill="none"/>
        </svg>
      </div>

      <div style={{position:"absolute",top:100,left:0,width:"100%",textAlign:"center",fontSize:65,fontWeight:900,color:"white",textShadow:"4px 5px 5px #333"}}>
        {f < 390 ? "COOKIE TIME! 😼" : "OH NO! 🐶"}
      </div>
    </AbsoluteFill>
  );
};
