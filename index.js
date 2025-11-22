console.log('안녕');  // js에서는 console이 print개념
// html에 있는 search클래스
// document는 현재 html파일이라 생각(소스 코드)
const searchEl = document.querySelector('.search');

// search 안에 있는 input tag 불러오기
// const searchInputEl = searchEl.querySelector(.input); 도 가능
const searchInputEl = document.querySelector('.search input');

searchEl.addEventListener('click', function(){
  searchInputEl.focus(); // 돋보기 모양을 누르면 input 활성화
}); // Listener:대기한다 => click이 일어나기 전까지 대기
// function: 익명함수
searchInputEl.addEventListener('focus',function(){
  searchInputEl.setAttribute('placeholder','통합검색');
  searchEl.classList.add('focused');
});
searchInputEl.addEventListener('blur',function(){
  searchEl.classList.remove('focused');
  searchInputEl.setAttribute('placeholder','');
});
// console.log(searchEl);
// console.log(searchInputEl);
// const :변하지 않는 함수

// bage
const badgesEl = document.querySelector('#head_layout .badges');
const totopEl = document.querySelector('#to-top');
// window : 화면에서 보이는
window.addEventListener('scroll',_.throttle(function(){
  // 화면 버벅거림 방지하기 위해 쓰임 lodash cdn(_.trottle)
  // 300은0.3초(0.3s)
  if(window.scrollY > 500){
    // 배지 숨기기
    // badgesEl.style.display = 'none';
    // gsap.to(요소, 지속시간,옵션);
    gsap.to(badgesEl,.6,{
      opacity:0
    })
    // 상단버튼 보이기
    gsap.to(totopEl,.5,{
      x:0
    })

  }else{
    // 배지 보이기
    // badgesEl.style.display = 'block';
    gsap.to(badgesEl,.6,{
      opacity:1
    });

    // 상단버튼 안 보이기
    gsap.to(totopEl,.5,{
      x:100
    })
  }
},300));

// 상단이동
totopEl.addEventListener('click',function(){
  gsap.to(window,.7,{
    scrollTo:0
  })
});

const fadeinEls = document.querySelectorAll('section.banner .fade-in');
// querySelectorAll 모든 fade-in 불러오기 querySelector는 가장 처음 것만 보여줌
// console.log(fadeinEls); 
fadeinEls.forEach(function(fadeEl,index){
  gsap.to(fadeEl,.5,{
    opacity:1,
    delay:(index +1) *.3
  })
}); // forEach 

new Swiper('.notice-line .swiper-container',{ // .notice는 swiper-container를 구분하기 위해
  direction : 'vertical', //수직 슬라이드
  autoplay:true, //자동 재생 여부
  loop:true //반복재생 여부        
});

const s = new Swiper('.promotion .swiper-container',{
  
  slidesPerView : 3,  //한번에 보여줄 수 있는 슬라이드 개수
  spaceBetween : 10,  //슿라이드 사이 여백
  centeredSlides : true,  //1번 슬라이드가 가운데 보이기
  loop:true,  // 무한재생
  autoplay:{
    delay:5000 //5초 다음 슬라이드 넘김
  },
  pagination:{  //하단 페이지네이션
    el:'.promotion .swiper-pagination',
    clickable : true
  },
  navigation:{  //화살표 클릭하면 움직임
    prevEl:'.promotion .swiper-prev',
    nextEl:'.promotion .swiper-next'
  }
});

// promotion 슬라이드 토글 기능
// 슬라이드 영역
const promotionEl = document.querySelector('.promotion');
// 슬라이드 영역 토글하는 버튼
const promotionToggleEl = document.querySelector('.toggle-promotion');

// console.log(promotionEl)
// console.log(promotionToggleEl)
promotionToggleEl.addEventListener('click',function(){
  // console.log(promotionEl.classList.contains('hide'));
  if(promotionEl.classList.contains('hide')){
    // 요소에 hide 클래스 존재
    promotionEl.classList.remove('hide');
  }else{
    //요소에 hide 클래스
    promotionEl.classList.add('hide');
  }
});

// 스크롤 영역 감지
const spyEls = document.querySelectorAll('section.scroll-spy');
console.log(spyEls);
//
spyEls.forEach(function(spyEl){
  new ScrollMagic.Scene({  // Scene 감지할 요소 추가
    triggerElement:spyEl  // 보여짐 여부를 감지할 요소
    ,triggerHook: 0.8 // 화면 80% 지점에서 보여짐 여부 감지
  })
  .setClassToggle(spyEl,'show')  // 요소가 화면에 감지되면 show 클래스 추가
  .addTo(new ScrollMagic.Controller());  // 코드 내부에 가능 할당(!필수!)
});


// AWARDS SWIPE
new Swiper('.awards .swiper-container',{
  slidesPerView:5,
  loop:true,
  spaceBetween:30,
  autoplay:{
    delay:3000
  },
  navigation:{ /* 화살표 누르는 범위가 작기 떄문에 div에 영역을 줘서 클릭 범위 늘리기 */
    prevEl : '.awards .swiper-prev',
    nextEl : '.awards .swiper-next'
  }
});