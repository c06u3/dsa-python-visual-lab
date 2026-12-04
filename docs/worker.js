import { loadPyodide } from 'https://cdn.jsdelivr.net/pyodide/v0.27.7/full/pyodide.mjs';
self.onmessage=async ({data})=>{
 try {
  self.postMessage({status:'正在載入 Python 執行環境（首次約需數秒）…'});
  const py=await loadPyodide();
  const source=await (await fetch('./tracer.py')).text();
  await py.runPythonAsync(source);
  self.postMessage({running:true});
  py.globals.set('_source',data.code);
  py.globals.set('_data_json',JSON.stringify(data.input));
  const result=await py.runPythonAsync('trace_program(_source, json.loads(_data_json))');
  self.postMessage({result:JSON.parse(result)});
 }catch(e){self.postMessage({error:String(e)});}
};
