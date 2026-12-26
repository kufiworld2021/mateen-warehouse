/* القراءة في خيط لحاله، فالكاميرا ما تعلّق */
importScripts('zxing.js');
const up=ZXingWASM.prepareZXingModule({overrides:{locateFile:(f,d)=>f.endsWith('.wasm')?new URL('zxing_reader.wasm',self.location.href).href:d+f},fireImmediately:true}).then(()=>postMessage({up:1}),()=>postMessage({up:0}));
onmessage=async e=>{const {id,w,h,b,hard}=e.data;let t='';try{await up;const a=await ZXingWASM.readBarcodes(new ImageData(new Uint8ClampedArray(b),w,h),{formats:['QRCode'],tryHarder:!!hard,tryInvert:false,maxNumberOfSymbols:1});if(a.length)t=a[0].text}catch(x){}postMessage({id,t})};
