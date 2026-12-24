@echo off
rem Double-click: starts a local server for this folder and opens the browser.
cd /d "%~dp0"
rem Run each interpreter instead of using "where": the Windows Store alias
rem for python is found on PATH but exits with code 49.
set "PY="
python -c "" >nul 2>nul && set "PY=python"
if not defined PY py -c "" >nul 2>nul && set "PY=py"
if defined PY goto serve
node -e "" >nul 2>nul && goto serve
echo Python or Node.js is required.
pause
exit /b 1

:serve
echo Keep this window open while viewing. Close it to stop the server.
start "" http://localhost:8020/
if not defined PY goto serve_node
%PY% -m http.server 8020 --bind 127.0.0.1
pause
exit /b

:serve_node
node -e "const h=require('http'),f=require('fs'),p=require('path'),r=process.cwd(),t={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.jpg':'image/jpeg','.png':'image/png','.svg':'image/svg+xml','.woff':'font/woff','.woff2':'font/woff2'};h.createServer((q,s)=>{let x=p.join(r,decodeURIComponent(q.url.split('?')[0]));if(!x.startsWith(r))return s.writeHead(403).end();if(x.endsWith(p.sep))x+='index.html';f.readFile(x,(e,d)=>{if(e)return s.writeHead(404).end();s.writeHead(200,{'Content-Type':t[p.extname(x)]||'application/octet-stream'}).end(d)})}).listen(8020,'127.0.0.1')"
pause
