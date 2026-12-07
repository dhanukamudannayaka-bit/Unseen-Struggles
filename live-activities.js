/* Unseen Struggles | Live Activities
   Add <script src="live-activities.js" defer></script> to activities.html.
   Independent of the existing stylesheet, glass effects and assessment code.
   Built-in sounds are synthesized locally; uploaded tracks play from the sounds/ folder.
   Music service brand SVGs: Simple Icons (simpleicons.org). */
(() => {
  'use strict';
  function init() {
    if (document.getElementById('us-live-dialog')) return;

    const sessions = {
      breathing: {icon:'◉', title:'Guided breathing', duration:120, subtitle:'A gentle rhythm, at your own pace.', steps:[
        ['Breathe in','Let your breath come in gently.'],
        ['Breathe out','Let your breath leave slowly.']
      ]},
      mindfulness: {icon:'✧', title:'Mindful moment', duration:180, subtitle:'Make space for the present moment.', steps:[
        ['Arrive','Sit comfortably. You can keep your eyes open or softly lower your gaze.'],
        ['Notice your body','Feel your feet on the floor and the support beneath you.'],
        ['Notice your breath','Observe your natural breathing without trying to change it.'],
        ['Notice your surroundings','Pay attention to sounds and sensations without judging them.'],
        ['Return gently','If your thoughts wander, gently return to the present.']
      ]},
      journaling: {icon:'✎', title:'Guided journaling', duration:300, subtitle:'A private space to put thoughts into words.', steps:[
        ['Check in','How am I feeling right now? What is on my mind?'],
        ['Explore','What is one thing that has been difficult today? What might help me feel supported?'],
        ['Close kindly','What is one small thing I can do for myself today?']
      ]},
      grounding: {icon:'✳',title:'Five-senses grounding',duration:180,subtitle:'Reconnect with the space around you.',steps:[
        ['5 things you can see','Look around and silently name five things you can see.'],
        ['4 things you can feel','Notice four surfaces or sensations you can feel.'],
        ['3 things you can hear','Listen for three sounds nearby or far away.'],
        ['2 things you can smell','Notice two smells, or remember two familiar ones.'],
        ['1 thing you can taste','Notice a taste, or imagine a familiar taste.']
      ]},
      relaxation: {icon:'≈',title:'Gentle body relaxation',duration:180,subtitle:'Release effort, without forcing any movement.',steps:[
        ['Settle in','Find a supported position. Let your breathing stay natural.'],
        ['Shoulders','Allow your shoulders to soften, if that feels comfortable.'],
        ['Hands','Rest your hands and let your fingers relax.'],
        ['Face','Let your jaw and forehead soften.'],
        ['Rest','Take a quiet moment. Skip anything that feels uncomfortable.']
      ]},
      listening: {icon:'♫',title:'Quiet listening',duration:180,subtitle:'A few minutes with a soundscape of your choice.',steps:[
        ['Settle in','Choose a comfortable volume and listen, without needing to do anything.'],
        ['Listen gently','Notice how the sounds change. Let your attention move naturally.'],
        ['Return','When ready, notice the room around you again.']
      ]}
    };
    const tracks = {
      sunset: {title:'Sunset Bowl',artist:'Aetheric',file:'Aetheric - Sunset Bowl (freetouse.com).mp3',level:.85},
      glass: {title:'Glass Shop',artist:'Calima',file:'Calima - Glass Shop (freetouse.com).mp3',level:.95},
      mountains: {title:'Moving Mountains',artist:'Aeris',file:'Aeris - Moving Mountains (freetouse.com).mp3',level:.90},
      rainy: {title:'Rainy',artist:'Pufino',file:'Pufino - Rainy (freetouse.com).mp3',level:1},
      dripping: {title:'Dripping',artist:'Pufino',file:'Pufino - Dripping (freetouse.com).mp3',level:.60}
    };
    const recommended = {
      breathing:'glass', mindfulness:'sunset', journaling:'rainy',
      grounding:'mountains', relaxation:'glass', listening:'rainy'
    };
    const matches = [
      [/breath/i,'breathing'],[/mindful|meditat/i,'mindfulness'],[/journal|writ|reflect|gratitude/i,'journaling'],
      [/ground|five.senses|5.4.3.2.1/i,'grounding'],[/muscle|relax|stretch|body.scan/i,'relaxation'],
      [/music|sound|listen/i,'listening']
    ];
    const style = document.createElement('style');
    style.textContent = `
      .us-live-launch {display:inline-flex;align-items:center;justify-content:center;gap:.5rem;margin:16px 0 0;padding:11px 16px;border:1px solid #285d55;border-radius:9px;background:#285d55;color:#fff;font-family:inherit;font-weight:600;font-size:14px;line-height:1.35;cursor:pointer;text-align:center;max-width:100%;text-decoration:none}
      .us-live-launch:hover{background:#193b3a;color:#fff}
      .us-live-discovery {margin:24px auto 0;max-width:980px;padding:22px;display:flex;gap:16px;justify-content:space-between;align-items:center;flex-wrap:wrap;background:rgba(255,255,255,.62);border:1px solid rgba(99,166,154,.28);border-radius:16px;text-align:left;color:#193b3a}
      .us-live-discovery p{margin:5px 0 0;color:#49665f;font-size:14px;line-height:1.5}
      .us-live-discovery .us-live-launch{margin:0}
      #us-live-dialog{box-sizing:border-box;position:fixed;inset:0;margin:auto;width:min(780px,calc(100% - 28px));max-width:none;max-height:calc(100% - 28px);padding:0;border:1px solid #c9ded5;border-radius:24px;overflow:auto;background:#f3f8f5;color:#193b3a;box-shadow:0 20px 85px #153b3a33;font:15px/1.55 system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;text-align:left;transform:none;opacity:1;z-index:10000}
      #us-live-dialog:not([open]){display:none}
      #us-live-dialog::backdrop{background:rgba(20,51,47,.52);backdrop-filter:blur(5px)}
      #us-live-dialog *{box-sizing:border-box}
      #us-live-dialog [hidden]{display:none!important}
      #us-live-dialog button,#us-live-dialog select,#us-live-dialog textarea,#us-live-dialog input{font-family:inherit;font-size:14px}
      #us-live-dialog button{cursor:pointer;line-height:1.35;letter-spacing:normal;text-transform:none}
      #us-live-dialog button:focus-visible,#us-live-dialog select:focus-visible,#us-live-dialog textarea:focus-visible,#us-live-dialog input:focus-visible,.us-live-launch:focus-visible{outline:3px solid #63a69a;outline-offset:3px}
      #us-live-dialog .live-top{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:16px 24px;border-bottom:1px solid #d9e7df;background:#f8fbf9;position:sticky;top:0;z-index:2}
      #us-live-dialog .live-brand{font-size:11px;font-weight:800;letter-spacing:2px;color:#285d55}
      #us-live-dialog .live-close{background:white;color:#285d55;border:1px solid #d5e4dd;border-radius:50%;width:36px;height:36px;font-size:23px;line-height:1;flex:none}
      #us-live-dialog .live-body{padding:20px 26px 26px}
      #us-live-dialog h2{color:#193b3a;letter-spacing:-.7px;margin:8px 0;font-size:clamp(23px,4vw,32px);line-height:1.2}
      #us-live-dialog p{margin:6px 0;color:#49665f;line-height:1.55}
      #us-live-dialog .live-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin:20px 0 4px}
      #us-live-dialog .live-choice{display:flex;align-items:center;text-align:left;gap:12px;background:white;border:1px solid #d7e7df;border-radius:13px;padding:14px;color:#193b3a;min-width:0}
      #us-live-dialog .live-choice:hover{border-color:#63a69a;background:#e7f1eb}
      #us-live-dialog .live-choice i{font-style:normal;font-size:23px;display:grid;place-items:center;background:#e3eee8;width:44px;height:44px;flex:none;border-radius:13px;color:#285d55}
      #us-live-dialog .live-choice span{display:block;font-weight:700}
      #us-live-dialog .live-choice small{display:block;color:#49665f;font-weight:400;margin-top:4px}
      #us-live-dialog .live-back{border:0;background:transparent;color:#285d55;padding:4px 0;font-weight:700}
      #us-live-dialog .live-eyebrow{color:#285d55;font-weight:700;font-size:11px;letter-spacing:1.5px;text-transform:uppercase}
      #us-live-dialog .live-stage{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:20px;align-items:center;padding:20px;margin:18px 0;background:radial-gradient(ellipse at 20% 65%,#d8ebe1 0,transparent 65%),rgba(255,255,255,.67);border:1px solid #d7e7df;border-radius:20px}
      #us-live-dialog .live-orbit{height:208px;display:grid;place-items:center;position:relative;overflow:hidden}
      #us-live-dialog .live-ring{position:absolute;width:174px;height:174px;border:1px solid #88b8a8;border-radius:50%}
      #us-live-dialog .live-ring:nth-child(2){width:198px;height:198px;border-color:#a4c9bc;opacity:.55}
      #us-live-dialog .live-orb{width:132px;height:132px;border-radius:50%;display:grid;place-items:center;background:radial-gradient(circle at 35% 25%,#a4d4c1,#63a69a 66%,#4e9589);box-shadow:0 0 36px #63a69a44,inset 0 2px 12px #fff5;color:white;font-size:36px;transform:scale(var(--live-scale,.82));will-change:transform}
      #us-live-dialog .live-phase{font-size:25px;font-weight:750;color:#193b3a;line-height:1.15;margin:8px 0}
      #us-live-dialog .live-time{font-size:35px;line-height:1.2;font-weight:750;color:#285d55;font-variant-numeric:tabular-nums;margin-top:16px;letter-spacing:-1px}
      #us-live-dialog .live-prog{height:6px;width:100%;border-radius:99px;overflow:hidden;background:#d9e7df;margin-top:9px}
      #us-live-dialog .live-fill{height:100%;width:0;background:#63a69a;border-radius:99px;transition:width .15s linear}
      #us-live-dialog .live-settings{display:flex;flex-wrap:wrap;gap:10px;margin:12px 0}
      #us-live-dialog .live-settings label{display:flex;flex:1 1 150px;min-width:0;flex-direction:column;gap:4px;font-size:12px;font-weight:650;color:#285d55;margin:0}
      #us-live-dialog select{margin:0;width:100%;min-width:0;background:white;border:1px solid #cadfd4;border-radius:9px;color:#193b3a;padding:9px}
      #us-live-dialog input[type=range]{width:100%;margin:10px 0 0;accent-color:#285d55}
      #us-live-dialog .live-actions{display:flex;gap:9px;flex-wrap:wrap;margin-top:16px;align-items:center}
      #us-live-dialog .live-primary,#us-live-dialog .live-secondary{padding:11px 16px;border-radius:9px;border:1px solid #285d55;font-weight:700;background:#285d55;color:white;min-height:43px}
      #us-live-dialog .live-primary{flex:1 1 140px}
      #us-live-dialog .live-secondary{background:white;color:#285d55;flex:0 1 auto}
      #us-live-dialog button:disabled,#us-live-dialog select:disabled{opacity:.55;cursor:not-allowed}
      #us-live-dialog .live-note{font-size:12px;color:#49665f;margin-top:13px}
      #us-live-dialog .live-streaming{margin:20px 0 0;padding:16px;border:1px solid #d3e4db;border-radius:15px;background:rgba(255,255,255,.64)}
      #us-live-dialog .live-streaming h3{font-size:16px;line-height:1.35;margin:0 0 3px;color:#193b3a;font-weight:700}
      #us-live-dialog .live-streaming p{font-size:13px;margin:3px 0 10px}
      #us-live-dialog .live-stream-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(180px,100%),1fr));gap:8px}
      #us-live-dialog .live-stream-link{display:flex;align-items:center;gap:9px;min-width:0;padding:10px;border:1px solid #d2e2da;border-radius:10px;background:#fff;text-decoration:none;color:#193b3a;font-size:13px;line-height:1.3;font-weight:650;transition:background .2s,border-color .2s}
      #us-live-dialog .live-stream-link:hover{background:#e7f1eb;border-color:#63a69a}
      #us-live-dialog .live-stream-link:focus-visible{outline:3px solid #63a69a;outline-offset:3px}
      #us-live-dialog .live-stream-logo{width:32px;height:32px;flex:0 0 32px;display:grid;place-items:center;border-radius:9px;color:white;background:#fff}
      #us-live-dialog .live-stream-logo svg{width:29px;height:29px;display:block}
      #us-live-dialog .live-stream-arrow{margin-left:auto;color:#49665f;font-size:15px}
      #us-live-dialog .live-journal{margin-top:15px}
      #us-live-dialog .live-journal label{display:block;font-size:13px;font-weight:700;color:#285d55;margin-bottom:5px}
      #us-live-dialog textarea{display:block;width:100%;min-height:120px;resize:vertical;padding:12px;border:1px solid #cadfd4;border-radius:12px;background:#fff;color:#193b3a;line-height:1.55}
      #us-live-dialog .live-journal-footer{display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between;align-items:center;margin-top:8px}
      #us-live-dialog .live-status{font-size:12px;color:#49665f;min-height:1.4em;margin-top:7px}
      @media(max-width:560px){
        #us-live-dialog{width:calc(100% - 16px);max-height:calc(100% - 16px);border-radius:17px}
        #us-live-dialog .live-top{padding:12px 16px}
        #us-live-dialog .live-body{padding:16px}
        #us-live-dialog .live-list,#us-live-dialog .live-stage{grid-template-columns:1fr}
        #us-live-dialog .live-stage{padding:12px;gap:5px;margin:12px 0;text-align:center}
        #us-live-dialog .live-orbit{height:160px}
        #us-live-dialog .live-ring{width:140px;height:140px}
        #us-live-dialog .live-ring:nth-child(2){width:156px;height:156px}
        #us-live-dialog .live-orb{width:105px;height:105px;font-size:26px}
        #us-live-dialog .live-time{margin-top:10px;font-size:28px}
        .us-live-discovery{padding:16px}
      }
      @media(prefers-reduced-motion:reduce){#us-live-dialog .live-orb{transform:none!important;will-change:auto}#us-live-dialog .live-fill{transition:none}}
    `;
    document.head.append(style);
    const dialog = document.createElement('dialog');
    dialog.id = 'us-live-dialog';
    dialog.setAttribute('aria-labelledby','us-live-title');
    dialog.setAttribute('data-us-glass','off');
    const streamingLinks = `
      <div class="live-streaming">
        <h3>Listen to your own music</h3>
        <p>Choose a favourite song or playlist in your music service. Opens in a new tab.</p>
        <div class="live-stream-grid">
          <a class="live-stream-link" href="https://open.spotify.com/" target="_blank" rel="noopener noreferrer" aria-label="Open Spotify in a new tab">
            <span class="live-stream-logo" style="color:#1DB954" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/></svg></span>
            <span>Spotify</span><span class="live-stream-arrow" aria-hidden="true">↗</span>
          </a>
          <a class="live-stream-link" href="https://music.apple.com/" target="_blank" rel="noopener noreferrer" aria-label="Open Apple Music in a new tab">
            <span class="live-stream-logo" style="color:#FA243C" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M23.994 6.124a9.23 9.23 0 00-.24-2.19c-.317-1.31-1.062-2.31-2.18-3.043a5.022 5.022 0 00-1.877-.726 10.496 10.496 0 00-1.564-.15c-.04-.003-.083-.01-.124-.013H5.986c-.152.01-.303.017-.455.026-.747.043-1.49.123-2.193.4-1.336.53-2.3 1.452-2.865 2.78-.192.448-.292.925-.363 1.408-.056.392-.088.785-.1 1.18 0 .032-.007.062-.01.093v12.223c.01.14.017.283.027.424.05.815.154 1.624.497 2.373.65 1.42 1.738 2.353 3.234 2.801.42.127.856.187 1.293.228.555.053 1.11.06 1.667.06h11.03a12.5 12.5 0 001.57-.1c.822-.106 1.596-.35 2.295-.81a5.046 5.046 0 001.88-2.207c.186-.42.293-.87.37-1.324.113-.675.138-1.358.137-2.04-.002-3.8 0-7.595-.003-11.393zm-6.423 3.99v5.712c0 .417-.058.827-.244 1.206-.29.59-.76.962-1.388 1.14-.35.1-.706.157-1.07.173-.95.045-1.773-.6-1.943-1.536a1.88 1.88 0 011.038-2.022c.323-.16.67-.25 1.018-.324.378-.082.758-.153 1.134-.24.274-.063.457-.23.51-.516a.904.904 0 00.02-.193c0-1.815 0-3.63-.002-5.443a.725.725 0 00-.026-.185c-.04-.15-.15-.243-.304-.234-.16.01-.318.035-.475.066-.76.15-1.52.303-2.28.456l-2.325.47-1.374.278c-.016.003-.032.01-.048.013-.277.077-.377.203-.39.49-.002.042 0 .086 0 .13-.002 2.602 0 5.204-.003 7.805 0 .42-.047.836-.215 1.227-.278.64-.77 1.04-1.434 1.233-.35.1-.71.16-1.075.172-.96.036-1.755-.6-1.92-1.544-.14-.812.23-1.685 1.154-2.075.357-.15.73-.232 1.108-.31.287-.06.575-.116.86-.177.383-.083.583-.323.6-.714v-.15c0-2.96 0-5.922.002-8.882 0-.123.013-.25.042-.37.07-.285.273-.448.546-.518.255-.066.515-.112.774-.165.733-.15 1.466-.296 2.2-.444l2.27-.46c.67-.134 1.34-.27 2.01-.403.22-.043.442-.088.663-.106.31-.025.523.17.554.482.008.073.012.148.012.223.002 1.91.002 3.822 0 5.732z"/></svg></span>
            <span>Apple Music</span><span class="live-stream-arrow" aria-hidden="true">↗</span>
          </a>
          <a class="live-stream-link" href="https://music.youtube.com/" target="_blank" rel="noopener noreferrer" aria-label="Open YouTube Music in a new tab">
            <span class="live-stream-logo" style="color:#FF0033" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.376 0 0 5.376 0 12s5.376 12 12 12 12-5.376 12-12S18.624 0 12 0zm0 19.104c-3.924 0-7.104-3.18-7.104-7.104S8.076 4.896 12 4.896s7.104 3.18 7.104 7.104-3.18 7.104-7.104 7.104zm0-13.332c-3.432 0-6.228 2.796-6.228 6.228S8.568 18.228 12 18.228s6.228-2.796 6.228-6.228S15.432 5.772 12 5.772zM9.684 15.54V8.46L15.816 12l-6.132 3.54z"/></svg></span>
            <span>YouTube Music</span><span class="live-stream-arrow" aria-hidden="true">↗</span>
          </a>
        </div>
        <p class="live-note">Music plays on the selected service, not inside this studio. A running session pauses when you leave.</p>
      </div>`;
    dialog.innerHTML = `
      <div class="live-top"><span class="live-brand">UNSEEN STRUGGLES • LIVE STUDIO</span><button type="button" class="live-close" aria-label="Close live session">×</button></div>
      <div class="live-body">
        <div id="us-live-home">
          <div class="live-eyebrow">Take a moment for yourself</div>
          <h2 id="us-live-title">Your quiet space</h2>
          <p>Pick an activity and follow the session at your own pace.</p>
          <div class="live-list"></div>
          ${streamingLinks}
        </div>
        <div id="us-live-session" hidden>
          <button type="button" class="live-back">← All sessions</button>
          <h2 id="us-live-session-title"></h2><p class="live-subtitle"></p>
          <div class="live-stage">
            <div class="live-orbit" aria-hidden="true"><div class="live-ring"></div><div class="live-ring"></div><div class="live-orb">◉</div></div>
            <div>
              <div class="live-eyebrow live-step">Ready when you are</div>
              <div class="live-phase" aria-live="polite">Take a moment</div><p class="live-instruction"></p>
              <div class="live-time" aria-label="Time remaining">02:00</div>
              <div class="live-prog" role="progressbar" aria-label="Session progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><div class="live-fill"></div></div>
            </div>
          </div>
          <div class="live-journal" hidden>
            <label for="us-live-journal">Your private notes</label>
            <textarea id="us-live-journal" placeholder="Write as much or as little as you like…"></textarea>
            <div class="live-journal-footer"><span class="live-note">Notes stay in this browser tab only; download before reloading or leaving the page.</span><button type="button" class="live-secondary live-download">Download notes</button></div>
          </div>
          <div class="live-settings">
            <label>Duration<select class="live-duration"><option value="60">1 minute</option><option value="120">2 minutes</option><option value="180">3 minutes</option><option value="300">5 minutes</option></select></label>
            <label>Soundscape<select class="live-sound"><optgroup label="Music collection"><option value="glass">Glass Shop — Calima</option><option value="sunset">Sunset Bowl — Aetheric</option><option value="mountains">Moving Mountains — Aeris</option><option value="rainy">Rainy — Pufino</option><option value="dripping">Dripping — Pufino</option></optgroup><optgroup label="Built-in sounds"><option value="ambient">Soft ambient music</option><option value="rain">Gentle rain-like sound</option></optgroup><option value="off">No sound</option></select></label>
            <label>Volume<input class="live-volume" type="range" min="0" max="100" value="35"></label>
          </div>
          <p class="live-note live-music-credit"></p>
          <div class="live-actions"><button type="button" class="live-primary live-start">Start session</button><button type="button" class="live-secondary live-reset">Restart</button></div>
          <div class="live-status" role="status"></div>
          <div id="us-live-streaming-session" hidden>${streamingLinks}</div>
          <p class="live-note">You can pause or stop whenever you like. Keep your breathing natural and skip anything uncomfortable. These activities are general wellbeing exercises, not treatment.</p>
        </div>
      </div>`;
    document.body.append(dialog);
    const $ = s => dialog.querySelector(s);
    const home = $('#us-live-home'), view = $('#us-live-session');
    const phase = $('.live-phase'), step = $('.live-step'), instruction = $('.live-instruction');
    const time = $('.live-time'), fill = $('.live-fill'), progress = $('.live-prog'), orb = $('.live-orb');
    const duration = $('.live-duration'), sound = $('.live-sound'), volume = $('.live-volume');
    const start = $('.live-start'), status = $('.live-status'), journal = $('#us-live-journal');
    let current = null, state = 'ready', elapsed = 0, startedAt = 0, timer = null, lastPhase = -1;
    let opener = null;
    let context = null, audio = null, audioToken = 0;
    let media = null, mediaKey = null, mediaOffset = 0;
    let userSoundChoice = false;
    const credit = $('.live-music-credit');

    function updateCredit() {
      const track = tracks[sound.value];
      const suggestion = current && tracks[recommended[current]];
      credit.textContent = track
        ? 'Music: '+track.title+' by '+track.artist+' • Source: freetouse.com'
        : sound.value === 'off' ? 'Sound off.' : 'Built-in generated sound.';
      if(suggestion && sound.value !== recommended[current])
        credit.textContent += '  Suggested for this activity: '+suggestion.title+'.';
    }
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');

    // Original ambient score: long, quiet synthesized chords with gentle fades.
    function stopSound() {
      audioToken++;
      if (media) {
        const old = media; media = null;
        mediaOffset = Number.isFinite(old.currentTime) ? old.currentTime : 0;
        old.pause();
        old.removeAttribute('src');
        old.load();
      }
      if (!audio) return;
      const a = audio; audio = null;
      clearInterval(a.chordTimer);
      const now = context.currentTime;
      try {
        a.master.gain.cancelScheduledValues(now);
        a.master.gain.setTargetAtTime(0, now, .055);
      } catch (_) {}
      for (const node of a.sources) {
        try { node.stop(now + .3); } catch (_) {}
      }
      setTimeout(() => { try { a.master.disconnect(); } catch (_) {} }, 400);
    }
    function setVolume() {
      if(media) media.volume = Math.min(1, Number(volume.value)/100*.85*(tracks[mediaKey]?.level || 1));
      if (audio && context) audio.master.gain.setTargetAtTime(Number(volume.value)/100*.44, context.currentTime,.08);
    }
    async function playSound() {
      stopSound();
      if (state !== 'running' || sound.value === 'off') return;
      const token = audioToken;
      const key = sound.value;
      if (Object.hasOwn(tracks,key)) {
        try {
          const track = tracks[key];
          if(mediaKey !== key) mediaOffset=0;
          const offset=mediaOffset;
          mediaKey=key;
          const player = new Audio();
          media=player;
          player.preload='metadata';
          player.loop=true;
          player.addEventListener('loadedmetadata',()=>{
            if(media===player && offset>0 && Number.isFinite(player.duration) && player.duration>0)
              try {player.currentTime=offset%player.duration;}catch(_){}
          },{once:true});
          player.addEventListener('error',()=>{
            if(media===player && token===audioToken){
              stopSound();
              status.textContent='This track could not be loaded. Check the sounds folder or choose a built-in sound.';
            }
          },{once:true});
          setVolume();
          player.src='sounds/'+encodeURIComponent(track.file);
          await player.play();
          if(token!==audioToken || media!==player || state!=='running')player.pause();
          return;
        } catch (_) {
          if(token===audioToken){
            stopSound();
            status.textContent='Music could not play. Check the sounds folder or choose a built-in sound.';
          }
          return;
        }
      }
      mediaKey=null;mediaOffset=0;
      try {
        const Audio = window.AudioContext || window.webkitAudioContext;
        if (!Audio) throw Error('Audio unavailable');
        context ||= new Audio();
        await context.resume();
        if (token !== audioToken || state !== 'running' || sound.value === 'off') return;
        const master = context.createGain();
        master.gain.value = 0;
        master.connect(context.destination);
        const a = {master, sources:new Set(),chordTimer:null};
        audio = a;
        function track(node) {
          a.sources.add(node);
          node.onended = () => {a.sources.delete(node); try {node.disconnect();}catch(_){}};
        }
        if (sound.value === 'rain') {
          const length = context.sampleRate * 4;
          const buffer = context.createBuffer(1,length,context.sampleRate);
          const data = buffer.getChannelData(0);
          let smooth = 0;
          for (let i=0;i<length;i++){smooth=(smooth+.025*(Math.random()*2-1))/1.025;data[i]=smooth*3.2;}
          const source = context.createBufferSource(), filter = context.createBiquadFilter(), g = context.createGain();
          source.buffer=buffer;source.loop=true;filter.type='lowpass';filter.frequency.value=1050;g.gain.value=.8;
          source.connect(filter).connect(g).connect(master);track(source);source.start();
        } else {
          const chords = [[48,55,60,64,67],[45,52,57,60,64],[41,48,53,57,60],[43,50,55,59,62]];
          let chord = 0;
          const playChord = () => {
            if(audio !== a) return;
            const now = context.currentTime;
            for (const [i,note] of chords[chord++ % chords.length].entries()){
              const osc=context.createOscillator(), env=context.createGain();
              osc.type='sine';osc.frequency.value=440*Math.pow(2,(note-69)/12);
              const t=now+i*.15;
              env.gain.setValueAtTime(0,t);
              env.gain.linearRampToValueAtTime(i===0?.075:.045,t+2);
              env.gain.setValueAtTime(i===0?.075:.045,t+5);
              env.gain.linearRampToValueAtTime(0,t+8.5);
              osc.connect(env).connect(master);track(osc);osc.start(t);osc.stop(t+8.6);
            }
          };
          playChord(); a.chordTimer=setInterval(playChord,6500);
        }
        setVolume();
      } catch (_) {
        if(token===audioToken){stopSound();status.textContent='Sound is unavailable on this device. You can still follow the session.';}
      }
    }

    function stopTimer() { if(timer!==null){clearInterval(timer);timer=null;} }
    function total(){return Number(duration.value);}
    function render() {
      if (!current) return;
      const left=Math.max(0,total()-elapsed);
      const n=Math.ceil(left);
      time.textContent=String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0');
      const pct=Math.min(100,elapsed/total()*100);
      fill.style.width=pct+'%';
      progress.setAttribute('aria-valuenow',String(Math.round(pct)));
      const s=sessions[current];
      if(state==='done'){
        orb.style.setProperty('--live-scale','.82');step.textContent='Session complete';
        phase.textContent='Well done.';instruction.textContent='Take your time returning to the rest of your day.';
        return;
      }
      if(state==='ready'){
        orb.style.setProperty('--live-scale','.82');step.textContent='Ready when you are';
        phase.textContent='Take a moment';instruction.textContent=current==='breathing'?'Follow your natural breath. The circle will gently expand and contract.':s.steps[0][1];
        return;
      }
      let index = 0, scale = .88;
      if(current==='breathing'){
        const cycle=elapsed%10;index=cycle<4?0:1;
        const p=cycle<4?cycle/4:(10-cycle)/6;
        scale=.73+.43*(.5-.5*Math.cos(Math.PI*p));
      }else{
        index=Math.min(s.steps.length-1,Math.floor(elapsed/total()*s.steps.length));
        scale=.86+.055*Math.sin(elapsed*Math.PI/5);
      }
      if(lastPhase!==index){
        lastPhase=index;
        phase.textContent=s.steps[index][0];
        instruction.textContent=s.steps[index][1];
      }
      step.textContent=current==='breathing'?'Gentle breathing rhythm':('Step '+(index+1)+' of '+s.steps.length);
      if(reduced.matches)scale=1;
      orb.style.setProperty('--live-scale',String(scale));
    }
    function updateControls(){
      start.textContent={ready:'Start session',running:'Pause session',paused:'Resume session',done:'Start again'}[state];
      duration.disabled=state==='running'||state==='paused';
    }
    function tick(){
      if(state!=='running') return;
      elapsed=Math.min(total(),(performance.now()-startedAt)/1000);
      if(elapsed>=total()){
        state='done';stopTimer();stopSound();status.textContent='Session complete. You can restart or choose another activity.';updateControls();
      }
      render();
    }
    function reset(){
      stopTimer();stopSound();mediaKey=null;mediaOffset=0;elapsed=0;state='ready';lastPhase=-1;status.textContent='';updateControls();render();
    }
    function toggle(){
      if(state==='running'){
        tick();
        if(state==='done')return;
        state='paused';stopTimer();stopSound();status.textContent='Paused. Resume whenever you are ready.';updateControls();return;
      }
      if(state==='done')reset();
      state='running';startedAt=performance.now()-elapsed*1000;status.textContent='Session in progress.';
      lastPhase=-1;updateControls();render();timer=setInterval(tick,100);void playSound();
    }
    function selectSession(key){
      if(!sessions[key])return;
      // Keep notes while switching between sessions within this open studio.
      current=key; const s=sessions[key];
      home.hidden=true;view.hidden=false;dialog.setAttribute('aria-labelledby','us-live-session-title');
      $('#us-live-session-title').textContent=s.title;$('.live-subtitle').textContent=s.subtitle;
      orb.textContent=s.icon;duration.value=String(s.duration);
      $('.live-journal').hidden=key!=='journaling';
      $('#us-live-streaming-session').hidden=key!=='listening';
      if(!userSoundChoice)sound.value=recommended[key]||'ambient';
      updateCredit();
      reset();dialog.scrollTop=0;start.focus({preventScroll:true});
    }
    function showHome(){
      reset();current=null;view.hidden=true;home.hidden=false;dialog.setAttribute('aria-labelledby','us-live-title');
      dialog.scrollTop=0;$('.live-choice').focus({preventScroll:true});
    }
    function open(key,trigger){
      opener=trigger||document.activeElement;
      if(typeof dialog.showModal!=='function'){
        alert('Please use an updated browser to open live activities.');return;
      }
      if(!dialog.open)dialog.showModal();
      if(key)selectSession(key);else showHome();
    }
    for(const [key,s] of Object.entries(sessions)){
      const b=document.createElement('button');b.type='button';b.className='live-choice';
      const icon=document.createElement('i'); icon.textContent=s.icon;icon.setAttribute('aria-hidden','true');
      const label=document.createElement('div'), title=document.createElement('span'), meta=document.createElement('small');
      title.textContent=s.title; meta.textContent=(s.duration/60)+' min • guided';
      label.append(title,meta);b.append(icon,label);b.addEventListener('click',()=>selectSession(key));$('.live-list').append(b);
    }
    dialog.addEventListener('click',event=>{
      const link=event.target.closest?.('.live-stream-link');
      if(link && state==='running')toggle();
    });
    $('.live-close').addEventListener('click',()=>dialog.close());
    $('.live-back').addEventListener('click',showHome);
    start.addEventListener('click',toggle);
    $('.live-reset').addEventListener('click',reset);
    duration.addEventListener('change',reset);
    volume.addEventListener('input',setVolume);
    sound.addEventListener('change',()=>{userSoundChoice=true;updateCredit();if(state==='running')void playSound();else {mediaKey=null;mediaOffset=0;}});
    dialog.addEventListener('close',()=>{
      reset();current=null;
      if(opener?.isConnected)opener.focus();
    });
    document.addEventListener('visibilitychange',()=>{
      if(document.hidden&&state==='running')toggle();
    });
    window.addEventListener('pagehide',()=>{stopTimer();stopSound();});
    $('.live-download').addEventListener('click',()=>{
      const text=journal.value.trim();
      if(!text){status.textContent='Write a note first if you would like to download it.';return;}
      const url=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));
      const a=document.createElement('a');a.href=url;a.download='my-journal.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
      status.textContent='Your notes are ready to download.';
    });
    function launch(label,key){
      const b=document.createElement('button');b.type='button';b.className='us-live-launch';b.textContent=label;
      b.addEventListener('click',()=>open(key,b));return b;
    }
    // Enhance the existing cards; never replace their headings, content, links or styling.
    for(const card of document.querySelectorAll('.activity-card,.activity-guide,[data-live-activity]')){
      if(card.querySelector('.us-live-launch'))continue;
      const name=card.dataset.liveActivity||card.querySelector('h2,h3,h4')?.textContent||'';
      const normalized=name.trim().toLowerCase();
      const key=Object.hasOwn(sessions,normalized)?normalized:matches.find(([pattern])=>pattern.test(name))?.[1];
      if(key)card.append(launch('▶ Start Live Session',key));
    }
    const host=document.querySelector('#activities,.activities')||document.querySelector('main')||document.body;
    const panel=document.createElement('div');panel.className='us-live-discovery';panel.setAttribute('data-us-glass','off');
    const copy=document.createElement('div'), heading=document.createElement('strong'), desc=document.createElement('p');
    heading.textContent='Your Live Wellbeing Studio';desc.textContent='Six guided activities • gentle sounds • your own pace';
    copy.append(heading,desc);panel.append(copy,launch('Explore Live Sessions →',null));host.append(panel);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
