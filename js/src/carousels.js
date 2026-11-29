jQuery(document).ready(function($) {

    $('.js-gallery-carousel').each(function() {

        const $carousel = $(this);
        const $arrows = $carousel.parent().find('.js-carousel-arrows').first();

        $carousel.slick({
            infinite: false,
            slidesToShow: 1.2,
            slidesToScroll: 1,
            arrows: true,
            dots: false,
            appendArrows: $arrows,
            prevArrow: '<button type="button" class="slick-prev" aria-label="Previous slide"></button>',
            nextArrow: '<button type="button" class="slick-next" aria-label="Next slide"></button>',
            mobileFirst: true,
            responsive: [
                {
                    breakpoint: 768,
                    settings: {
                        slidesToShow: 2.2
                    }
                }
            ]
        });

    });

});