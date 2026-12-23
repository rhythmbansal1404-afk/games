// Offline platform layer for the Store version: saving on this device, no ads, no accounts, no network.
(()=>{const L={},on=(e,f)=>(L[e]=L[e]||[]).push(f),em=(e,v)=>(L[e]||[]).forEach(f=>f(v)),K='rattle-alley:';
const get=k=>{try{return localStorage.getItem(K+k)}catch(e){return null}},set=(k,v)=>{try{localStorage.setItem(K+k,v)}catch(e){}};
window.bridge={EVENT_NAME:{INTERSTITIAL_STATE_CHANGED:'i',REWARDED_STATE_CHANGED:'r',AUDIO_STATE_CHANGED:'a',PAUSE_STATE_CHANGED:'p'},initialize:async()=>{},setGameLoadingProgress(){},
platform:{language:(navigator.language||'en').slice(0,2),isAudioEnabled:true,isPaused:false,on,sendMessage:async()=>{}},device:{type:matchMedia('(pointer:coarse)').matches&&!matchMedia('(any-pointer:fine)').matches?'mobile':'desktop'},
storage:{get:async k=>k.map(get),set:async(k,v)=>k.forEach((x,i)=>set(x,v[i]))},
advertisement:{on,isInterstitialSupported:false,isRewardedSupported:false,interstitialState:'closed',showInterstitial(){em('i','failed')},showRewarded(){em('r','failed')}}};
document.addEventListener('visibilitychange',()=>em('p',document.hidden));
if('serviceWorker'in navigator&&location.protocol.startsWith('http'))addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}))})();