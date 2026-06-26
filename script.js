var swiper = new Swiper(".mySwiper", {

    loop:true,

    autoplay:{
        delay:3000,
        disableOnInteraction:false,
    },

    effect:"coverflow",

    grabCursor:true,

    centeredSlides:true,

    slidesPerView:1,

    coverflowEffect:{
        rotate:20,
        stretch:0,
        depth:100,
        modifier:1,
        slideShadows:false,
    }

});