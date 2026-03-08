
let currentConditions = ["humidity", "solarradiation", "windspeed", "uvindex", "visibility", "pressure"]

    let svgs = [
        `
        <svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <!-- Water droplet -->
        <path d="M50 20 C50 20, 25 45, 25 60 C25 72, 36 82, 50 82 C64 82, 75 72, 75 60 C75 45, 50 20, 50 20 Z" 
              fill="#2196F3" opacity="0.8">
          <animate attributeName="opacity" values="0.8;1;0.8" dur="2s" repeatCount="indefinite"/>
        </path>
        
        <!-- Water waves inside droplet -->
        <g fill="#1976D2" opacity="0.6">
          <ellipse cx="50" cy="55" rx="15" ry="3">
            <animate attributeName="ry" values="3;5;3" dur="1.5s" repeatCount="indefinite"/>
            <animate attributeName="cy" values="55;53;55" dur="1.5s" repeatCount="indefinite"/>
          </ellipse>
          <ellipse cx="50" cy="65" rx="12" ry="2">
            <animate attributeName="ry" values="2;4;2" dur="1.5s" begin="0.5s" repeatCount="indefinite"/>
            <animate attributeName="cy" values="65;63;65" dur="1.5s" begin="0.5s" repeatCount="indefinite"/>
          </ellipse>
        </g>
        
        <!-- Percentage indicator -->
        <text x="50" y="95" text-anchor="middle" font-size="10" fill="#1976D2" font-weight="bold">84.8%</text>
        
        <!-- Small water drops -->
        <g fill="#64B5F6">
          <circle cx="30" cy="35" r="2">
            <animate attributeName="cy" values="35;40;35" dur="2s" repeatCount="indefinite"/>
            <animate attributeName="opacity" values="0;1;0" dur="2s" repeatCount="indefinite"/>
          </circle>
          <circle cx="70" cy="40" r="1.5">
            <animate attributeName="cy" values="40;45;40" dur="2s" begin="0.7s" repeatCount="indefinite"/>
            <animate attributeName="opacity" values="0;1;0" dur="2s" begin="0.7s" repeatCount="indefinite"/>
          </circle>
        </g>
      </svg>
        `,
        `
        <svg width="00" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <!-- Definitions for gradients -->
        <defs>
          <!-- Sun gradient -->
          <radialGradient id="sunGradient">
            <stop offset="0%" style="stop-color:#FFD700;stop-opacity:1"/>
            <stop offset="50%" style="stop-color:#FFA500;stop-opacity:0.8"/>
            <stop offset="100%" style="stop-color:#FF8C00;stop-opacity:0.6"/>
          </radialGradient>
          
          <!-- Radiation wave gradient -->
          <linearGradient id="waveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style="stop-color:#FFD700;stop-opacity:0"/>
            <stop offset="50%" style="stop-color:#FFA500;stop-opacity:0.8"/>
            <stop offset="100%" style="stop-color:#FFD700;stop-opacity:0"/>
          </linearGradient>
        </defs>
        
        <!-- Central sun core -->
        <circle cx="50" cy="50" r="20" fill="url(#sunGradient)">
          <animate attributeName="r" values="20;22;20" dur="2s" repeatCount="indefinite"/>
        </circle>
        
        <!-- Inner sun glow -->
        <circle cx="50" cy="50" r="12" fill="#FFD700" opacity="0.9"/>
        
        <!-- Radiating waves -->
        <g stroke="url(#waveGradient)" stroke-width="4" fill="none" opacity="0.7">
          <!-- Wave 1 -->
          <circle cx="50" cy="50" r="30">
            <animate attributeName="r" values="30;48;30" dur="3s" repeatCount="indefinite"/>
            <animate attributeName="opacity" values="0.7;0.1;0.7" dur="3s" repeatCount="indefinite"/>
          </circle>
          
          <!-- Wave 2 -->
          <circle cx="50" cy="50" r="30">
            <animate attributeName="r" values="30;48;30" dur="3s" begin="1s" repeatCount="indefinite"/>
            <animate attributeName="opacity" values="0.7;0.1;0.7" dur="3s" begin="1s" repeatCount="indefinite"/>
          </circle>
          
          <!-- Wave 3 -->
          <circle cx="50" cy="50" r="30">
            <animate attributeName="r" values="30;48;30" dur="3s" begin="2s" repeatCount="indefinite"/>
            <animate attributeName="opacity" values="0.7;0.1;0.7" dur="3s" begin="2s" repeatCount="indefinite"/>
          </circle>
        </g>
        
        <!-- Radiation arrows/beams -->
        <g stroke="#FFA500" stroke-width="4" fill="none" opacity="0.8">
          <!-- Top arrow -->
          <path d="M50 30 L50 12 M45 17 L50 12 L55 17">
            <animate attributeName="opacity" values="0.3;0.9;0.3" dur="2s" repeatCount="indefinite"/>
          </path>
          
          <!-- Top-right arrow -->
          <path d="M70 30 L80 15 M75 15 L80 15 L80 20">
            <animate attributeName="opacity" values="0.3;0.9;0.3" dur="2s" begin="0.25s" repeatCount="indefinite"/>
          </path>
          
          <!-- Right arrow -->
          <path d="M70 50 L88 50 M83 45 L88 50 L83 55">
            <animate attributeName="opacity" values="0.3;0.9;0.3" dur="2s" begin="0.5s" repeatCount="indefinite"/>
          </path>
          
          <!-- Bottom-right arrow -->
          <path d="M70 70 L80 85 M75 85 L80 85 L80 80">
            <animate attributeName="opacity" values="0.3;0.9;0.3" dur="2s" begin="0.75s" repeatCount="indefinite"/>
          </path>
          
          <!-- Bottom arrow -->
          <path d="M50 70 L50 88 M45 83 L50 88 L55 83">
            <animate attributeName="opacity" values="0.3;0.9;0.3" dur="2s" begin="1s" repeatCount="indefinite"/>
          </path>
          
          <!-- Bottom-left arrow -->
          <path d="M30 70 L20 85 M25 85 L20 85 L20 80">
            <animate attributeName="opacity" values="0.3;0.9;0.3" dur="2s" begin="1.25s" repeatCount="indefinite"/>
          </path>
          
          <!-- Left arrow -->
          <path d="M30 50 L12 50 M17 45 L12 50 L17 55">
            <animate attributeName="opacity" values="0.3;0.9;0.3" dur="2s" begin="1.5s" repeatCount="indefinite"/>
          </path>
          
          <!-- Top-left arrow -->
          <path d="M30 30 L20 15 M25 15 L20 15 L20 20">
            <animate attributeName="opacity" values="0.3;0.9;0.3" dur="2s" begin="1.75s" repeatCount="indefinite"/>
          </path>
        </g>
        
        <!-- Small radiation particles -->
        <g fill="#FFD700" opacity="0.6">
          <circle cx="50" cy="5" r="2">
            <animate attributeName="cy" values="5;0;5" dur="3s" repeatCount="indefinite"/>
            <animate attributeName="opacity" values="0;1;0" dur="3s" repeatCount="indefinite"/>
          </circle>
          <circle cx="95" cy="50" r="2">
            <animate attributeName="cx" values="95;100;95" dur="3s" begin="0.75s" repeatCount="indefinite"/>
            <animate attributeName="opacity" values="0;1;0" dur="3s" begin="0.75s" repeatCount="indefinite"/>
          </circle>
          <circle cx="50" cy="95" r="2">
            <animate attributeName="cy" values="95;100;95" dur="3s" begin="1.5s" repeatCount="indefinite"/>
            <animate attributeName="opacity" values="0;1;0" dur="3s" begin="1.5s" repeatCount="indefinite"/>
          </circle>
          <circle cx="5" cy="50" r="2">
            <animate attributeName="cx" values="5;0;5" dur="3s" begin="2.25s" repeatCount="indefinite"/>
            <animate attributeName="opacity" values="0;1;0" dur="3s" begin="2.25s" repeatCount="indefinite"/>
          </circle>
        </g>
      </svg>
        `,
        `
        <svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <!-- Definitions for gradients -->
        <defs>
          <linearGradient id="windGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style="stop-color:#64B5F6;stop-opacity:0"/>
            <stop offset="50%" style="stop-color:#2196F3;stop-opacity:1"/>
            <stop offset="100%" style="stop-color:#64B5F6;stop-opacity:0"/>
          </linearGradient>
        </defs>
        
        <!-- Wind speed lines -->
        <g stroke="url(#windGradient)" stroke-width="3" stroke-linecap="round" fill="none">
          <!-- Fast wind line (top) -->
          <path d="M10 25 Q50 20, 90 25">
            <animate attributeName="d" values="M10 25 Q50 20, 90 25; M10 25 Q50 30, 90 25; M10 25 Q50 20, 90 25" dur="1.5s" repeatCount="indefinite"/>
          </path>
          
          <!-- Medium wind line (middle) -->
          <path d="M5 50 Q50 45, 95 50">
            <animate attributeName="d" values="M5 50 Q50 45, 95 50; M5 50 Q50 55, 95 50; M5 50 Q50 45, 95 50" dur="2s" repeatCount="indefinite"/>
          </path>
          
          <!-- Slow wind line (bottom) -->
          <path d="M15 75 Q50 70, 85 75">
            <animate attributeName="d" values="M15 75 Q50 70, 85 75; M15 75 Q50 80, 85 75; M15 75 Q50 70, 85 75" dur="2.5s" repeatCount="indefinite"/>
          </path>
        </g>
        
        <!-- Wind particles -->
        <g fill="#2196F3" opacity="0.7">
          <circle cx="5" cy="25" r="2">
            <animate attributeName="cx" values="5;95;5" dur="3s" repeatCount="indefinite"/>
            <animate attributeName="opacity" values="0;1;1;0" dur="3s" repeatCount="indefinite"/>
          </circle>
          <circle cx="0" cy="50" r="1.5">
            <animate attributeName="cx" values="0;100;0" dur="2.5s" begin="0.5s" repeatCount="indefinite"/>
            <animate attributeName="opacity" values="0;1;1;0" dur="2.5s" begin="0.5s" repeatCount="indefinite"/>
          </circle>
          <circle cx="10" cy="75" r="1.8">
            <animate attributeName="cx" values="10;90;10" dur="3.5s" begin="1s" repeatCount="indefinite"/>
            <animate attributeName="opacity" values="0;1;1;0" dur="3.5s" begin="1s" repeatCount="indefinite"/>
          </circle>
        </g>
        
        <!-- Speed indicator -->
        <g transform="translate(50, 50)">
          <circle cx="0" cy="0" r="8" fill="none" stroke="#1976D2" stroke-width="2" opacity="0.5"/>
          <path d="M0 -6 L3 -3 L0 0 L-3 -3 Z" fill="#1976D2">
            <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="4s" repeatCount="indefinite"/>
          </path>
        </g>
      </svg>    
        `,
        `
        <svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <!-- Sun with low UV (dimmed) -->
        <circle cx="50" cy="50" r="15" fill="#FFEB3B" opacity="0.3">
          <animate attributeName="opacity" values="0.3;0.5;0.3" dur="4s" repeatCount="indefinite"/>
        </circle>
        
        <!-- UV rays (minimal) -->
        <g stroke="#FFC107" stroke-width="1.5" stroke-linecap="round" opacity="0.2">
          <line x1="50" y1="20" x2="50" y2="28">
            <animate attributeName="opacity" values="0.1;0.3;0.1" dur="3s" repeatCount="indefinite"/>
          </line>
          <line x1="50" y1="72" x2="50" y2="80">
            <animate attributeName="opacity" values="0.1;0.3;0.1" dur="3s" begin="0.5s" repeatCount="indefinite"/>
          </line>
          <line x1="20" y1="50" x2="28" y2="50">
            <animate attributeName="opacity" values="0.1;0.3;0.1" dur="3s" begin="1s" repeatCount="indefinite"/>
          </line>
          <line x1="72" y1="50" x2="80" y2="50">
            <animate attributeName="opacity" values="0.1;0.3;0.1" dur="3s" begin="1.5s" repeatCount="indefinite"/>
          </line>
        </g>
        
        <!-- UV shield (protection) -->
        <path d="M50 25 C35 25, 25 35, 25 50 C25 65, 35 75, 50 75 C65 75, 75 65, 75 50 C75 35, 65 25, 50 25 Z" 
              fill="none" stroke="#4CAF50" stroke-width="2" opacity="0.6">
          <animate attributeName="opacity" values="0.4;0.8;0.4" dur="3s" repeatCount="indefinite"/>
        </path>
        
        <!-- Value indicator -->
        <text x="50" y="95" text-anchor="middle" font-size="10" fill="#4CAF50" font-weight="bold">UV: 0</text>
      </svg>
        `,
        `
        <svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <!-- Eye shape -->
  <path d="M20 50 C20 50, 35 30, 50 30 C65 30, 80 50, 80 50 C80 50, 65 70, 50 70 C35 70, 20 50, 20 50 Z" 
        fill="none" stroke="#42A5F5" stroke-width="2" opacity="0.7">
    <animate attributeName="opacity" values="0.5;0.8;0.5" dur="3s" repeatCount="indefinite"/>
  </path>
  
  <!-- Iris with visibility effect -->
  <circle cx="50" cy="50" r="12" fill="#64B5F6" opacity="0.5">
    <animate attributeName="r" values="12;15;12" dur="2s" repeatCount="indefinite"/>
    <animate attributeName="opacity" values="0.4;0.6;0.4" dur="2s" repeatCount="indefinite"/>
  </circle>
  
  <!-- Fog/mist effect -->
  <g fill="#90CAF9" opacity="0.6">
    <ellipse cx="35" cy="45" rx="8" ry="2">
      <animate attributeName="rx" values="8;12;8" dur="4s" repeatCount="indefinite"/>
      <animate attributeName="opacity" values="0.3;0.7;0.3" dur="4s" repeatCount="indefinite"/>
    </ellipse>
    <ellipse cx="60" cy="55" rx="10" ry="2">
      <animate attributeName="rx" values="10;14;10" dur="4s" begin="1s" repeatCount="indefinite"/>
      <animate attributeName="opacity" values="0.3;0.7;0.3" dur="4s" begin="1s" repeatCount="indefinite"/>
    </ellipse>
  </g>
  
  <!-- Visibility rays -->
  <g stroke="#2196F3" stroke-width="1" stroke-linecap="round" opacity="0.4">
    <line x1="50" y1="50" x2="30" y2="35">
      <animate attributeName="opacity" values="0.2;0.6;0.2" dur="2s" repeatCount="indefinite"/>
    </line>
    <line x1="50" y1="50" x2="70" y2="35">
      <animate attributeName="opacity" values="0.2;0.6;0.2" dur="2s" begin="0.5s" repeatCount="indefinite"/>
    </line>
    <line x1="50" y1="50" x2="30" y2="65">
      <animate attributeName="opacity" values="0.2;0.6;0.2" dur="2s" begin="1s" repeatCount="indefinite"/>
    </line>
    <line x1="50" y1="50" x2="70" y2="65">
      <animate attributeName="opacity" values="0.2;0.6;0.2" dur="2s" begin="1.5s" repeatCount="indefinite"/>
    </line>
  </g>
  
  <!-- Value indicator -->
  <text x="50" y="95" text-anchor="middle" font-size="10" fill="#1976D2" font-weight="bold">null mi</text>
</svg>
        `,
        `
        <svg width="100" height="100" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <!-- Outer gauge circle -->
  <circle cx="50" cy="50" r="35" fill="none" stroke="#42A5F5" stroke-width="2.5" opacity="0.8"/>
  <circle cx="50" cy="50" r="30" fill="none" stroke="#64B5F6" stroke-width="1" opacity="0.5"/>
  
  <!-- Pressure scale marks -->
  <g stroke="#1976D2" stroke-width="2">
    <line x1="50" y1="15" x2="50" y2="20" stroke-linecap="round"/>
    <line x1="85" y1="50" x2="80" y2="50" stroke-linecap="round"/>
    <line x1="50" y1="85" x2="50" y2="80" stroke-linecap="round"/>
    <line x1="15" y1="50" x2="20" y2="50" stroke-linecap="round"/>
  </g>
  
  <!-- Center hub -->
  <circle cx="50" cy="50" r="6" fill="#1976D2"/>
  
  <!-- Animated needle -->
  <g transform="translate(50, 50)">
    <line x1="0" y1="0" x2="0" y2="-22" stroke="#FF6B35" stroke-width="3" stroke-linecap="round">
      <animateTransform attributeName="transform" type="rotate" values="-15;15;-15" dur="3s" repeatCount="indefinite"/>
    </line>
    <circle cx="0" cy="0" r="4" fill="#FF6B35"/>
  </g>
  
  <!-- Pressure waves emanating -->
  <g stroke="#42A5F5" stroke-width="1.5" fill="none" opacity="0.6">
    <circle cx="50" cy="50" r="25">
      <animate attributeName="r" values="25;32;25" dur="2.5s" repeatCount="indefinite"/>
      <animate attributeName="opacity" values="0.6;0.1;0.6" dur="2.5s" repeatCount="indefinite"/>
    </circle>
    <circle cx="50" cy="50" r="25">
      <animate attributeName="r" values="25;32;25" dur="2.5s" begin="0.8s" repeatCount="indefinite"/>
      <animate attributeName="opacity" values="0.6;0.1;0.6" dur="2.5s" begin="0.8s" repeatCount="indefinite"/>
    </circle>
  </g>
  
  <!-- Pressure level indicators -->
  <g fill="#2196F3" opacity="0.7">
    <circle cx="50" cy="22" r="2">
      <animate attributeName="opacity" values="0.3;0.9;0.3" dur="2s" repeatCount="indefinite"/>
    </circle>
    <circle cx="78" cy="50" r="2">
      <animate attributeName="opacity" values="0.3;0.9;0.3" dur="2s" begin="0.5s" repeatCount="indefinite"/>
    </circle>
    <circle cx="50" cy="78" r="2">
      <animate attributeName="opacity" values="0.3;0.9;0.3" dur="2s" begin="1s" repeatCount="indefinite"/>
    </circle>
    <circle cx="22" cy="50" r="2">
      <animate attributeName="opacity" values="0.3;0.9;0.3" dur="2s" begin="1.5s" repeatCount="indefinite"/>
    </circle>
  </g>
  
  <!-- Value text -->
  <text x="50" y="95" text-anchor="middle" font-size="10" fill="#1976D2" font-weight="bold">1011 hPa</text>
</svg>
        `
    ];


    let weatherIcons = {
        "partly-cloudy-day": `
        <svg width="200" height="200" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <!-- Sun with enhanced rays -->
        <g transform="translate(65, 35)">
          <!-- Sun core -->
          <circle cx="0" cy="0" r="18" fill="#FFD700">
            <animate attributeName="r" values="18;20;18" dur="3s" repeatCount="indefinite"/>
          </circle>
          
          <!-- Animated sun rays -->
          <g stroke="#FFD700" stroke-width="3" stroke-linecap="round">
            <line x1="0" y1="-25" x2="0" y2="-35">
              <animate attributeName="opacity" values="0.4;1;0.4" dur="2s" repeatCount="indefinite"/>
            </line>
            <line x1="0" y1="25" x2="0" y2="35">
              <animate attributeName="opacity" values="0.4;1;0.4" dur="2s" begin="0.25s" repeatCount="indefinite"/>
            </line>
            <line x1="-25" y1="0" x2="-35" y2="0">
              <animate attributeName="opacity" values="0.4;1;0.4" dur="2s" begin="0.5s" repeatCount="indefinite"/>
            </line>
            <line x1="25" y1="0" x2="35" y2="0">
              <animate attributeName="opacity" values="0.4;1;0.4" dur="2s" begin="0.75s" repeatCount="indefinite"/>
            </line>
            <line x1="-18" y1="-18" x2="-25" y2="-25">
              <animate attributeName="opacity" values="0.4;1;0.4" dur="2s" begin="1s" repeatCount="indefinite"/>
            </line>
            <line x1="18" y1="18" x2="25" y2="25">
              <animate attributeName="opacity" values="0.4;1;0.4" dur="2s" begin="1.25s" repeatCount="indefinite"/>
            </line>
            <line x1="-18" y1="18" x2="-25" y2="25">
              <animate attributeName="opacity" values="0.4;1;0.4" dur="2s" begin="1.5s" repeatCount="indefinite"/>
            </line>
            <line x1="18" y1="-18" x2="25" y2="-25">
              <animate attributeName="opacity" values="0.4;1;0.4" dur="2s" begin="1.75s" repeatCount="indefinite"/>
            </line>
          </g>
        </g>
        
        <!-- Animated cloud with more detail -->
        <g transform="translate(25, 55)">
          <path d="M0 0 C0 -5, 5 -10, 10 -10 C12 -15, 18 -15, 22 -12 C25 -15, 32 -15, 35 -10 C40 -10, 45 -5, 45 0 C45 5, 40 10, 35 10 L5 10 C0 10, 0 5, 0 0 Z" 
                fill="#E0E0E0">
            <animateTransform attributeName="transform" type="translate" values="0,0; 4,0; 0,0" dur="5s" repeatCount="indefinite"/>
          </path>
          
          <!-- Cloud depth layers -->
          <path d="M2 3 C2 -2, 7 -7, 12 -7 C14 -12, 20 -12, 24 -9 C27 -12, 34 -12, 37 -7 C42 -7, 47 -2, 47 3 C47 8, 42 13, 37 13 L7 13 C2 13, 2 8, 2 3 Z" 
                fill="#BDBDBD" opacity="0.6">
            <animateTransform attributeName="transform" type="translate" values="0,0; 3,0; 0,0" dur="4s" repeatCount="indefinite"/>
          </path>
        </g>
      </svg>
        `,
    
        "rain": `
        <svg width="200" height="200" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <!-- Large rain cloud with depth -->
        <g transform="translate(50, 30)">
          <!-- Main cloud body -->
          <path d="M-30 0 C-30 -5, -25 -10, -20 -10 C-18 -15, -12 -15, -8 -12 C-5 -15, 2 -15, 5 -10 C10 -10, 15 -5, 15 0 C15 5, 10 10, 5 10 L-25 10 C-30 10, -30 5, -30 0 Z" 
                fill="#78909C">
            <animate attributeName="d" 
                     values="M-30 0 C-30 -5, -25 -10, -20 -10 C-18 -15, -12 -15, -8 -12 C-5 -15, 2 -15, 5 -10 C10 -10, 15 -5, 15 0 C15 5, 10 10, 5 10 L-25 10 C-30 10, -30 5, -30 0 Z;
                             M-30 0 C-30 -5, -25 -10, -20 -10 C-18 -15, -12 -15, -8 -12 C-5 -15, 2 -15, 5 -10 C10 -10, 15 -5, 15 0 C15 5, 10 10, 5 10 L-25 10 C-30 10, -30 5, -30 0 Z" 
                     dur="4s" repeatCount="indefinite"/>
          </path>
          
          <!-- Cloud shadow layer -->
          <path d="M-28 2 C-28 -3, -23 -8, -18 -8 C-16 -13, -10 -13, -6 -10 C-3 -13, 4 -13, 7 -8 C12 -8, 17 -3, 17 2 C17 7, 12 12, 7 12 L-23 12 C-28 12, -28 7, -28 2 Z" 
                fill="#546E7A" opacity="0.7"/>
        </g>
        
        <!-- Enhanced rain drops -->
        <g stroke="#4FC3F7" stroke-width="3" stroke-linecap="round">
          <!-- First row of rain -->
          <line x1="20" y1="45" x2="17" y2="60">
            <animate attributeName="opacity" values="1;0.3;1" dur="1s" repeatCount="indefinite"/>
            <animate attributeName="y1" values="45;50;45" dur="1s" repeatCount="indefinite"/>
            <animate attributeName="y2" values="60;65;60" dur="1s" repeatCount="indefinite"/>
          </line>
          <line x1="35" y1="45" x2="32" y2="60">
            <animate attributeName="opacity" values="1;0.3;1" dur="1s" begin="0.2s" repeatCount="indefinite"/>
            <animate attributeName="y1" values="45;50;45" dur="1s" begin="0.2s" repeatCount="indefinite"/>
            <animate attributeName="y2" values="60;65;60" dur="1s" begin="0.2s" repeatCount="indefinite"/>
          </line>
          <line x1="50" y1="45" x2="47" y2="60">
            <animate attributeName="opacity" values="1;0.3;1" dur="1s" begin="0.4s" repeatCount="indefinite"/>
            <animate attributeName="y1" values="45;50;45" dur="1s" begin="0.4s" repeatCount="indefinite"/>
            <animate attributeName="y2" values="60;65;60" dur="1s" begin="0.4s" repeatCount="indefinite"/>
          </line>
          <line x1="65" y1="45" x2="62" y2="60">
            <animate attributeName="opacity" values="1;0.3;1" dur="1s" begin="0.6s" repeatCount="indefinite"/>
            <animate attributeName="y1" values="45;50;45" dur="1s" begin="0.6s" repeatCount="indefinite"/>
            <animate attributeName="y2" values="60;65;60" dur="1s" begin="0.6s" repeatCount="indefinite"/>
          </line>
          <line x1="80" y1="45" x2="77" y2="60">
            <animate attributeName="opacity" values="1;0.3;1" dur="1s" begin="0.8s" repeatCount="indefinite"/>
            <animate attributeName="y1" values="45;50;45" dur="1s" begin="0.8s" repeatCount="indefinite"/>
            <animate attributeName="y2" values="60;65;60" dur="1s" begin="0.8s" repeatCount="indefinite"/>
          </line>
          
          <!-- Second row of rain -->
          <line x1="25" y1="65" x2="22" y2="80">
            <animate attributeName="opacity" values="1;0.3;1" dur="1s" begin="0.3s" repeatCount="indefinite"/>
            <animate attributeName="y1" values="65;70;65" dur="1s" begin="0.3s" repeatCount="indefinite"/>
            <animate attributeName="y2" values="80;85;80" dur="1s" begin="0.3s" repeatCount="indefinite"/>
          </line>
          <line x1="40" y1="65" x2="37" y2="80">
            <animate attributeName="opacity" values="1;0.3;1" dur="1s" begin="0.5s" repeatCount="indefinite"/>
            <animate attributeName="y1" values="65;70;65" dur="1s" begin="0.5s" repeatCount="indefinite"/>
            <animate attributeName="y2" values="80;85;80" dur="1s" begin="0.5s" repeatCount="indefinite"/>
          </line>
          <line x1="55" y1="65" x2="52" y2="80">
            <animate attributeName="opacity" values="1;0.3;1" dur="1s" begin="0.7s" repeatCount="indefinite"/>
            <animate attributeName="y1" values="65;70;65" dur="1s" begin="0.7s" repeatCount="indefinite"/>
            <animate attributeName="y2" values="80;85;80" dur="1s" begin="0.7s" repeatCount="indefinite"/>
          </line>
          <line x1="70" y1="65" x2="67" y2="80">
            <animate attributeName="opacity" values="1;0.3;1" dur="1s" begin="0.9s" repeatCount="indefinite"/>
            <animate attributeName="y1" values="65;70;65" dur="1s" begin="0.9s" repeatCount="indefinite"/>
            <animate attributeName="y2" values="80;85;80" dur="1s" begin="0.9s" repeatCount="indefinite"/>
          </line>
        </g>
        
        <!-- Splash effects -->
        <g fill="#4FC3F7" opacity="0.6">
          <ellipse cx="20" cy="85" rx="3" ry="1">
            <animate attributeName="rx" values="3;6;3" dur="1.5s" repeatCount="indefinite"/>
            <animate attributeName="opacity" values="0.6;0;0.6" dur="1.5s" repeatCount="indefinite"/>
          </ellipse>
          <ellipse cx="50" cy="85" rx="3" ry="1">
            <animate attributeName="rx" values="3;6;3" dur="1.5s" begin="0.5s" repeatCount="indefinite"/>
            <animate attributeName="opacity" values="0.6;0;0.6" dur="1.5s" begin="0.5s" repeatCount="indefinite"/>
          </ellipse>
          <ellipse cx="80" cy="85" rx="3" ry="1">
            <animate attributeName="rx" values="3;6;3" dur="1.5s" begin="1s" repeatCount="indefinite"/>
            <animate attributeName="opacity" values="0.6;0;0.6" dur="1.5s" begin="1s" repeatCount="indefinite"/>
          </ellipse>
        </g>
      </svg>
        `,
    
        "clear-day": `
        <svg width="200" height="200" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <!-- Enhanced sun with multiple layers -->
        <g transform="translate(50, 50)">
          <!-- Outer glow ring -->
          <circle cx="0" cy="0" r="28" fill="none" stroke="#FFD700" stroke-width="1" opacity="0.3">
            <animate attributeName="r" values="28;32;28" dur="4s" repeatCount="indefinite"/>
            <animate attributeName="opacity" values="0.3;0.1;0.3" dur="4s" repeatCount="indefinite"/>
          </circle>
          
          <!-- Sun rays -->
          <g stroke="#FFD700" stroke-width="4" stroke-linecap="round">
            <line x1="0" y1="-35" x2="0" y2="-45">
              <animate attributeName="opacity" values="0.6;1;0.6" dur="2s" repeatCount="indefinite"/>
            </line>
            <line x1="0" y1="35" x2="0" y2="45">
              <animate attributeName="opacity" values="0.6;1;0.6" dur="2s" begin="0.25s" repeatCount="indefinite"/>
            </line>
            <line x1="-35" y1="0" x2="-45" y2="0">
              <animate attributeName="opacity" values="0.6;1;0.6" dur="2s" begin="0.5s" repeatCount="indefinite"/>
            </line>
            <line x1="35" y1="0" x2="45" y2="0">
              <animate attributeName="opacity" values="0.6;1;0.6" dur="2s" begin="0.75s" repeatCount="indefinite"/>
            </line>
            <line x1="-25" y1="-25" x2="-32" y2="-32">
              <animate attributeName="opacity" values="0.6;1;0.6" dur="2s" begin="1s" repeatCount="indefinite"/>
            </line>
            <line x1="25" y1="25" x2="32" y2="32">
              <animate attributeName="opacity" values="0.6;1;0.6" dur="2s" begin="1.25s" repeatCount="indefinite"/>
            </line>
            <line x1="-25" y1="25" x2="-32" y2="32">
              <animate attributeName="opacity" values="0.6;1;0.6" dur="2s" begin="1.5s" repeatCount="indefinite"/>
            </line>
            <line x1="25" y1="-25" x2="32" y2="-32">
              <animate attributeName="opacity" values="0.6;1;0.6" dur="2s" begin="1.75s" repeatCount="indefinite"/>
            </line>
          </g>
          
          <!-- Main sun circle -->
          <circle cx="0" cy="0" r="22" fill="#FFD700">
            <animate attributeName="r" values="22;24;22" dur="3s" repeatCount="indefinite"/>
          </circle>
          
          <!-- Inner sun core -->
          <circle cx="0" cy="0" r="16" fill="#FFA500" opacity="0.8">
            <animate attributeName="r" values="16;18;16" dur="2.5s" repeatCount="indefinite"/>
          </circle>
          
          <!-- Bright center -->
          <circle cx="0" cy="0" r="10" fill="#FFEB3B" opacity="0.9">
            <animate attributeName="opacity" values="0.9;1;0.9" dur="2s" repeatCount="indefinite"/>
          </circle>
        </g>
        
        <!-- Floating light particles -->
        <g fill="#FFD700" opacity="0.7">
          <circle cx="20" cy="20" r="2">
            <animate attributeName="cy" values="20;15;20" dur="4s" repeatCount="indefinite"/>
            <animate attributeName="opacity" values="0;1;0" dur="4s" repeatCount="indefinite"/>
          </circle>
          <circle cx="80" cy="25" r="1.5">
            <animate attributeName="cy" values="25;20;25" dur="3.5s" repeatCount="indefinite"/>
            <animate attributeName="opacity" values="0;1;0" dur="3.5s" repeatCount="indefinite"/>
          </circle>
          <circle cx="75" cy="75" r="2">
            <animate attributeName="cy" values="75;70;75" dur="4.5s" repeatCount="indefinite"/>
            <animate attributeName="opacity" values="0;1;0" dur="4.5s" repeatCount="indefinite"/>
          </circle>
          <circle cx="25" cy="80" r="1.5">
            <animate attributeName="cy" values="80;75;80" dur="3.8s" repeatCount="indefinite"/>
            <animate attributeName="opacity" values="0;1;0" dur="3.8s" repeatCount="indefinite"/>
          </circle>
        </g>
      </svg>
        `,
    
        "clear-night": `
        <svg width="200" height="200" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <!-- Night sky gradient background -->
        <defs>
          <radialGradient id="nightSky">
            <stop offset="0%" style="stop-color:#1a237e;stop-opacity:0.4"/>
            <stop offset="100%" style="stop-color:#0d47a1;stop-opacity:0.2"/>
          </radialGradient>
        </defs>
        <rect width="100" height="100" fill="url(#nightSky)"/>
        
        <!-- Enhanced moon with phases -->
        <g transform="translate(70, 30)">
          <!-- Moon glow -->
          <circle cx="0" cy="0" r="22" fill="#F5F5DC" opacity="0.3">
            <animate attributeName="r" values="22;25;22" dur="4s" repeatCount="indefinite"/>
            <animate attributeName="opacity" values="0.3;0.5;0.3" dur="4s" repeatCount="indefinite"/>
          </circle>
          
          <!-- Main moon -->
          <circle cx="0" cy="0" r="18" fill="#F5F5DC">
            <animate attributeName="opacity" values="0.9;1;0.9" dur="3s" repeatCount="indefinite"/>
          </circle>
          
          <!-- Moon craters -->
          <circle cx="-5" cy="-3" r="2" fill="#E8E8D0" opacity="0.5"/>
          <circle cx="3" cy="4" r="1.5" fill="#E8E8D0" opacity="0.4"/>
          <circle cx="-2" cy="6" r="1" fill="#E8E8D0" opacity="0.3"/>
          
          <!-- Crescent shadow -->
          <circle cx="4" cy="-2" r="15" fill="#0d47a1"/>
        </g>
        
        <!-- Enhanced star field -->
        <g fill="white">
          <!-- Large stars -->
          <circle cx="25" cy="20" r="2">
            <animate attributeName="opacity" values="0.3;1;0.3" dur="2s" repeatCount="indefinite"/>
            <animate attributeName="r" values="2;2.5;2" dur="2s" repeatCount="indefinite"/>
          </circle>
          <circle cx="40" cy="35" r="1.5">
            <animate attributeName="opacity" values="0.3;1;0.3" dur="2.5s" begin="0.5s" repeatCount="indefinite"/>
            <animate attributeName="r" values="1.5;2;1.5" dur="2.5s" begin="0.5s" repeatCount="indefinite"/>
          </circle>
          <circle cx="30" cy="50" r="1.8">
            <animate attributeName="opacity" values="0.3;1;0.3" dur="3s" begin="1s" repeatCount="indefinite"/>
            <animate attributeName="r" values="1.8;2.3;1.8" dur="3s" begin="1s" repeatCount="indefinite"/>
          </circle>
          
          <!-- Medium stars -->
          <circle cx="50" cy="25" r="1.2">
            <animate attributeName="opacity" values="0.3;1;0.3" dur="2.2s" begin="1.5s" repeatCount="indefinite"/>
          </circle>
          <circle cx="15" cy="40" r="1">
            <animate attributeName="opacity" values="0.3;1;0.3" dur="2.8s" begin="0.3s" repeatCount="indefinite"/>
          </circle>
          <circle cx="85" cy="60" r="1.3">
            <animate attributeName="opacity" values="0.3;1;0.3" dur="2.4s" begin="0.8s" repeatCount="indefinite"/>
          </circle>
          <circle cx="60" cy="70" r="1.1">
            <animate attributeName="opacity" values="0.3;1;0.3" dur="3.2s" begin="1.2s" repeatCount="indefinite"/>
          </circle>
          
          <!-- Small stars -->
          <circle cx="10" cy="15" r="0.8">
            <animate attributeName="opacity" values="0.3;1;0.3" dur="2.6s" begin="0.6s" repeatCount="indefinite"/>
          </circle>
          <circle cx="90" cy="35" r="0.7">
            <animate attributeName="opacity" values="0.3;1;0.3" dur="2.9s" begin="1.4s" repeatCount="indefinite"/>
          </circle>
          <circle cx="45" cy="80" r="0.9">
            <animate attributeName="opacity" values="0.3;1;0.3" dur="2.3s" begin="0.9s" repeatCount="indefinite"/>
          </circle>
          <circle cx="75" cy="15" r="0.6">
            <animate attributeName="opacity" values="0.3;1;0.3" dur="3.1s" begin="1.7s" repeatCount="indefinite"/>
          </circle>
        </g>
        
        <!-- Shooting star -->
        <g>
          <line x1="10" y1="10" x2="30" y2="30" stroke="white" stroke-width="2" opacity="0">
            <animate attributeName="opacity" values="0;1;0" dur="3s" begin="2s" repeatCount="indefinite"/>
            <animate attributeName="x1" values="10;40;10" dur="3s" begin="2s" repeatCount="indefinite"/>
            <animate attributeName="y1" values="10;40;10" dur="3s" begin="2s" repeatCount="indefinite"/>
            <animate attributeName="x2" values="30;60;30" dur="3s" begin="2s" repeatCount="indefinite"/>
            <animate attributeName="y2" values="30;60;30" dur="3s" begin="2s" repeatCount="indefinite"/>
          </line>
        </g>
      </svg>
        `,
    
        "partly-cloudy-night": `
        <svg width="200" height="200" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <!-- Night sky gradient -->
  <defs>
    <radialGradient id="nightSky2">
      <stop offset="0%" style="stop-color:#1a237e;stop-opacity:0.4"/>
      <stop offset="100%" style="stop-color:#0d47a1;stop-opacity:0.2"/>
    </radialGradient>
  </defs>
  <rect width="100" height="100" fill="url(#nightSky2)"/>
  
  <!-- Moon with enhanced glow -->
  <g transform="translate(65, 35)">
    <!-- Moon glow effect -->
    <circle cx="0" cy="0" r="20" fill="#F5F5DC" opacity="0.3">
      <animate attributeName="r" values="20;23;20" dur="4s" repeatCount="indefinite"/>
      <animate attributeName="opacity" values="0.3;0.5;0.3" dur="4s" repeatCount="indefinite"/>
    </circle>
    
    <!-- Main moon -->
    <circle cx="0" cy="0" r="16" fill="#F5F5DC" opacity="0.9">
      <animate attributeName="opacity" values="0.8;1;0.8" dur="3s" repeatCount="indefinite"/>
    </circle>
    
    <!-- Moon surface details -->
    <circle cx="-4" cy="-2" r="1.8" fill="#E8E8D0" opacity="0.5"/>
    <circle cx="2" cy="3" r="1.2" fill="#E8E8D0" opacity="0.4"/>
    
    <!-- Crescent shadow -->
    <circle cx="3" cy="-1" r="13" fill="#0d47a1"/>
  </g>
  
  <!-- Enhanced star field -->
  <g fill="white">
    <circle cx="25" cy="25" r="1.5">
      <animate attributeName="opacity" values="0.3;1;0.3" dur="2.5s" repeatCount="indefinite"/>
    </circle>
    <circle cx="85" cy="30" r="1.2">
      <animate attributeName="opacity" values="0.3;1;0.3" dur="2.8s" begin="0.7s" repeatCount="indefinite"/>
    </circle>
    <circle cx="30" cy="45" r="1.4">
      <animate attributeName="opacity" values="0.3;1;0.3" dur="3s" begin="1.2s" repeatCount="indefinite"/>
    </circle>
    <circle cx="15" cy="35" r="1">
      <animate attributeName="opacity" values="0.3;1;0.3" dur="2.6s" begin="0.4s" repeatCount="indefinite"/>
    </circle>
    <circle cx="80" cy="50" r="0.8">
      <animate attributeName="opacity" values="0.3;1;0.3" dur="3.2s" begin="1.5s" repeatCount="indefinite"/>
    </circle>
  </g>
  
  <!-- Large animated cloud with night coloring -->
  <g transform="translate(25, 60)">
    <!-- Main cloud body -->
    <path d="M0 0 C0 -5, 5 -10, 10 -10 C12 -15, 18 -15, 22 -12 C25 -15, 32 -15, 35 -10 C40 -10, 45 -5, 45 0 C45 5, 40 10, 35 10 L5 10 C0 10, 0 5, 0 0 Z" 
          fill="#546E7A" opacity="0.8">
      <animateTransform attributeName="transform" type="translate" values="0,0; 4,0; 0,0" dur="6s" repeatCount="indefinite"/>
    </path>
    
    <!-- Cloud depth layer -->
    <path d="M2 3 C2 -2, 7 -7, 12 -7 C14 -12, 20 -12, 24 -9 C27 -12, 34 -12, 37 -7 C42 -7, 47 -2, 47 3 C47 8, 42 13, 37 13 L7 13 C2 13, 2 8, 2 3 Z" 
          fill="#37474F" opacity="0.6">
      <animateTransform attributeName="transform" type="translate" values="0,0; 3,0; 0,0" dur="5s" repeatCount="indefinite"/>
    </path>
    
    <!-- Cloud highlights -->
    <ellipse cx="15" cy="-2" rx="8" ry="4" fill="#78909C" opacity="0.3">
      <animate attributeName="opacity" values="0.3;0.5;0.3" dur="3s" repeatCount="indefinite"/>
    </ellipse>
  </g>
</svg>
      </svg>
        `,
    
        "cloudy": `
        <svg width="200" height="200" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <!-- Background cloud layer (farthest) -->
        <g transform="translate(50, 25)" opacity="0.4">
          <path d="M-25 0 C-25 -5, -20 -10, -15 -10 C-13 -15, -7 -15, -3 -12 C0 -15, 7 -15, 10 -10 C15 -10, 20 -5, 20 0 C20 5, 15 10, 10 10 L-20 10 C-25 10, -25 5, -25 0 Z" 
                fill="#B0BEC5">
            <animateTransform attributeName="transform" type="translate" values="0,0; -3,0; 0,0" dur="8s" repeatCount="indefinite"/>
          </path>
        </g>
        
        <!-- Middle cloud layer -->
        <g transform="translate(50, 45)" opacity="0.7">
          <path d="M-30 0 C-30 -5, -25 -10, -20 -10 C-18 -15, -12 -15, -8 -12 C-5 -15, 2 -15, 5 -10 C10 -10, 15 -5, 15 0 C15 5, 10 10, 5 10 L-25 10 C-30 10, -30 5, -30 0 Z" 
                fill="#CFD8DC">
            <animateTransform attributeName="transform" type="translate" values="0,0; 3,0; 0,0" dur="6s" repeatCount="indefinite"/>
          </path>
        </g>
        
        <!-- Main foreground cloud -->
        <g transform="translate(50, 65)">
          <!-- Primary cloud body -->
          <path d="M-35 0 C-35 -5, -30 -10, -25 -10 C-23 -15, -17 -15, -13 -12 C-10 -15, -3 -15, 0 -10 C5 -10, 10 -5, 10 0 C10 5, 5 10, 0 10 L-30 10 C-35 10, -35 5, -35 0 Z" 
                fill="#ECEFF1">
            <animateTransform attributeName="transform" type="translate" values="0,0; -2,0; 0,0" dur="7s" repeatCount="indefinite"/>
          </path>
          
          <!-- Cloud depth and shadows -->
          <path d="M-33 2 C-33 -3, -28 -8, -23 -8 C-21 -13, -15 -13, -11 -10 C-8 -13, -1 -13, 2 -8 C7 -8, 12 -3, 12 2 C12 7, 7 12, 2 12 L-28 12 C-33 12, -33 7, -33 2 Z" 
                fill="#B0BEC5" opacity="0.6">
            <animateTransform attributeName="transform" type="translate" values="0,0; -1.5,0; 0,0" dur="6.5s" repeatCount="indefinite"/>
          </path>
          
          <!-- Cloud highlights and details -->
          <ellipse cx="-15" cy="-3" rx="12" ry="6" fill="#FFFFFF" opacity="0.4">
            <animate attributeName="opacity" values="0.4;0.6;0.4" dur="4s" repeatCount="indefinite"/>
          </ellipse>
          <ellipse cx="5" cy="-2" rx="8" ry="4" fill="#FFFFFF" opacity="0.3">
            <animate attributeName="opacity" values="0.3;0.5;0.3" dur="3.5s" repeatCount="indefinite"/>
          </ellipse>
          
          <!-- Additional cloud puffs for depth -->
          <circle cx="-20" cy="0" r="8" fill="#CFD8DC" opacity="0.5">
            <animate attributeName="r" values="8;9;8" dur="5s" repeatCount="indefinite"/>
          </circle>
          <circle cx="0" cy="2" r="6" fill="#CFD8DC" opacity="0.4">
            <animate attributeName="r" values="6;7;6" dur="4.5s" repeatCount="indefinite"/>
          </circle>
        </g>
        
        <!-- Small floating cloud elements -->
        <g transform="translate(20, 35)" opacity="0.5">
          <ellipse cx="0" cy="0" rx="8" ry="4" fill="#B0BEC5">
            <animateTransform attributeName="transform" type="translate" values="0,0; 2,0; 0,0" dur="5s" repeatCount="indefinite"/>
          </ellipse>
        </g>
        
        <g transform="translate(75, 40)" opacity="0.4">
          <ellipse cx="0" cy="0" rx="6" ry="3" fill="#CFD8DC">
            <animateTransform attributeName="transform" type="translate" values="0,0; -2,0; 0,0" dur="6s" repeatCount="indefinite"/>
          </ellipse>
        </g>
      </svg>
      </svg>
        `
    };












let search = document.querySelector("input")
let mainContent = document.querySelector(".mainContent")
let getBtn = document.querySelector(".getBtn")


run();


let tempVal = "";
search.addEventListener("keypress", (e) => {
    if (e.key == "Enter") {
        if (tempVal == search.value) {
            return;
        }
        tempVal = search.value
        run()
     
    }
})

getBtn.addEventListener("click", (e) => {
    
        if (tempVal == search.value) {
            return;
        }
        tempVal = search.value
        run()
        
    
})

function run() {
    loading()
    let place = search.value || "Tenkasi";
    const response = fetch(
        `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${place}?unitGroup=us&key=3R6E3BVKXQL8T2F6HVDKG8DUA&contentType=json`
    );
    response.then((data) => {
        return data.json();
    }).then((val) => {
        console.log(val)
       
        
        weather(val)
    }).catch((err) => {
        console.log(err)
        errorHandling(err)
    })


}


function loading(){
  mainContent.innerHTML = ` 
  <div class="loadingAnimation">
    <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" width="200" height="200">
      <defs>
      <radialGradient id="coreGradient">
      <stop offset="0%" style="stop-color:#4361ee;stop-opacity:1" />
      <stop offset="50%" style="stop-color:#3f37c9;stop-opacity:0.8" />
      <stop offset="100%" style="stop-color:#3a0ca3;stop-opacity:0.3" />
      </radialGradient>
      <radialGradient id="orbitGradient">
      <stop offset="0%" style="stop-color:#4cc9f0;stop-opacity:0.9" />
      <stop offset="100%" style="stop-color:#4361ee;stop-opacity:0.3" />
      </radialGradient>
      <filter id="glow">
      <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
      <feMerge>
      <feMergeNode in="coloredBlur"/>
      <feMergeNode in="SourceGraphic"/>
      </feMerge>
      </filter>
      </defs>
      
      <!-- Outer orbit ring -->
      <circle cx="100" cy="100" r="80" fill="none" stroke="url(#orbitGradient)" stroke-width="2" opacity="0.8">
      <animateTransform
      attributeName="transform"
      type="rotate"
      from="0 100 100"
      to="360 100 100"
      dur="20s"
      repeatCount="indefinite"/>
      </circle>
      
      <!-- Middle orbit ring -->
      <circle cx="100" cy="100" r="60" fill="none" stroke="url(#orbitGradient)" stroke-width="2.5" opacity="0.8">
      <animateTransform
      attributeName="transform"
      type="rotate"
      from="360 100 100"
      to="0 100 100"
      dur="15s"
      repeatCount="indefinite"/>
      </circle>
      
      <!-- Inner orbit ring -->
      <circle cx="100" cy="100" r="40" fill="none" stroke="url(#orbitGradient)" stroke-width="2" opacity="0.9">
      <animateTransform
      attributeName="transform"
      type="rotate"
      from="0 100 100"
      to="360 100 100"
      dur="10s"
      repeatCount="indefinite"/>
      </circle>
      
      <!-- Orbiting particles -->
      <g filter="url(#glow)">
      <animateTransform
      attributeName="transform"
      type="rotate"
      from="0 100 100"
      to="360 100 100"
      dur="8s"
      repeatCount="indefinite"/>
      <circle cx="180" cy="100" r="5" fill="#7209b7">
      <animate attributeName="r" values="5;7;5" dur="2s" repeatCount="indefinite"/>
      <animate attributeName="opacity" values="0.9;1;0.9" dur="2s" repeatCount="indefinite"/>
      </circle>
      </g>
      
      <g filter="url(#glow)">
      <animateTransform
      attributeName="transform"
      type="rotate"
      from="120 100 100"
      to="480 100 100"
      dur="6s"
      repeatCount="indefinite"/>
      <circle cx="160" cy="100" r="4" fill="#560bad">
      <animate attributeName="r" values="4;6;4" dur="1.5s" repeatCount="indefinite"/>
      <animate attributeName="opacity" values="0.8;1;0.8" dur="1.5s" repeatCount="indefinite"/>
      </circle>
      </g>
      
      <g filter="url(#glow)">
      <animateTransform
      attributeName="transform"
      type="rotate"
      from="240 100 100"
      to="600 100 100"
      dur="10s"
      repeatCount="indefinite"/>
      <circle cx="140" cy="100" r="4.5" fill="#480ca8">
      <animate attributeName="r" values="4.5;6.5;4.5" dur="2.5s" repeatCount="indefinite"/>
      <animate attributeName="opacity" values="0.9;1;0.9" dur="2.5s" repeatCount="indefinite"/>
      </circle>
      </g>
      
      <!-- Central core with pulsing effect -->
      <g transform="translate(100,100)" filter="url(#glow)">
      <!-- Outer glow -->
      <circle r="25" fill="url(#coreGradient)" opacity="0.5">
      <animate attributeName="r" values="25;35;25" dur="3s" repeatCount="indefinite"/>
      <animate attributeName="opacity" values="0.5;0.2;0.5" dur="3s" repeatCount="indefinite"/>
      </circle>
      
      <!-- Middle layer -->
      <circle r="18" fill="url(#coreGradient)" opacity="0.7">
      <animate attributeName="r" values="18;22;18" dur="2s" repeatCount="indefinite"/>
      </circle>
      
      <!-- Inner core -->
      <circle r="10" fill="#4361ee">
      <animate attributeName="r" values="10;12;10" dur="1s" repeatCount="indefinite"/>
      <animate attributeName="fill" values="#4361ee;#3f37c9;#4361ee" dur="1s" repeatCount="indefinite"/>
      </circle>
      
      <!-- Bright center -->
      <circle r="4" fill="#b5179e">
      <animate attributeName="opacity" values="1;0.7;1" dur="0.8s" repeatCount="indefinite"/>
      </circle> </g>
      
      <!-- Floating particles -->
      <circle cx="30" cy="30" r="2.5" fill="#f72585" opacity="0.8">
      <animate attributeName="cy" values="30;25;30" dur="4s" repeatCount="indefinite"/>
      <animate attributeName="opacity" values="0.8;0.4;0.8" dur="4s" repeatCount="indefinite"/>
      </circle>
      
      <circle cx="170" cy="170" r="3" fill="#3a0ca3" opacity="0.7">
      <animate attributeName="cy" values="170;165;170" dur="3.5s" repeatCount="indefinite"/>
      <animate attributeName="opacity" values="0.7;0.3;0.7" dur="3.5s" repeatCount="indefinite"/>
      </circle>
      
      <circle cx="170" cy="30" r="2" fill="#4361ee" opacity="0.8">
      <animate attributeName="cy" values="30;35;30" dur="3s" repeatCount="indefinite"/>
      <animate attributeName="opacity" values="0.8;0.4;0.8" dur="3s" repeatCount="indefinite"/>
      </circle>
      </svg>
  </div> `
}


function weather(data) {

  mainContent.innerHTML=`<div>
  <div class="showWeather">
    <div>
      <div class="placeName">
        <h3>

        </h3>
      </div>
      <div class="temprature">

      </div>
      <div class="condition">
        <h4>

        </h4>
      </div>
    </div>
    <div class="Weathericon">

    </div>
  </div>
  <div class="conditionDetails">
  </div>
</div>
<div>
  <div>
    <div>
      <h2>
        7-Day Forecast
      </h2>
    </div>
    <div class="sevenDaysForecast">

    </div>
  </div>
</div>`
  let conditionDetails = document.querySelector(".conditionDetails")
  let sevenDaysForecast = document.querySelector(".sevenDaysForecast")
  let placeName = document.querySelector(".placeName>h3")
  let temp = document.querySelector(".temprature")
  let conditionDiv = document.querySelector(".condition>h4")

  let Weathericon = document.querySelector(".Weathericon")

    conditionDetails.innerHTML = ""
    sevenDaysForecast.innerHTML = ""
    let condition = data.currentConditions.conditions
    let days = data.days
    let place = data.resolvedAddress
    let temperature = data.currentConditions.temp
    let icon = data.currentConditions.icon


    placeName.textContent = place
    temp.innerHTML = ` <h1>
    ${temperature}
</h1>
<p>
    °F
</p>
`
    conditionDiv.textContent = condition

    
    
    Weathericon.innerHTML = weatherIcons[data.currentConditions.icon];
    
    
    for (let i = 0; i < currentConditions.length; i++) {
        let text = data.currentConditions[currentConditions[i]] + ((i == 0) ? "%" :(i ==1)?"W/m²": (i == 2) ? " mph" : (i == 4) ? " mi" : "")
        conditionDetails.insertAdjacentHTML("beforeend", `
        <div>
        <div>
            ${svgs[i]}
        </div>
        <div>
            <div>
                <p>
                    ${currentConditions[i]}
                </p>
            </div>
            <div>
                <h3>
                    ${text}
                </h3>
            </div>
        </div>
    </div>
        `)
    }


    for (let i = 0; i < 7; i++) {

        let now = new Date(days[i]["datetime"]);
        const dayOfWeekNumber = now.getDay();
        const weekdays = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
        const dayName = i == 0 ? "Today" : weekdays[dayOfWeekNumber];
        if(1==1){}
        sevenDaysForecast.insertAdjacentHTML("beforeend", `
            <div>
                <div>${dayName}</div>
                <div></div>
                <div>${days[i].temp}°</div>
            </div>
        `);
    }





}





function errorHandling(){
  mainContent.innerHTML = `<div class="errorContent error">
  <h3>
  Something went wrong....
</h3>
<p>
   Check the place  or try again
</p>
</div>`

}





