import{defineConfig}from'@playwright/test';import path from'node:path';import{fileURLToPath}from'node:url';
const aqui=path.dirname(fileURLToPath(import.meta.url)),ex=process.env.CHROMIUM?{launchOptions:{executablePath:process.env.CHROMIUM}}:{};
export default defineConfig({testDir:aqui,outputDir:path.join(aqui,'../test-results'),timeout:30000,fullyParallel:true,workers:process.env.CI?2:4,retries:process.env.CI?1:0,reporter:[['list'],['json',{outputFile:path.join(aqui,'../test-results/informe.json')}]],
 use:{baseURL:'http://localhost:8702/',locale:'es-CO',acceptDownloads:true,...ex},webServer:{command:'python3 -m http.server 8702',cwd:path.join(aqui,'..'),port:8702,reuseExistingServer:true},
 projects:[{name:'portatil',use:{viewport:{width:1280,height:800}}},{name:'telefono',use:{viewport:{width:390,height:844},isMobile:true,hasTouch:true}}]});
