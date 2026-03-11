$(function () {
  // 1. 데이터 불러오기
  $.ajax({
    url: "./json/products.json",
    dataType: "json",
    success: function (data) {
      if (data.length > 0) {
        for (var i = 0; i < data.length; i++) {

          let badgeHTML = '';
          if (data[i].badge) {
            badgeHTML = `<div class="badge ${data[i].badgeClass}">${data[i].badge}</div>`;
          }

          let cardHTML = `
           
            <div class="product-card">
              <div class="image-container">
                ${badgeHTML}
                 <a href="detail.html" target="_self"><img src="img/${data[i].url}" alt="${data[i].title}"></a>
                <div class="hover-buttons">
                  <button>WISH</button>
                  <button>ADD</button>
                </div>
              </div>
              <div class="product-name">${data[i].title}</div>
              <div class="price-container">
                <span class="original-price">${data[i].originalPrice.toLocaleString()}원</span>
                <span class="discount-price">${data[i].price.toLocaleString()}원</span>
              </div>
            </div>
           
          `;

          // 1. 0,1,2번(총 3개) 상품은 상단 NEW ARRIVALS에 넣음
          if (i < 3) {
            $("#new-arrivals-grid").append(cardHTML);
          }
          // 2. 3번부터 14번(총 12개) 상품은 중간 VIBE 그리드에 넣음
          else if (i < 15) {
            $("#vibe-grid").append(cardHTML);
          }
          // 3. 15번 이후 상품은 맨 아래 EXTRA 그리드에 넣음
          else {
            $("#extra-grid").append(cardHTML);
          }
        }
      }
    },
    error: function (request, status, error) {
      console.log("데이터를 불러오지 못했습니다.", error);
    }
  });

  // 📌 2. 맨 위로 가기 (Top) 버튼 스크롤
  $("#top-btn").click(function () {
    $("html, body").animate({ scrollTop: 0 }, 400); 
    return false;
  });

  // 📌 3. 메인 자동 슬라이드 로직
  let currentIndex = 0;
  const slideCount = $('.slide').length;

  function moveToNextSlide() {
    currentIndex++;
    if (currentIndex >= slideCount) {
      currentIndex = 0;
    }
    updateSlider();
  }

  function updateSlider() {
    const moveX = -(currentIndex * 100) + '%';
    $('#slider-wrapper').css('transform', `translateX(${moveX})`);
    
    $('.dot').removeClass('active');
    $('.dot').eq(currentIndex).addClass('active');
  }

  // 3초마다 자동 슬라이드
  let slideTimer = setInterval(moveToNextSlide, 3000);

  // 점(dot) 클릭 시 해당 슬라이드로 이동
  $('.dot').click(function() {
    currentIndex = $(this).index();
    updateSlider();
    
    clearInterval(slideTimer); // 타이머 초기화
    slideTimer = setInterval(moveToNextSlide, 3000); // 타이머 재시작
  });

});