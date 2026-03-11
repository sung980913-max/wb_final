$(function () {
  // 상품의 1개당 할인된 가격 설정 (여기서는 23000원)
  const unitPrice = 23000;

  // 숫자를 한국 돈 표기법(콤마 찍기)으로 바꿔주는 함수
  function formatPrice(price) {
    return price.toLocaleString();
  }

  // 총 금액과 수량을 업데이트하는 함수
  function updateTotal() {
    let qty = parseInt($("#qty-input").val()); // 현재 입력창의 숫자 가져오기
    let total = unitPrice * qty; // 단가 * 수량

    // 화면에 업데이트 (콤마 찍어서)
    $("#line-price").text(formatPrice(total));
    $("#total-price").text(formatPrice(total));
    $("#total-qty").text(`(${qty}개)`);
  }

  // ➕ 플러스 버튼 눌렀을 때
  $(".qty-plus").click(function () {
    let currentQty = parseInt($("#qty-input").val());
    $("#qty-input").val(currentQty + 1); // 1 증가
    updateTotal();
  });

  // ➖ 마이너스 버튼 눌렀을 때
  $(".qty-minus").click(function () {
    let currentQty = parseInt($("#qty-input").val());
    if (currentQty > 1) { // 1개보다 적어질 수는 없음
      $("#qty-input").val(currentQty - 1); // 1 감소
      updateTotal();
    } else {
      alert("최소 주문 수량은 1개입니다.");
    }
  });
  // 📌 1. 썸네일 클릭 시 메인 이미지 변경
  $(".thumb").click(function() {
    // 1) 클릭한 썸네일의 테두리 활성화
    $(".thumb").removeClass("active");
    $(this).addClass("active");

    // 2) 클릭한 썸네일의 이미지 주소를 가져와서 메인 이미지에 덮어쓰기
    let newSrc = $(this).attr("src");
    $("#main-product-img").attr("src", newSrc);
  });

  // 📌 2. 이미지 돋보기 (Hover Zoom) 기능
  const wrapper = document.getElementById("main-image-wrapper");
  const img = document.getElementById("main-product-img");
  const lens = document.getElementById("zoom-lens");
  const result = document.getElementById("zoom-result");

  // 마우스가 이미지 위에 올라갔을 때 렌즈와 결과창 보여주기
  wrapper.addEventListener("mouseenter", function() {
    lens.style.display = "block";
    result.style.display = "block";
    // 결과창의 배경 이미지를 현재 메인 이미지와 똑같이 설정
    result.style.backgroundImage = `url('${img.src}')`;
  });

  // 마우스가 밖으로 나가면 숨기기
  wrapper.addEventListener("mouseleave", function() {
    lens.style.display = "none";
    result.style.display = "none";
  });

  // 마우스가 움직일 때 렌즈 이동 및 배경 확대 처리
  wrapper.addEventListener("mousemove", function(e) {
    // 1) 확대 비율 계산 (결과창 크기 / 렌즈 크기)
    let ratioX = result.offsetWidth / lens.offsetWidth;
    let ratioY = result.offsetHeight / lens.offsetHeight;
    
    // 배경 이미지 크기를 비율에 맞춰 엄청 크게 설정
    result.style.backgroundSize = (img.width * ratioX) + "px " + (img.height * ratioY) + "px";

    // 2) 마우스의 현재 위치 구하기 (이미지 기준)
    let rect = img.getBoundingClientRect();
    let x = e.clientX - rect.left - (lens.offsetWidth / 2);
    let y = e.clientY - rect.top - (lens.offsetHeight / 2);

    // 3) 렌즈가 이미지 밖으로 나가지 않게 가두기
    if (x > img.width - lens.offsetWidth) { x = img.width - lens.offsetWidth; }
    if (x < 0) { x = 0; }
    if (y > img.height - lens.offsetHeight) { y = img.height - lens.offsetHeight; }
    if (y < 0) { y = 0; }

    // 4) 렌즈 위치 이동
    lens.style.left = x + "px";
    lens.style.top = y + "px";

    // 5) 결과창의 배경 이미지 위치를 반대로 이동시켜서 확대한 것처럼 보이게 함
    result.style.backgroundPosition = "-" + (x * ratioX) + "px -" + (y * ratioY) + "px";
  });
// 📌 맨 위로 가기 (Top) 버튼 스크롤 애니메이션 추가
  $("#top-btn").click(function () {
    $("html, body").animate({ scrollTop: 0 }, 400); // 400ms 동안 부드럽게 올라감
    return false;
  });
});