((S)=>{
S.MUSCLE_INFO={
 subscap:['肩胛下肌','Subscapularis','#f59e0b','肩胛下窝','肱骨小结节','从前侧压紧肱骨头，参与内旋。减弱时前侧稳定贡献减少。'],
 infra:['冈下肌','Infraspinatus','#f43f5e','冈下窝','大结节中面','从后方稳定并外旋。减弱时外旋和后侧控制可能下降。'],
 teresMinor:['小圆肌','Teres Minor','#d946ef','肩胛骨外侧缘','大结节下面','从后下方协助外旋与压紧。减弱时后侧协同可能下降。'],
 supraspinatus:['冈上肌','Supraspinatus','#38bdf8','冈上窝','大结节上面','协助抬臂与居中。肌腱经过肩峰下方，功能减弱可影响抬臂。'],
 deltoid:['三角肌','Deltoid','#fb923c','锁骨外侧、肩峰和肩胛冈','三角肌粗隆','主要抬臂肌之一，拉力方向随角度改变。减弱时推举能力可能下降。'],
 acromion:['肩峰','Acromion','#efdfbf','','','肩胛冈外侧的骨性延伸，随肩胛骨一起上回旋。'],glenoid:['关节盂','Glenoid','#92eafa','','','肩胛骨上的浅窝，盂唇加深窝缘。'],head:['肱骨头','Humeral head','#fff0dd','','','与关节盂构成球窝关节。居中指保持相对稳定，并非完全不动。'],greater:['大结节','Greater tubercle','#eed0af','','','冈上肌、冈下肌和小圆肌的附着区，随肱骨旋转。']};
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),rad=x=>x*Math.PI/180;
// Illustrative relationships only, not fitted to measurements.
S.computeState=({elevationDeg:e=70,subscap=1,infra=1,teresMinor=1,planeAngleDeg:p=30,scapularRhythm:r=true,extraInternalRotDeg:ir=0})=>{
 const scapulaUpwardRotDeg=Math.min(r?55:7,Math.max(0,(e-25)*.36)),ghElevationDeg=e-scapulaUpwardRotDeg;
 const externalRotDeg=clamp((e-45)*.34,0,35)*(.25+.75*(.55*infra+.45*teresMinor))-ir-Math.max(0,20-p)*.5;
 const deltoidShear=clamp(100*Math.sin(rad(e*1.05))**1.35*(.45+.55*Math.cos(rad((e-75)*.75))),10,98);
 const cuffStrength=.35*subscap+.35*infra+.3*teresMinor,cuffDepression=Math.min(100,cuffStrength*deltoidShear*1.08),superiorMigrationMm=Math.max(0,deltoidShear-cuffDepression)*.06;
 const arc=Math.exp(-(((e-92)/32)**2)),tubercleEncroachMm=arc*(Math.max(0,25-p)*.06+clamp((12-externalRotDeg)*.05,0,1.8))+(r?0:clamp((e-85)*.08,0,3.5));
 const gap=clamp(10.8-2.6*arc-superiorMigrationMm*1.05-tubercleEncroachMm,1,11.5),impingementLevel=gap>6?0:gap>=4?(6-gap)*.225:.5+(4-gap)/6,rollNorm=Math.min(1,ghElevationDeg/115),glideNorm=rollNorm*cuffStrength;
 const i=e<60?0:e<=120?1:2,k=gap<4?2:gap<=6?1:0;
 const phaseInfo={stage:['起始段','中段','过头段'][i],status:['相对居中','间隙收窄','挤压示意'][k],title:k?'观察肩峰下方的肌腱':['先看关节盂的位置','上滚与下滑如何配合？','肩胛骨也在转动'][i],detail:(ir?'内旋改变大结节朝向。':!r?'这里限制了肩胛上回旋。':cuffStrength<.9?'三肌合力减小，模型中的肱骨头更容易上移。':'')+(k?'对比同角度下的正常稳定模式，留意蓝色肌腱周围的空间。':['肩袖将肱骨头压向浅浅的关节盂，帮助保持居中。','抬臂时，金色表示上滚，青色表示相对下滑。两者配合，让球头不只往上跑。','抬臂由盂肱运动和肩胛上回旋共同完成，实际比例并不固定。'][i])};
 return {scapulaUpwardRotDeg,ghElevationDeg,externalRotDeg,deltoidShear,cuffDepression,superiorMigrationMm,tubercleEncroachMm,subacromialSpaceMm:gap,impingementLevel,rollNorm,glideNorm,phaseInfo};
};})(window.ShoulderSim=window.ShoulderSim||{});