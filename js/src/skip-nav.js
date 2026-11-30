if($('.js-skip-nav').length > 0){
    $('.js-skip-nav').on('click', function(){
        let _this = $(this);
		let _thisTarget = _this.attr('href');
        $("html, body").animate({ scrollTop: $(_thisTarget).offset().top - 100}, "slow");
        
        
    })
}