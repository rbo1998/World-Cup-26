export type PredictionResult = { exact:boolean; winner:boolean; draw:boolean; points:number };
export function predictionPoints(pred:{home:number;away:number}, real:{home:number;away:number}): PredictionResult {
  const exact = pred.home === real.home && pred.away === real.away;
  const predDraw = pred.home === pred.away;
  const realDraw = real.home === real.away;
  const predWinner = pred.home > pred.away ? 'home' : pred.home < pred.away ? 'away' : 'draw';
  const realWinner = real.home > real.away ? 'home' : real.home < real.away ? 'away' : 'draw';
  if (exact) return { exact, winner:true, draw:realDraw, points:10 };
  if (realDraw && predDraw) return { exact:false, winner:false, draw:true, points:1 };
  if (!realDraw && predWinner === realWinner) return { exact:false, winner:true, draw:false, points:5 };
  return { exact:false, winner:false, draw:false, points:0 };
}
export const knockoutLabels = ['16ème de finale','8ème de finale','Quarts de finale','Demi-finales','Match pour la 3ème place','Finale'];
export function isStandalonePwa(){ if(typeof window==='undefined') return false; return window.matchMedia('(display-mode: standalone)').matches || (window.navigator as any).standalone === true; }
