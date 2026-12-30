// Language switch. The page is written in English; this file holds the Korean text.
// Each entry is 'English text in index.html': 'Korean text'. If you change an English
// sentence in index.html, change it here too, or that sentence stays in English.
{
  const ko = {
    // Menu
    'About': '소개', 'News': '소식', 'Research': '연구', 'Projects': '프로젝트', 'Teaching': '강의',

    // Introduction
    "Hi, I'm Yeyeong.": '안녕하세요, 이예영입니다.',
    "I also go by Elly. I'm an undergraduate in Financial Mathematics at <b>Gachon University</b>, graduating in February 2028. I rank first in my class, with a GPA of 4.43/4.50.":
      '<b>가천대학교</b>에서 금융수학을 전공하고 있고, 2028년 2월에 졸업할 예정입니다. 학과 석차 1등이며 평점은 4.43/4.50입니다.',
    "Since October 2026 I have been a research intern at the <b>Visual and Geometric Intelligence Lab</b>, Seoul National University, with Prof. <b>Jaesik Park</b>. I work on latent world models, focusing on how to specify goals without relying on goal images. I'm also interested in flow-based generative models.":
      '2026년 10월부터 서울대학교 <b>VGI Lab</b>(Visual and Geometric Intelligence Lab)에서 <b>박재식</b> 교수님의 지도를 받으며 연구 인턴으로 일하고 있습니다. Latent world model을 연구하고, 그중에서도 goal image 없이 목표를 지정하는 방법에 집중하고 있습니다. Flow 기반 생성 모델에도 관심이 있습니다.',
    'Earlier in 2026 I was a research assistant for Prof. <b>Namkyeong Cho</b> at Gachon, reading papers and running benchmarks on physics-informed neural networks.':
      '그 전에는 가천대학교 <b>조남경</b> 교수님 연구실에서 학부 연구보조로 일하며 physics-informed neural network(PINN) 논문을 읽고 벤치마크 실험을 했습니다.',

    // News
    'Dec 2026': '2026년 12월', 'Nov 2026': '2026년 11월', 'Oct 2026': '2026년 10월', 'Jul 2026': '2026년 7월', 'Mar 2026': '2026년 3월', 'Jan 2025': '2025년 1월',
    'Put <b>MarketSense AI</b>, our team project on the Korean stock market, on GitHub.': '한국 주식시장을 다룬 팀 프로젝트 <b>MarketSense AI</b>를 GitHub에 공개했습니다.',
    'Ran two sets of toy experiments on JEPA: mean collapse and hidden-state tracking.': 'JEPA의 mean collapse와 hidden state 추적을 주제로 toy 실험을 했습니다.',
    'Joined the <b>VGI Lab</b> at Seoul National University.': '서울대학교 <b>VGI Lab</b>에 합류했습니다.',
    'Received the <b>National Excellence Scholarship</b> (Science and Engineering).': '<b>국가우수장학금(이공계)</b>을 받았습니다.',
    'Started as a research assistant and a linear algebra TA at Gachon University.': '가천대학교에서 학부 연구보조와 선형대수 조교를 시작했습니다.',
    'Winter study abroad program at the <b>University of Sheffield</b>, UK.': '영국 <b>University of Sheffield</b>에서 겨울 단기 해외수업을 들었습니다.',

    // Research
    'Seoul National University, VGI Lab': '서울대학교 VGI Lab',
    'Undergraduate research intern with Prof. Jaesik Park, Oct 2026 to present': '학부 연구 인턴, 박재식 교수님, 2026년 10월 ~ 현재',
    'angle': '각도', 'position': '위치', 'or': '또는', 'Goal image': '목표 이미지', 'Only what matters': '필요한 정보만',
    'Two ways to tell a planner where the T block should end up.': 'T 블록이 도착할 곳을 planner에게 알려주는 두 가지 방법.',
    'Some latent world models plan toward a goal image. Often, though, only part of that image matters, such as where an object should be and which way it should face. I study how to state just that part as the goal and still get a good plan.':
      '목표를 이미지로 받아 계획을 세우는 latent world model이 있습니다. 하지만 실제로 중요한 것은 물체의 위치나 방향처럼 이미지의 일부일 때가 많습니다. 저는 그 필요한 부분만 목표로 주고도 좋은 계획을 얻는 방법을 연구합니다.',
    "So far I have been working with the Push-T task. I test whether an object's position and angle can be read from the model's latent space, turn them into a planning cost, and compare the plans with ones made from a goal image.":
      '지금은 Push-T 환경에서 실험하고 있습니다. 모델의 latent space에서 물체의 위치와 각도를 읽어낼 수 있는지 확인하고, 이를 planning cost로 바꾼 뒤, goal image로 세운 계획과 비교합니다.',
    'Gachon University': '가천대학교',
    'Undergraduate research assistant with Prof. Namkyeong Cho, Mar to Aug 2026': '학부 연구보조, 조남경 교수님, 2026년 3월 ~ 8월',
    'Weights change with': '가중치를 정하는 시간', 'Wave gets steeper': '점점 가팔라지는 파동',
    'Time sets the network weights, so it can follow a Burgers wave as it steepens (light to dark).': '시간이 신경망의 가중치를 정하므로, 점점 가팔라지는 Burgers 파동을 따라갈 수 있습니다(연한 색에서 진한 색 순서).',
    'Physics-informed neural networks for time-dependent PDEs. I ran five benchmarks with the published Time-Induced Neural Network code and compared them with the paper.':
      '시간에 따라 변하는 편미분방정식(PDE)을 PINN으로 푸는 연구입니다. 공개된 Time-Induced Neural Network 코드로 벤치마크 5개를 실행하고 논문 결과와 비교했습니다.',
    "I also looked at how the network's first-layer weights change over time on the viscous Burgers equation, and presented papers on neural PDE solvers and diffusion models.":
      'Viscous Burgers 방정식에서 첫 번째 층의 가중치가 시간에 따라 어떻게 바뀌는지도 살펴봤고, neural PDE solver와 diffusion model 논문을 발표했습니다.',
    'Does CFG make a flow map simpler?': 'CFG는 flow map을 더 단순하게 만들까?',
    'Classifier-free guidance is known to help flow-map models train. I checked whether it also makes the map itself simpler, using a 2D example where the exact velocity is known. The complexity measure dropped from 1.25 to 0.58 as guidance went from 1 to 4.':
      'Classifier-free guidance(CFG)는 flow map 모델의 학습을 돕는다고 알려져 있습니다. 정확한 velocity를 아는 2D 예제로 map 자체도 단순해지는지 확인했습니다. Guidance를 1에서 4로 올리자 복잡도 지표가 1.25에서 0.58로 줄었습니다.',
    'Does a JEPA predictor collapse to the mean?': 'JEPA predictor는 평균으로 collapse할까?',
    'One worry about JEPA is that the predictor just learns to output the average. In these toy experiments that happened only when the input said nothing about the target. In the shell game experiment, the encoder was the part that collapsed.':
      'JEPA에는 predictor가 평균만 출력하도록 학습될 수 있다는 우려가 있습니다. 이 toy 실험에서는 입력에 target에 대한 정보가 전혀 없을 때만 그런 일이 생겼습니다. Shell game 실험에서 collapse한 쪽은 encoder였습니다.',
    'Can a toy JEPA track a hidden state?': 'Toy JEPA는 hidden state를 추적할 수 있을까?',
    "The model sees positions only, and I tested whether it picks up velocity. It looked like it did, but an untrained network scored almost as well. So this setup can't show that JEPA training is the reason.":
      '위치만 보는 모델이 속도까지 알아내는지 실험했습니다. 알아내는 것처럼 보였지만, 학습하지 않은 네트워크의 점수도 거의 비슷했습니다. 그래서 이 실험만으로는 JEPA 학습 덕분이라고 말할 수 없습니다.',
    'Code and results': '코드와 결과',

    // Projects
    'Outcome': '결과',
    'Team lead, team of four, Fall 2026': '팀장, 4인 팀, 2026년 2학기',
    'How much stock should you hold when the market gets rough? We sorted about 30 years of KOSPI trading days into four market regimes, compared rules for setting the stock weight, and built a simulator where you pick your own.':
      '시장이 흔들릴 때 주식을 얼마나 들고 있어야 할까요? 약 30년간의 KOSPI 거래일을 네 가지 시장 국면으로 나누고, 주식 비중을 정하는 규칙들을 비교했습니다. 비중을 직접 정해 볼 수 있는 시뮬레이터도 만들었습니다.',
    'A simple weekly volatility rule (EWMA) kept risk closest to our 15% target and had smaller losses than holding the index, in exchange for a lower return. A+ in the course.':
      '매주 변동성에 맞춰 비중을 조절하는 간단한 규칙(EWMA)이 목표 위험 15%에 가장 가까웠습니다. 지수를 그대로 보유할 때보다 낙폭은 작았고, 대신 수익률은 낮았습니다. 과목 성적은 A+입니다.',
    'Weekly EWMA rule': '주 1회 EWMA', 'Holding KOSPI': 'KOSPI 보유',
    'Closeness to risk target (1 is best)': '목표 위험에 가까운 정도 (1이 최고)', 'Largest drop': '최대 낙폭', 'Return': '수익률',
    'Averages over 38 separate 120-day periods since 2008. Trading costs and dividends are not included.': '2008년 이후 겹치지 않는 120거래일 구간 38개의 평균입니다. 거래비용과 배당은 반영하지 않았습니다.',
    'The four market regimes': '네 가지 시장 국면',
    'Market regime': '시장 국면', 'Yearly volatility': '연율화 변동성', 'Fall from 60-day high': '60일 고점 대비 낙폭',
    'Calm, rising': '저변동 상승', 'Mild, falling': '중저변동 하락', 'Choppy, rising': '중고변동 상승', 'Turbulent, falling': '고변동 하락',
    'Team of five, Spring 2026': '5인 팀, 2026년 1학기',
    'A budgeting app where a bee checks your calendar, estimates what you will spend, and nags you when you overspend.': '꿀벌 캐릭터가 캘린더를 보고 쓸 돈을 예상해 주고, 과소비하면 잔소리하는 예산 관리 앱입니다.',
    'An app prototype with budgeting, spending records and a spending-type quiz. I gave the final presentation. A+ in the course.': '예산 관리, 소비 기록, 소비 유형 테스트를 담은 앱 프로토타입을 만들었고, 최종 발표를 맡았습니다. 과목 성적은 A+입니다.',
    'Slides (PDF, Korean)': '발표 자료 (PDF)',
    'CAPM portfolio analysis': 'CAPM 포트폴리오 분석',
    'Team lead, team of three, Fall 2025': '팀장, 3인 팀, 2025년 2학기',
    'A Python program that takes three stocks and finds the mix with the best return for its risk.': '주식 세 종목을 넣으면 위험 대비 수익이 가장 좋은 비중을 찾아 주는 Python 프로그램입니다.',
    'For Samsung Electronics, SK hynix and Hyundai Motor, it picked 57% SK hynix and 43% Hyundai. A+ in the course.': '삼성전자, SK하이닉스, 현대차를 넣었을 때 SK하이닉스 57%, 현대차 43%를 골랐습니다. 과목 성적은 A+입니다.',
    'AI humidifier': 'AI 가습기',
    'Team lead, 2024': '팀장, 2024년',
    'A humidifier with temperature and humidity sensors. I led the team and worked on the Arduino wiring.': '온도와 습도 센서를 단 가습기입니다. 팀장을 맡았고 Arduino 연결 작업에 참여했습니다.',
    "A prototype that won the university President's Award for creativity.": '완성한 프로토타입으로 가천대학교 총장 창의상을 받았습니다.',
    'Award day photo': '수상 사진',

    // Teaching, education and awards
    'Teaching assistant, Linear Algebra': '선형대수 조교', 'Gachon University, Mar to Aug 2026': '가천대학교, 2026년 3월 ~ 8월',
    'Calculus tutor': '미분적분학 튜터', 'Gachon University, Fall 2025 and Fall 2026': '가천대학교, 2025년 2학기, 2026년 2학기',
    'High school math teacher, part-time': '고등부 수학 강사 (파트타임)', 'Private math academy, 2024 to early 2026': '수학학원, 2024년 ~ 2026년 초',
    'Student instructor, Calculus I': 'Calculus I 학생 강의', 'Demonstration lecture, May 2025': '시범 강의, 2025년 5월',
    'Education and awards': '학력과 수상',
    'B.S. in Financial Mathematics, Gachon University': '가천대학교 금융수학과 학사과정',
    'Expected Feb 2028. GPA 4.43/4.50. Ranked 1st of 77 as of Spring 2026': '2028년 2월 졸업 예정. 평점 4.43/4.50. 2026년 1학기 기준 석차 1/77',
    'National Excellence Scholarship (Science and Engineering)': '국가우수장학금(이공계)', 'Korea Student Aid Foundation, Spring and Fall 2026': '한국장학재단, 2026년 1학기, 2학기',
    'Academic Excellence Scholarship, Gachon University': '가천대학교 성적우수장학금', 'Selected four semesters in a row, Fall 2024 to Spring 2026': '2024년 2학기 ~ 2026년 1학기, 네 학기 연속 선발',
    "President's Award for creativity, Gachon University": '가천대학교 총장 창의상', '2024, for the AI humidifier project': '2024년, AI 가습기 프로젝트',

    // Footer
    "<b>Thanks for stopping by.</b> If something here caught your interest, I'd love to hear from you.": '<b>들러 주셔서 감사합니다.</b> 관심 가는 내용이 있다면 편하게 연락 주세요.',
    '© 2026 Yeyeong Lee. Last updated December 2026.': '© 2026 Yeyeong Lee. 2026년 12월 업데이트.',

    // Descriptions for screen readers
    'Dots flowing from random noise into the name Yeyeong Lee': '무작위 노이즈에서 Yeyeong Lee라는 이름으로 모이는 점들',
    'Time, from noise to the name': '노이즈에서 이름까지의 시간',
    'Two ways to state a goal. On the left, a full image with the T block and the pusher. On the right, only the position and angle of the T block.': '목표를 주는 두 가지 방법. 왼쪽은 T 블록과 pusher가 있는 전체 이미지, 오른쪽은 T 블록의 위치와 각도만.',
    'On the left, a small network whose weights are set by time t. On the right, a solution of the viscous Burgers equation that starts as a smooth wave and becomes steep.': '왼쪽은 시간 t가 가중치를 정하는 작은 신경망, 오른쪽은 부드러운 파동에서 점점 가팔라지는 viscous Burgers 방정식의 해.',
    'KOSPI market regimes': 'KOSPI 시장 국면',
    'Three plots showing contraction, mapping complexity and its change over time as guidance grows': 'Guidance가 커질 때의 수축, 매핑 복잡도, 시간에 따른 변화를 보여주는 그래프 세 개',
    'Shell game experiment: encoder distance, tracking accuracy and predicted latents': 'Shell game 실험의 encoder 거리, 추적 정확도, 예측한 latent',
    'Velocity probe error for trained and untrained recurrent models': '학습한 순환 모델과 학습하지 않은 순환 모델의 속도 probe 오차',
    'Beconomy app screen with a bee character': '꿀벌 캐릭터가 있는 Beconomy 앱 화면',
    'Efficient frontier and capital market line for three Korean stocks': '한국 주식 세 종목의 효율적 투자선과 자본시장선',
    'Creativity award certificate from the Creative N-Tree Camp': '창의 N-Tree 캠프 창의상 상장',
    'Main': '주 메뉴', 'Language': '언어', 'Email': '이메일'
  };

  const spots = [];
  for (const el of document.querySelectorAll('nav a,h1,h2,h3,h4,p,p span,dt,dd,li b,li span,figcaption,svg text,svg .w,th,.bars span,a,small')) {
    const en = el.innerHTML.trim();
    if (Object.hasOwn(ko, en)) spots.push([el, null, en]);
  }
  for (const el of document.querySelectorAll('[alt],[aria-label],[title]')) for (const at of ['alt', 'aria-label', 'title']) {
    const en = el.getAttribute(at);
    if (en && Object.hasOwn(ko, en)) spots.push([el, at, en]);
  }

  const buttons = document.querySelectorAll('.lang button');
  const show = lang => {
    const korean = lang === 'ko';
    if (korean && !document.getElementById('kofont')) document.head.insertAdjacentHTML('beforeend',
      '<link id="kofont" rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+KR:wght@400;600;700&display=swap">');
    document.documentElement.lang = lang;
    for (const [el, at, en] of spots) {
      const text = korean ? ko[en] : en;
      if (at) el.setAttribute(at, text); else el.innerHTML = text;
    }
    for (const b of buttons) b.setAttribute('aria-pressed', b.value === lang);
  };

  // English unless the address ends in ?lang=ko, so a Korean link can be shared.
  for (const b of buttons) b.addEventListener('click', () => {
    show(b.value);
    const url = new URL(location);
    if (b.value === 'ko') url.searchParams.set('lang', 'ko'); else url.searchParams.delete('lang');
    history.replaceState(null, '', url);
  });
  if (new URLSearchParams(location.search).get('lang') === 'ko') show('ko');
}
