const menuButton=document.querySelector('.menu-toggle');const links=document.querySelector('.nav-links');menuButton.addEventListener('click',()=>{const open=links.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));});links.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{links.classList.remove('open');menuButton.setAttribute('aria-expanded','false')}));const themeButton=document.querySelector('.theme-toggle');const saved=localStorage.getItem('portfolio-theme');if(saved==='light'){document.body.classList.add('light')}function updateTheme(){themeButton.textContent=document.body.classList.contains('light')?'☾':'☀';themeButton.setAttribute('aria-label',document.body.classList.contains('light')?'Switch to dark theme':'Switch to light theme')}updateTheme();themeButton.addEventListener('click',()=>{document.body.classList.toggle('light');localStorage.setItem('portfolio-theme',document.body.classList.contains('light')?'light':'dark');updateTheme()});document.getElementById('year').textContent=new Date().getFullYear();


// Remote-first brand artwork. A readable monogram is shown if an asset is unavailable.
const technologyLogos = {"Java": "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/java/java-original.svg", "Selenium": "https://raw.githubusercontent.com/SeleniumHQ/selenium/trunk/common/images/selenium_logo_mark_green.svg", "Selenium WebDriver": "https://raw.githubusercontent.com/SeleniumHQ/selenium/trunk/common/images/selenium_logo_mark_green.svg", "Selenium Grid": "https://www.selenium.dev/images/logos/grid.svg", "Appium": "https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/svg/appium.svg", "Appium 2": "https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/svg/appium.svg", "Android": "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/android/android-original.svg", "Swagger/OpenAPI": "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/swagger/swagger-original.svg", "Cucumber": "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/cucumber/cucumber-plain.svg", "Jenkins": "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/jenkins/jenkins-original.svg", "GitHub Actions": "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/githubactions/githubactions-original.svg", "Maven": "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/maven/maven-original.svg", "Git": "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/git/git-original.svg", "BrowserStack": "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/browserstack/browserstack-original.svg", "Sauce Labs": "https://cdn.jsdelivr.net/npm/@ticnob/icons@1/icons/saucelabs.svg", "Log4j2": "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/apache/apache-original.svg", "Playwright": "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/playwright/playwright-original.svg", "JavaScript/TypeScript": "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/javascript/javascript-original.svg", "Docker": "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/docker/docker-original.svg", "Confluence": "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/confluence/confluence-original.svg", "Jira": "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/jira/jira-original.svg", "IntelliJ IDEA": "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/intellij/intellij-original.svg", "Android Studio": "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/androidstudio/androidstudio-original.svg", "Xcode": "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/xcode/xcode-original.svg", "Postman": "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/postman/postman-original.svg", "REST Assured": "https://raw.githubusercontent.com/rest-assured/rest-assured/master/rest-assured-logo-green.png", "Appium Inspector": "https://raw.githubusercontent.com/appium/appium-inspector/main/docs/assets/images/icon.png", "iOS": "https://cdn.jsdelivr.net/gh/devicons/devicon@v2.17.0/icons/apple/apple-original.svg"};
function initials(name) {
  return name.split(/\s+|\//).filter(Boolean).slice(0, 2).map(x => x[0]).join('').toUpperCase();
}
document.querySelectorAll('[data-logo]').forEach(slot => {
  const name = slot.dataset.logo;
  const fallback = document.createElement('span');
  fallback.className = 'brand-fallback';
  fallback.textContent = initials(name);
  const url = technologyLogos[name];
  if (!url) { slot.append(fallback); return; }
  const img = document.createElement('img');
  img.alt = '';
  img.loading = 'lazy';
  img.decoding = 'async';
  img.referrerPolicy = 'no-referrer';
  img.addEventListener('error', () => { img.remove(); slot.append(fallback); }, {once:true});
  img.src = url;
  slot.append(img);
});


// Hero terminal carousel. REST Assured metrics are recorded; other screens are illustrative.
(() => {
  const body=document.getElementById('terminal-body');
  if(!body) return;
  const title=document.getElementById('terminal-title');
  const count=document.getElementById('terminal-count');
  const note=document.getElementById('terminal-note');
  const dots=document.getElementById('terminal-indicators');
  const slides=[
    {repo:'rest-assured-api-automation-framework',command:'mvn clean test',lines:[
      ['info','[INFO] Scanning for projects...'],['info','[INFO] Building API automation suite'],['info','[INFO] Running TestNG tests'],['rule','────────────────────────────────────'],['plain','[INFO] Tests run: 17, Failures: 0'],['plain','[INFO] Errors: 0, Skipped: 0'],['rule','────────────────────────────────────'],['success','[INFO] BUILD SUCCESS ▌'],['info','[INFO] GitHub Actions CI: passed']],note:'Recorded REST Assured project result · not a live run'},
    {repo:'appium-mobile-automation-framework',command:'mvn test -Dcucumber.filter.tags=@device',lines:[
      ['info','[INFO] Starting Appium test execution'],['info','[INFO] Platform: Android'],['info','[INFO] Driver: UiAutomator2'],['rule','────────────────────────────────────'],['plain','[INFO] Connecting to real device'],['plain','[INFO] Executing Cucumber scenarios'],['info','[INFO] Page Object Model initialized'],['info','[INFO] Test execution and reporting workflow']],note:'Illustrative Appium workflow · not a verified passing run'},
    {repo:'selenium-dd-framework',command:'mvn clean test -Dbrowser=firefox',lines:[
      ['info','[INFO] Scanning for projects...'],['info','[INFO] Building Selenium framework'],['info','[INFO] Browser: Firefox'],['rule','────────────────────────────────────'],['plain','[INFO] Initializing WebDriver'],['plain','[INFO] Executing TestNG suite'],['info','[INFO] Generating test reports'],['info','[INFO] Maven test workflow']],note:'Illustrative Selenium workflow · no success claim'}
  ];
  let active=0,interval;
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
  const buttons=slides.map((slide,i)=>{const b=document.createElement('button');b.type='button';b.className='terminal-dot';b.setAttribute('aria-label',`Show ${slide.repo}`);b.addEventListener('click',()=>select(i,true));dots.append(b);return b;});
  function render(){const slide=slides[active];title.textContent='⌁  '+slide.repo+' — main';count.textContent=`${active+1} / ${slides.length}`;note.textContent=slide.note;body.replaceChildren();const cmd=document.createElement('p');const prompt=document.createElement('span');prompt.className='prompt';prompt.textContent='$ ';cmd.append(prompt,document.createTextNode(slide.command));body.append(cmd);slide.lines.forEach(([kind,value])=>{const p=document.createElement('p');if(kind==='success')p.className='success';else if(kind==='rule')p.className='rule';if(kind==='info'){const mark=document.createElement('span');mark.className='info';mark.textContent='[INFO]';p.append(mark,document.createTextNode(value.slice(6)));}else p.textContent=value;body.append(p);});buttons.forEach((b,i)=>b.setAttribute('aria-current',String(i===active)));}
  function select(index,manual=false){active=(index+slides.length)%slides.length;render();if(manual)stop();}
  function stop(){if(interval){clearInterval(interval);interval=undefined;}}
  function start(){stop();if(!reduced.matches && !document.hidden)interval=setInterval(()=>select(active+1),7000);}
  document.getElementById('terminal-prev').addEventListener('click',()=>select(active-1,true));
  document.getElementById('terminal-next').addEventListener('click',()=>select(active+1,true));
  const terminal=document.querySelector('.hero-art .terminal');
  terminal.addEventListener('mouseenter',stop);terminal.addEventListener('mouseleave',start);
  terminal.addEventListener('focusin',stop);
  document.addEventListener('visibilitychange',()=>document.hidden?stop():start());
  reduced.addEventListener?.('change',start);
  render();start();
})();
