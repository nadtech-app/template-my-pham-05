(function($) {
	$(document).ready(function(){		
		main_bannerSlide();
		// mid_left_bannerSlide();
		// mid_right_bannerSlide();
		// right_bannerSlide();
		// left_bannerSlide();
		// bb_sale_slide();
		// setTimeout(function(){
		// 	br_slide();
		// },300);
		// bottom_slide();


		function main_bannerSlide() { //메인베너 슬라이드
			const mv_swiper = new Swiper('.NAD_mv_swiper', {
				spaceBetween: 0,
				slidesPerView: 'auto',
				centeredSlides: true,
				roundLengths: true,
				loop: true,
				speed: 850,
				lazy: true,
				preloadImages: false,
				effect: "coverflow",
				grabCursor: true,
				coverflowEffect: {
					rotate: 0,
					stretch: 0,
					depth: 200,
					modifier: 1,
					slideShadows: true,
				},
				autoplay: {
					delay: 5000,
					disableOnInteraction: false,
				},
				pagination: {
					el: ".mv-pagination",
					type: "fraction",
				},
				navigation: {
					nextEl: ".mv-next",
					prevEl: ".mv-prev"
				}
			});
		}

		function mid_left_bannerSlide() { //레프트 슬라이드
			var swiper = new Swiper('.mid_left_banner', {
				loop: false,

				autoplay: {
					delay: 4000,
					disableOnInteraction: false,
				},
				pagination: {
					el: '.swiper-pagination',
					clickable: true,
				},

			});
		}

		function mid_right_bannerSlide() { //라이트 슬라이드
			var swiper = new Swiper('.mid_right_banner', {
				loop: false,
				autoplay: {
					delay: 4000,
					disableOnInteraction: false,
				},
				pagination: {
					el: '.swiper-pagination',
					clickable: true,
				},

			});
		}

		function right_bannerSlide() { //라이트 배너 슬라이드
			var swiper = new Swiper('.sb_right_ban', {
				loop: false,

				autoplay: {
					delay: 4000,
					disableOnInteraction: false,
				},
				pagination: {
					el: '.swiper-pagination',
					clickable: true,
				},

			});
		}

		function left_bannerSlide() { //라이트 배너 슬라이드
			var swiper = new Swiper('.sb_left_ban', {
				loop: false,

				autoplay: {
					delay: 2500,
					disableOnInteraction: false,
				}

			});
		}


		function bb_sale_slide() { //브랜드상품 슬라이드
			var swiper = new Swiper('.bb_swiper', {
				slidesPerView: 3,
				spaceBetween: 20,
				width:880,
				loop: false,
				navigation: {
					nextEl: '.swiper-button-next',
					prevEl: '.swiper-button-prev',
				},

			});
		}



		function br_slide() { //베스트리뷰 슬라이드
			var swiper = new Swiper('.br_swiper', {
				loop: false,
				slidesPerView: 1,
				spaceBetween: 66,
				slidesPerGroup: 1,
				width:1200,
				navigation: {
					nextEl: '.swiper-button-next',
					prevEl: '.swiper-button-prev',
				},
			});
		}

		function bottom_slide() { //하단 롤링 슬라이드
			var swiper = new Swiper('.bottom_swiper', {
				loop: true,
				slidesPerView: "auto",
				width:1200,
				centeredSlides:true,
				autoplay: {
					delay: 4000,
					disableOnInteraction: false,
				},
				navigation: {
					nextEl: '.swiper-button-next',
					prevEl: '.swiper-button-prev',
				},
				on: {
					init: function () {
						// $(".bottom_swiper .swiper-wrapper").css("left","359px");

					},
					slideChange: function () {
						var num = this.activeIndex % 3;
						//console.log(num);
						if(num == 0){
							$(".btn_bs").attr("href","/brand/cellcure");
						} else if(num == 1){
							$(".btn_bs").attr("href","/brand/hanskin");
						} else if(num == 2){
							$(".btn_bs").attr("href","/brand/innerlab");
						}
					}
				},

			});

		}
	});
})(jQuery);