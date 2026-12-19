(function($) {
	
	"use strict"; 
    
    
	
//Update Header Style and Scroll to Top 
function headerStyle() {
    if($('.main-header').length){
        var windowpos = $(window).scrollTop();
        var siteHeader = $('.main-header');
        var scrollLink = $('.scroll-to-top');
        var sticky_header = $('.sticky-header, .header-style-two');
        if (windowpos > 250) {
            siteHeader.addClass('fixed-header');
            sticky_header.addClass("animated slideInDown");
            scrollLink.fadeIn(300);
        } else {
            siteHeader.removeClass('fixed-header');
            sticky_header.removeClass("animated slideInDown");
            scrollLink.fadeOut(300);
        }
        //Disable dropdown parent link
        $('.navigation li.dropdown > a').on('click', function(e) {
            e.preventDefault();
        });
    }
}
headerStyle();
    

    
function bannerSlider() {
if ($(".banner-slider").length > 0) {

    var activeTypingSlide = null;

    function typeActiveHeroHeading() {
        var activeSlide = document.querySelector('.banner-slider .swiper-slide-active');
        if (activeSlide === activeTypingSlide) {
            return;
        }

        clearTimeout(typingTimeout);
        activeTypingSlide = activeSlide;
        var heading = activeSlide && activeSlide.querySelector('[data-typing-text]');
        if (!heading) {
            return;
        }

        var output = heading.querySelector('.hero-typing-output');
        var text = heading.getAttribute('data-typing-text');
        var characterIndex = 0;
        if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            output.textContent = text;
            return;
        }

        output.textContent = '';

        function typeNextCharacter() {
            if (!activeSlide.classList.contains('swiper-slide-active')) {
                return;
            }

            output.textContent = text.slice(0, ++characterIndex);
            if (characterIndex < text.length) {
                typingTimeout = setTimeout(typeNextCharacter, 40);
            }
        }

        typeNextCharacter();
    }

    var typingTimeout;

    var prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var sliderElement = document.querySelector('.banner-slider');
    var sliderInteractionRegion = sliderElement.closest('.banner-section') || sliderElement;

    // Banner Slider
    var bannerSlider = new Swiper(sliderElement, {
        preloadImages: false,
        loop: true,
        grabCursor: true,
        centeredSlides: false,
        resistance: true,
        resistanceRatio: 0.6,
        speed: prefersReducedMotion ? 0 : 1400,
        spaceBetween: 0,
        parallax: false,
        effect: "slide",
        autoplay: {
            delay: 5000,
            disableOnInteraction: false
        },
        navigation: {
            nextEl: '.banner-slider-button-next',
            prevEl: '.banner-slider-button-prev',
        },
        pagination: {
            el: '.hero-pagination',
            clickable: true,
            renderBullet: function(index, className) {
                return '<button type="button" class="' + className + '" aria-label="Go to slide ' + (index + 1) + '"><span></span></button>';
            }
        },
    });

    function loadHeroSlideBackground(slide) {
        var imagePath = slide && slide.getAttribute('data-hero-background');
        if (!imagePath) {
            return;
        }

        slide.style.backgroundImage = 'url("' + imagePath.replace(/"/g, '%22') + '")';
        slide.removeAttribute('data-hero-background');
    }

    function loadNearbyHeroBackgrounds() {
        loadHeroSlideBackground(sliderElement.querySelector('.swiper-slide-active'));
        loadHeroSlideBackground(sliderElement.querySelector('.swiper-slide-next'));
    }

    function updateBannerSlideAccessibility() {
        var slides = Array.from(sliderElement.querySelectorAll('.swiper-slide'));
        var originalSlides = slides.filter(function(slide) {
            return !slide.classList.contains('swiper-slide-duplicate');
        });

        slides.forEach(function(slide) {
            var isActive = slide.classList.contains('swiper-slide-active');
            var slideIndexAttribute = slide.getAttribute('data-swiper-slide-index');
            var slideIndex = slideIndexAttribute === null ? -1 : Number(slideIndexAttribute);
            if (!Number.isInteger(slideIndex) || slideIndex < 0) {
                slideIndex = originalSlides.indexOf(slide);
            }

            slide.setAttribute('role', 'group');
            slide.setAttribute('aria-roledescription', 'slide');
            slide.setAttribute('aria-label', 'Slide ' + (slideIndex + 1) + ' of ' + originalSlides.length);
            slide.inert = !isActive;
            if (isActive) slide.removeAttribute('aria-hidden');
            else slide.setAttribute('aria-hidden', 'true');
        });
    }

    var autoplayControl = document.querySelector('.banner-slider-button-toggle');
    if (autoplayControl && bannerSlider.autoplay) {
        var autoplayIsEnabled = !prefersReducedMotion;
        var pointerIsInside = false;
        var focusIsInside = false;
        var autoplayIcon = autoplayControl.querySelector('i');

        function updateAutoplayControl() {
            autoplayControl.setAttribute('aria-label', autoplayIsEnabled ? 'Pause slideshow' : 'Start slideshow');
            autoplayIcon.classList.toggle('fa-pause', autoplayIsEnabled);
            autoplayIcon.classList.toggle('fa-play', !autoplayIsEnabled);
        }

        function syncAutoplay() {
            if (autoplayIsEnabled && !pointerIsInside && !focusIsInside) {
                bannerSlider.autoplay.start();
            } else {
                bannerSlider.autoplay.stop();
            }
            updateAutoplayControl();
        }

        sliderInteractionRegion.addEventListener('mouseenter', function() {
            pointerIsInside = true;
            syncAutoplay();
        });
        sliderInteractionRegion.addEventListener('mouseleave', function() {
            pointerIsInside = false;
            syncAutoplay();
        });
        sliderInteractionRegion.addEventListener('focusin', function() {
            focusIsInside = true;
            syncAutoplay();
        });
        sliderInteractionRegion.addEventListener('focusout', function(event) {
            if (!event.relatedTarget || !sliderInteractionRegion.contains(event.relatedTarget)) {
                focusIsInside = false;
                syncAutoplay();
            }
        });
        autoplayControl.addEventListener('click', function() {
            autoplayIsEnabled = !autoplayIsEnabled;
            syncAutoplay();
        });

        var motionPreference = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');
        if (motionPreference && motionPreference.addEventListener) {
            motionPreference.addEventListener('change', function(event) {
                if (event.matches) {
                    autoplayIsEnabled = false;
                    clearTimeout(typingTimeout);
                    var activeHeading = sliderElement.querySelector('.swiper-slide-active [data-typing-text]');
                    if (activeHeading) {
                        var output = activeHeading.querySelector('.hero-typing-output');
                        if (output) {
                            output.textContent = activeHeading.getAttribute('data-typing-text');
                        }
                    }
                }
                syncAutoplay();
            });
        }

        syncAutoplay();
    } else if (autoplayControl) {
        autoplayControl.hidden = true;
    }

    bannerSlider.on('slideChangeTransitionStart', loadNearbyHeroBackgrounds);
    loadNearbyHeroBackgrounds();
    updateBannerSlideAccessibility();
    typeActiveHeroHeading();
    var typingObserver = new MutationObserver(function() {
        loadNearbyHeroBackgrounds();
        updateBannerSlideAccessibility();
        typeActiveHeroHeading();
    });
    typingObserver.observe(sliderElement, {
        attributes: true,
        attributeFilter: ['class'],
        subtree: true
    });
}

}
    
    
    
//Sortable Masonary with Filters
function sortableMasonry() {
    if($('.sortable-masonry').length){

        var winDow = $(window);
        // Needed variables
        var $container=$('.sortable-masonry .items-container');
        var $filter=$('.filter-btns');

        $container.isotope({
            filter:'*',
            packery: {
              gutter: 0
            },
            animationOptions:{
                duration:500,
                easing:'linear'
            }
        });

        // Isotope Filter 
        $filter.find('.filter').on('click', function(){
            var filterButton = $(this);
            var selector = filterButton.attr('data-filter');

            $container.isotope({ 
                filter	: selector,
                animationOptions: {
                    duration: 500,
                    easing	: 'linear',
                    queue	: false
                }
            });
            filterButton.closest('li').addClass('active').siblings().removeClass('active');
            $filter.find('.filter').attr('aria-pressed', 'false');
            filterButton.attr('aria-pressed', 'true');
            return false;
        });


        winDow.on('resize', function(){
            var selector = $filter.find('.filter[aria-pressed="true"]').attr('data-filter');

            $container.isotope({ 
                filter	: selector,
                animationOptions: {
                    duration: 500,
                    easing	: 'linear',
                    queue	: false
                }
            });
            $container.isotope()
        });


    }
    if ($('.sortable-masonry-two').length) {
        var $container = $('.sortable-masonry-two .items-container').isotope({
            itemSelector: '.element-item'
        });

        $container.isotope({
            filter:'*',
            packery: {
              gutter: 0
            },
            animationOptions:{
                duration:500,
                easing:'linear'
            }
        });
        // filter functions
        var filterFns = {
        // show if number is greater than 50
        numberGreaterThan50: function() {
            var number = $(this).find('.number').text();
            return parseInt( number, 10 ) > 50;
        },
        // show if name ends with -ium
        ium: function() {
            var name = $(this).find('.name').text();
            return name.match( /ium$/ );
            }
        };
        // bind filter on select change
        $('.filters-select').on( 'change', function() {
            // get filter value from option value
            var filterValue = this.value;
            // use filterFn if matches value
            filterValue = filterFns[ filterValue ] || filterValue;
            $container.isotope({ filter: filterValue });
        });

    }
}

sortableMasonry();
    
    

// Counter Box
function CounterNumberbox () {
	var timer = $('.timer');
	if(timer.length) {
		timer.appear(function () {
			timer.countTo();
		})
	}
}
    
    

    
    


//Submenu Dropdown Toggle
if($('.navigation li.dropdown ul').length){
    $('.navigation li.dropdown').append('<div class="dropdown-btn"><span class="fa fa-angle-down"></span></div>');

}
 
   
    

    
 
//Menu Show / Hide
if($('.anim-menu-btn').length){
    var animButton = $(".anim-menu-btn"),
        navInner = $(".nav-inner");
    function showMenu() {
        TweenMax.to(navInner, 0.6, {
            force3D: false,
            opacity: "1",
            ease: Expo.easeInOut
        });
        navInner.removeClass("close-menu");
    }

    function hideMenu() {
        TweenMax.to(navInner, 0.6, {
            force3D: false,
            opacity: "0",
            ease: Expo.easeInOut
        });
        navInner.addClass("close-menu");
    }
    animButton.on("click", function() {
        if (navInner.hasClass("close-menu")) showMenu();
        else hideMenu();
    });
}

//features-two-sec-single anim
if($('.features-two-sec-single').length){
    $('.features-two-sec-single').on("mouseenter", function() {
        $('.features-two-sec-single').removeClass('active');
        $(this).addClass('active');
    })
}

    
//Mobile Nav Hide Show
if($('.mobile-menu').length){

    var mobileMenuContent = $('.main-menu .navigation').html();
    $('.mobile-menu .navigation').append(mobileMenuContent);
    $('.sticky-header .navigation').append(mobileMenuContent);
    //Dropdown Button
    $('.mobile-menu li.dropdown .dropdown-btn').on('click', function() {
        $(this).prev('ul').slideToggle(500);
    });

    var animButton = $(".mobile-nav-toggler"),
        mobileMneu = $(".mobile-menu"),
        mobileMenuClose = mobileMneu.find(".mobile-menu-close"),
        navOverlay = $(".nav-overlay"),
        mobileMenuHeader = mobileMneu.closest(".main-header"),
        mobileMenuWrapper = mobileMneu.closest(".wrapper_box"),
        mobileMenuBackground = mobileMenuWrapper.children().not(mobileMenuHeader)
            .add(mobileMenuHeader.children().not(mobileMneu).not(navOverlay));

    animButton.attr({
        "aria-label": "Open navigation menu",
        "aria-expanded": "false"
    });

    function setMobileMenuBackgroundInert(isInert) {
        mobileMenuBackground.each(function() {
            this.inert = isInert;
        });
    }

    function mobileMenuFocusableElements() {
        return mobileMneu.find(
            'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        ).filter(":visible");
    }

    function showMenu() {
        $("body").addClass("mobile-menu-visible");
        setMobileMenuBackgroundInert(true);
        mobileMneu.removeClass("close-menu");
        mobileMneu.attr("aria-hidden", "false");
        animButton.attr({
            "aria-label": "Close navigation menu",
            "aria-expanded": "true"
        });
        mobileMenuFocusableElements().first().trigger("focus");
        navOverlay.fadeIn(500);
    }

    function hideMenu(returnFocus) {
        $("body").removeClass("mobile-menu-visible");
        mobileMneu.addClass("close-menu");
        mobileMneu.attr("aria-hidden", "true");
        animButton.attr({
            "aria-label": "Open navigation menu",
            "aria-expanded": "false"
        });
        navOverlay.fadeOut(500);
        setMobileMenuBackgroundInert(false);
        if (returnFocus) {
            animButton.filter(":visible").first().trigger("focus");
        }
    }
    mobileMenuClose.on("click", function() {
        hideMenu(true);
    });
    animButton.on("click", function() {
        if (mobileMneu.hasClass("close-menu")) showMenu();
        else hideMenu();
    });
    mobileMneu.find("a").on("click", function() {
        hideMenu(false);
    });
    mobileMneu.on("keydown", function(event) {
        if (event.key !== "Tab") return;

        var focusable = mobileMenuFocusableElements();
        var first = focusable[0];
        var last = focusable[focusable.length - 1];
        if (!first) {
            event.preventDefault();
            return;
        }

        if (event.shiftKey && (document.activeElement === first || !mobileMneu[0].contains(document.activeElement))) {
            event.preventDefault();
            last.focus();
        } else if (!event.shiftKey && (document.activeElement === last || !mobileMneu[0].contains(document.activeElement))) {
            event.preventDefault();
            first.focus();
        }
    });
    navOverlay.on("click", function() {
        hideMenu(true);
        $(".anim-menu-btn").toggleClass("anim-menu-btn--state-b");
    });
    $(document).on("keydown", function(event) {
        if (event.key === "Escape" && $("body").hasClass("mobile-menu-visible")) {
            hideMenu(true);
        }
    });
}

if ($('.nav-overlay').length) {
    // / cursor /
    var cursor = $(".nav-overlay .cursor"),
    follower = $(".nav-overlay .cursor-follower");

    var posX = 0,
    posY = 0;

    var mouseX = 0,
    mouseY = 0;

    TweenMax.to({}, 0.016, {
        repeat: -1,
        onRepeat: function() {
            posX += (mouseX - posX) / 9;
            posY += (mouseY - posY) / 9;

            TweenMax.set(follower, {
                css: { 
                    left: posX - 22,
                    top: posY - 22
                }
            });

            TweenMax.set(cursor, {
                css: { 
                    left: mouseX,
                    top: mouseY
                }
            });

        }
    });

    $(document).on("mousemove", function(e) {
        var scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        mouseX = e.pageX;
        mouseY = e.pageY - scrollTop;
    });
    $("button, a").on("mouseenter", function() {
        cursor.addClass("active");
        follower.addClass("active");
    });
    $("button, a").on("mouseleave", function() {
        cursor.removeClass("active");
        follower.removeClass("active");
    });
    $(".nav-overlay").on("mouseenter", function() {
        cursor.addClass("close-cursor");
        follower.addClass("close-cursor");
    });
    $(".nav-overlay").on("mouseleave", function() {
        cursor.removeClass("close-cursor");
        follower.removeClass("close-cursor");
    });
}



//Tabs Box
if($('.tabs-box').length){
    $('.tabs-box .tab-buttons .tab-btn').on('click', function(e) {
        e.preventDefault();
        var target = $($(this).attr('data-tab'));

        if ($(target).is(':visible')){
            return false;
        }else{
            target.parents('.tabs-box').find('.tab-buttons').find('.tab-btn').removeClass('active-btn');
            $(this).addClass('active-btn');
            target.parents('.tabs-box').find('.tabs-content').find('.tab').fadeOut(0);
            target.parents('.tabs-box').find('.tabs-content').find('.tab').removeClass('active-tab');
            $(target).fadeIn(300);
            $(target).addClass('active-tab');
        }
    });
}


//LightBox / Fancybox
if($('.lightbox-image').length) {
    $('.lightbox-image').fancybox({
        openEffect  : 'fade',
        closeEffect : 'fade',
        helpers : {
            media : {}
        }
    });
}



// Scroll to a Specific Div
if($('.scroll-to-target').length){
    $(".scroll-to-target").on('click', function() {
        var target = $(this).attr('data-target');
       // animate
       $('html, body').animate({
           scrollTop: $(target).offset().top
         }, window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 1500);

    });
}

 
    
//Video popup
if ($(".video-popup").length) {
    $(".video-popup").magnificPopup({
        disableOn: 700,
        type: "iframe",
        mainClass: "mfp-fade",
        removalDelay: 160,
        preloader: true,

        fixedContentPos: false,
    });
}

   
    
//Fact Counter + Text Count
if($('.count-box').length){
    $('.count-box').appear(function(){

        var $t = $(this),
            n = $t.find(".count-text").attr("data-stop"),
            r = parseInt($t.find(".count-text").attr("data-speed"), 10);

        if (!$t.hasClass("counted")) {
            $t.addClass("counted");
            $({
                countNum: $t.find(".count-text").text()
            }).animate({
                countNum: n
            }, {
                duration: r,
                easing: "linear",
                step: function() {
                    $t.find(".count-text").text(Math.floor(this.countNum));
                },
                complete: function() {
                    $t.find(".count-text").text(this.countNum);
                }
            });
        }

    },{accY: 0});
}

if (document.querySelector('.jasiri-contact-form')) {
    document.querySelectorAll('.jasiri-contact-form').forEach(function(form) {
        form.addEventListener('submit', function(event) {
            event.preventDefault();
            var status = form.querySelector('.jasiri-form-status');
            var statusMessage = status && status.querySelector('[data-form-status-text]');
            var fallbackLink = status && status.querySelector('[data-whatsapp-fallback]');
            var name = form.querySelector('input[name="name"]').value.trim();
            var phone = form.querySelector('input[name="phone"]').value.trim();
            var project = form.querySelector('textarea[name="project"]').value.trim();
            var destination = event.submitter ? event.submitter.value : 'whatsapp';

            function updateFormStatus(message) {
                if (statusMessage) {
                    statusMessage.textContent = message;
                }
                if (fallbackLink) {
                    fallbackLink.hidden = true;
                    fallbackLink.removeAttribute('href');
                }
            }

            if (!name || !phone || !project) {
                updateFormStatus('Please provide your name, phone number, and enquiry details before sending.');
                return;
            }

            if (!/^[+0-9(). -]{7,20}$/.test(phone) || phone.replace(/\D/g, '').length < 7) {
                updateFormStatus('Enter a valid phone number using 7 to 20 digits or phone symbols.');
                return;
            }

            var message = encodeURIComponent(
                'Name: ' + name + '\n' +
                'Phone: ' + phone + '\n' +
                'Enquiry details:\n' + project
            );

            if (destination === 'whatsapp') {
                var whatsappUrl = 'https://wa.me/255764830663?text=' + message;
                if (fallbackLink) {
                    fallbackLink.href = whatsappUrl;
                    fallbackLink.hidden = false;
                }
                if (statusMessage) {
                    statusMessage.textContent = 'Your message is ready in WhatsApp. Review it there and tap Send to submit. If it did not open, use the link below.';
                }
                window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
                return;
            }

            updateFormStatus('Choose WhatsApp to send your enquiry.');
        });
    });
}
    
      
    
    
// Testimonials One Carousel
if ($(".testimonials-one-carousel").length) {
    var testimonialCarousel = $(".testimonials-one-carousel");
    var testimonialToggle = document.querySelector(".jasiri-testimonials-toggle");
    var motionPreference = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)");
    var testimonialAutoplay = !(motionPreference && motionPreference.matches);

    function updateTestimonialSlides() {
        testimonialCarousel.find(".owl-item").each(function() {
            var isAccessible = $(this).hasClass("active");
            this.inert = !isAccessible;
            this.setAttribute("aria-hidden", String(!isAccessible));
            if (isAccessible) {
                this.setAttribute("role", "group");
                this.setAttribute("aria-roledescription", "slide");
            }
        });
        testimonialCarousel.find(".owl-dot").each(function(index) {
            this.setAttribute("aria-label", "Show commitment " + (index + 1));
            if ($(this).hasClass("active")) this.setAttribute("aria-current", "true");
            else this.removeAttribute("aria-current");
        });
    }

    function updateTestimonialToggle() {
        if (!testimonialToggle) return;
        var label = testimonialAutoplay ? "Pause testimonials" : "Play testimonials";
        testimonialToggle.textContent = label;
        testimonialToggle.setAttribute("aria-label", label);
    }

    testimonialCarousel.on(
        "initialized.owl.carousel translated.owl.carousel refreshed.owl.carousel",
        updateTestimonialSlides
    );
    testimonialCarousel.owlCarousel({
        loop: true,
        margin: 30,
        nav: false,
        smartSpeed: 500,
        autoHeight: false,
        autoplay: testimonialAutoplay,
        autoplayHoverPause: true,
        dots: true,
        autoplayTimeout: 10000,
        navText: [
            '<span class="fa fa-angle-left"></span>',
            '<span class="fa fa-angle-right"></span>',
        ],
        responsive: {
            0: {
                items: 2,
                margin: 10,
            },
            600: {
                items: 2,
                margin: 14,
            },
            800: {
                items: 2,
            },
            1024: {
                items: 3,
            },
            1200: {
                items: 3,
            },
        },
    });

    updateTestimonialSlides();
    updateTestimonialToggle();
    testimonialCarousel.on("focusin", function() {
        if (testimonialAutoplay) {
            testimonialAutoplay = false;
            testimonialCarousel.trigger("stop.owl.autoplay");
            updateTestimonialToggle();
        }
    });
    if (testimonialToggle) {
        testimonialToggle.addEventListener("click", function() {
            testimonialAutoplay = !testimonialAutoplay;
            testimonialCarousel.trigger(testimonialAutoplay ? "play.owl.autoplay" : "stop.owl.autoplay", [10000]);
            updateTestimonialToggle();
        });
    }
    if (motionPreference && motionPreference.addEventListener) {
        motionPreference.addEventListener("change", function(event) {
            if (event.matches && testimonialAutoplay) {
                testimonialAutoplay = false;
                testimonialCarousel.trigger("stop.owl.autoplay");
                updateTestimonialToggle();
            }
        });
    }
}



    
$(".brand-one-carousel").each(function() {
    var carousel = this;
    if (carousel.classList.contains("jasiri-marquee")) {
        return;
    }

    var items = Array.from(carousel.children);
    if (items.length === 0) {
        return;
    }

    var track = document.createElement("div");
    track.className = "jasiri-marquee-track";
    items.forEach(function(item) {
        track.appendChild(item);
    });

    var duplicateItems = items.map(function(item) {
        var duplicate = item.cloneNode(true);
        duplicate.setAttribute("aria-hidden", "true");
        duplicate.querySelectorAll("a").forEach(function(link) {
            link.setAttribute("tabindex", "-1");
        });
        return duplicate;
    });
    duplicateItems.forEach(function(item) {
        track.appendChild(item);
    });

    carousel.replaceChildren(track);
    carousel.classList.remove("owl-carousel");
    carousel.classList.add("jasiri-marquee");
});
       
    
    
    
    
//Progress Bar / Levels
if ($(".progress-levels .progress-box .bar-fill").length) {
    $(".progress-box .bar-fill").each(
        function () {
            $(".progress-box .bar-fill").appear(function () {
                var progressWidth = $(this).attr("data-percent");
                $(this).css("width", progressWidth + "%");
            });
        },
        { accY: 0 }
    );
}
    
     
 
if ($(".img-popup").length) {
    var groups = {};
    $(".img-popup").each(function () {
        var id = parseInt($(this).attr("data-group"), 10);

        if (!groups[id]) {
            groups[id] = [];
        }

        groups[id].push(this);
    });

    $.each(groups, function () {
        $(this).magnificPopup({
            type: "image",
            closeOnContentClick: true,
            closeBtnInside: false,
            gallery: {
                enabled: true,
            },
        });
    });
}

    
    
    

/*-------------------------------------
According Box
-------------------------------------*/
if($('.accordion-box').length){
    $(".accordion-box").on('click', '.acc-btn', function() {

        var outerBox = $(this).parents('.accordion-box');
        var target = $(this).parents('.accordion');

        if($(this).hasClass('active')!==true){
            $(outerBox).find('.accordion .acc-btn').removeClass('active');
        }

        if ($(this).next('.acc-content').is(':visible')){
            return false;
        }else{
            $(this).addClass('active');
            $(outerBox).children('.accordion').removeClass('active-block');
            $(outerBox).find('.accordion').children('.acc-content').slideUp(300);
            target.addClass('active-block');
            $(this).next('.acc-content').slideDown(300);	
        }
    });	
}
    
if ($(".preloader").length) {
    $(".preloader").fadeOut();
}    
    
    



		
// Elements Animation
if($('.wow').length){
    var wow = new WOW(
      {
        boxClass:     'wow',      // animated element css class (default is wow)
        animateClass: 'animated', // animation css class (default is animated)
        offset:       0,          // distance to the element when triggering the animation (default is 0)
        mobile:       false,       // trigger animations on mobile devices (default is true)
        live:         true       // act on asynchronously loaded content (default is true)
      }
    );
    wow.init();
}

if (!document.querySelector('.jasiri-smart')) {
    var smartWidget = document.createElement('div');
    smartWidget.className = 'jasiri-smart';
    smartWidget.innerHTML = [
        '<section class="jasiri-smart-panel" id="jasiri-smart-panel" aria-label="Mafinga Secondary School assistant" hidden>',
        '  <header class="jasiri-smart-header">',
        '    <div><h2>Mafinga Secondary School</h2><p>Mafinga Secondary School site assistant</p></div>',
        '    <button class="jasiri-smart-close" type="button" aria-label="Close Mafinga Secondary School">&times;</button>',
        '  </header>',
        '  <div class="jasiri-smart-messages" role="log" aria-live="polite" aria-relevant="additions">',
        '  <p class="jasiri-smart-message is-assistant">Hi there! I am Mafinga Secondary School’ website assistant. I can help with information published on this site. What would you like to know?</p>',
        '  </div>',
        '  <div class="jasiri-smart-suggestions" aria-label="Suggested questions">',
        '    <button type="button">What subjects are offered?</button>',
        '    <button type="button">Where is the school located?</button>',
        '    <button type="button">How can I contact you?</button>',
        '  </div>',
        '  <form class="jasiri-smart-form">',
        '    <label class="jasiri-smart-sr-only" for="jasiri-smart-question">Ask Mafinga Secondary School</label>',
        '    <input id="jasiri-smart-question" name="question" type="text" maxlength="500" placeholder="Type your question..." autocomplete="off" required>',
        '    <button type="submit">Send</button>',
        '  </form>',
        '  <p class="jasiri-smart-note">Answers use information on this website. For admissions or other enquiries, <a href="https://wa.me/255764830663?text=Hello%20Mafinga Secondary School%2C%20I%20have%20an%20enquiry." target="_blank" rel="noopener noreferrer">chat with the school on WhatsApp</a>.</p>',
        '</section>',
        '<button class="jasiri-smart-toggle" type="button" aria-expanded="false" aria-controls="jasiri-smart-panel">Ask Mafinga Secondary School</button>'
    ].join('');
    document.body.appendChild(smartWidget);

    var smartPanel = smartWidget.querySelector('.jasiri-smart-panel');
    var smartToggle = smartWidget.querySelector('.jasiri-smart-toggle');
    var smartClose = smartWidget.querySelector('.jasiri-smart-close');
    var smartForm = smartWidget.querySelector('.jasiri-smart-form');
    var smartInput = smartWidget.querySelector('#jasiri-smart-question');
    var smartMessages = smartWidget.querySelector('.jasiri-smart-messages');

    function setSmartOpen(isOpen) {
        smartPanel.hidden = !isOpen;
        smartToggle.setAttribute('aria-expanded', String(isOpen));
        if (isOpen) smartInput.focus();
        else smartToggle.focus();
    }

    function addSmartMessage(text, sender) {
        var message = document.createElement('p');
        message.className = 'jasiri-smart-message is-' + sender;
        message.textContent = text;
        smartMessages.appendChild(message);
        smartMessages.scrollTop = smartMessages.scrollHeight;
    }

    function smartReply(question) {
        var text = question.toLowerCase();
        var replies = [];
        var greeting = /\b(hi|hello|habari|hey|good morning|good afternoon|good evening)\b/.test(text);
        var asksPrice = /\b(fees|fee|cost|how much|admission charge|enrolment cost)\b/.test(text);
        var asksContact = /\b(contact|phone|email|call|whatsapp|reach)\b/.test(text);
        var asksAvailability = /\b(available|availability|in stock|deliver|delivery|shipping|warranty|guarantee|payment|pay online|buy online|order online)\b/.test(text);
        var asksPurchase = /\b(buy|purchase|order|shop|where can i get)\b/.test(text);
        var asksAcademics = /\b(subject|subjects|academics|curriculum|science|sciences|mathematics|english|kiswahili|form [1-6])\b/.test(text);
        var asksStudentLife = /\b(sports|sport|club|clubs|activities|leadership|character|citizenship)\b/.test(text);
        var asksSupport = /\b(admission|admissions|enrol|enrollment|guidance|mentor|mentoring|counselling|counseling|support)\b/.test(text);
        var asksLocation = /\b(where are you|where is the school|location|located|based|address|office|mafinga|iringa)\b/.test(text);
        var asksGeneral = /\b(what is the school|tell me about the school|who is the school|what do you offer|academics|student life|secondary school)\b/.test(text);
        var asksWork = /\b(job|jobs|career|careers|employment|skills|partnership|partner)\b/.test(text);
        var asksHours = /\b(opening hours|business hours|closing time|when are you open|what time do you open|are you open|are you closed)\b/.test(text);
        var asksIdentity = /\b(who are you|are you (a )?(real )?(person|human)|are you an ai)\b/.test(text);

        if (asksIdentity) {
            return 'I am Mafinga Secondary School’ website assistant, not a person. I answer using information published on this site and will let you know when a detail is not listed.';
        }

        if (asksLocation) {
            replies.push('Mafinga Secondary School is based in Mafinga, Iringa, Mafinga, Iringa.');
        }
        if (asksAcademics) {
            replies.push('Mafinga Secondary School offers a balanced secondary curriculum across sciences, mathematics, languages, humanities and practical subjects.');
        }
        if (asksStudentLife) {
            replies.push('Mafinga Secondary School provides opportunities in sports, clubs and student leadership that build confidence and teamwork.');
        }
        if (asksSupport) {
            replies.push('Mafinga Secondary School provides academic guidance, mentoring and personal support. Contact the school office for admissions information.');
        }
        if (asksGeneral && !asksAcademics && !asksStudentLife && !asksSupport) {
            replies.push('Mafinga Secondary School is a secondary school in Mafinga, Iringa, committed to quality learning, character and student development.');
        }
        if (asksPrice) {
            replies.push('I do not see fee details listed on the website, so I cannot give you an accurate figure. Please call 0764830663 or WhatsApp 0764830663.');
        }
        if (asksAvailability) {
            replies.push('The website does not specify current stock or availability, delivery or payment details. Please call 0764830663 or WhatsApp 0764830663 to confirm.');
        }
        if (asksPurchase) {
            replies.push('To place an order or request availability, call 0764830663 or WhatsApp 0764830663.');
        }
        if (asksHours) {
            replies.push('I do not see business hours listed on the website. You can call 0764830663 or WhatsApp 0764830663 to check with the team.');
        }
        if (asksWork) {
            replies.push('Mafinga Secondary School welcomes admissions, academic and community partnership enquiries. Call 0764830663 or WhatsApp 0764830663.');
        }
        if (asksContact && !asksPrice && !asksAvailability && !asksPurchase && !asksHours && !asksWork) {
            replies.push('You can email info@mafingasecschool, call 0764830663 or WhatsApp 0764830663.');
        }
        if (greeting && replies.length) {
            replies.unshift('Hello! ');
        }
        if (replies.length) {
            return replies.join(' ');
        }
        if (/^(hi|hello|habari|hey|good morning|good afternoon|good evening)[\s,.!?]*$/.test(text)) {
            return 'Hello! I can help with Mafinga Secondary School academics, admissions, student life and contact details. What would you like to know?';
        }
        if (/^(thank you|thanks|appreciate it)[\s,.!?]*$/.test(text)) {
            return 'You are welcome! Let me know if you have another question about the information on this site.';
        }
        return 'I do not see that detail on this website, so I do not want to guess. I can help with academics, admissions, student support, student life or contact details. Call 0764830663 or WhatsApp 0764830663.';
    }

    smartToggle.addEventListener('click', function() {
        setSmartOpen(smartPanel.hidden);
    });
    smartClose.addEventListener('click', function() {
        setSmartOpen(false);
    });
    smartWidget.addEventListener('click', function(event) {
        var suggestion = event.target.closest('.jasiri-smart-suggestions button');
        if (suggestion) {
            smartInput.value = suggestion.textContent;
            smartForm.requestSubmit();
        }
    });
    smartForm.addEventListener('submit', function(event) {
        event.preventDefault();
        var question = smartInput.value.trim();
        if (!question) return;
        addSmartMessage(question, 'visitor');
        addSmartMessage(smartReply(question), 'assistant');
        smartInput.value = '';
        smartInput.focus();
    });
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && !smartPanel.hidden) setSmartOpen(false);
    });
}

/* ==========================================================================
   When document is Scrollig, do
   ========================================================================== */
	
	$(window).on('scroll', function() {
		headerStyle();
	});
	
/* ==========================================================================
   When document is loading, do
   ========================================================================== */
	
	$(window).on('load', function() {
		bannerSlider();
		CounterNumberbox();
        sortableMasonry();
	});



		

})(window.jQuery);
