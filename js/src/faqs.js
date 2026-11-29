if($('.js-accordion-target').length > 0){
    $('.js-accordion-target').hide();
    $('.js-accordion').attr('aria-expanded', false);
}

$('.js-accordion').on('click', function(){
    let _this = $(this);
    _this.attr('aria-expanded', (_this.attr('aria-expanded') == "false" ? true : false));
    _this.parent().next('.js-accordion-target').slideToggle();
})
