/*!
 * enquire.js v2.1.2 - Awesome Media Queries in JavaScript
 * Copyright (c) 2014 Nick Williams - http://wicky.nillia.ms/enquire.js
 * License: MIT (http://www.opensource.org/licenses/mit-license.php)
 */

!function(a,b,c){var d=window.matchMedia;"undefined"!=typeof module&&module.exports?module.exports=c(d):"function"==typeof define&&define.amd?define(function(){return b[a]=c(d)}):b[a]=c(d)}("enquire",this,function(a){"use strict";function b(a,b){var c,d=0,e=a.length;for(d;e>d&&(c=b(a[d],d),c!==!1);d++);}function c(a){return"[object Array]"===Object.prototype.toString.apply(a)}function d(a){return"function"==typeof a}function e(a){this.options=a,!a.deferSetup&&this.setup()}function f(b,c){this.query=b,this.isUnconditional=c,this.handlers=[],this.mql=a(b);var d=this;this.listener=function(a){d.mql=a,d.assess()},this.mql.addListener(this.listener)}function g(){if(!a)throw new Error("matchMedia not present, legacy browsers require a polyfill");this.queries={},this.browserIsIncapable=!a("only all").matches}return e.prototype={setup:function(){this.options.setup&&this.options.setup(),this.initialised=!0},on:function(){!this.initialised&&this.setup(),this.options.match&&this.options.match()},off:function(){this.options.unmatch&&this.options.unmatch()},destroy:function(){this.options.destroy?this.options.destroy():this.off()},equals:function(a){return this.options===a||this.options.match===a}},f.prototype={addHandler:function(a){var b=new e(a);this.handlers.push(b),this.matches()&&b.on()},removeHandler:function(a){var c=this.handlers;b(c,function(b,d){return b.equals(a)?(b.destroy(),!c.splice(d,1)):void 0})},matches:function(){return this.mql.matches||this.isUnconditional},clear:function(){b(this.handlers,function(a){a.destroy()}),this.mql.removeListener(this.listener),this.handlers.length=0},assess:function(){var a=this.matches()?"on":"off";b(this.handlers,function(b){b[a]()})}},g.prototype={register:function(a,e,g){var h=this.queries,i=g&&this.browserIsIncapable;return h[a]||(h[a]=new f(a,i)),d(e)&&(e={match:e}),c(e)||(e=[e]),b(e,function(b){d(b)&&(b={match:b}),h[a].addHandler(b)}),this},unregister:function(a,b){var c=this.queries[a];return c&&(b?c.removeHandler(b):(c.clear(),delete this.queries[a])),this}},new g});

//Valida input en blanco, no permite espacios
function inValNS(e){
    var l = e.length;
    if(l == 0){ return true; }
    else{
        for(i = 0; i < l; i++){ if(e.charAt(i) == " "){ return true; break; } }
        return false;
    }
}

//Valida input en blanco, permite espacios en blanco
function inValS(e){
    var l = e.length;
    var s = 0;
    for(i = 0; i < l; i++){ if(e.charAt(i) == " "){ s++; } }
    if(s == l) return true;
    else return false;
}

//Verificar si fue presionado la tecla enter en un input text: onkeyup="vfK(event)"
function vfK(e){ if(e.keyCode == 13){ return true; } if(e.charCode == 13){ return true; } return false; }

//validar correo electrÃ³nico: regresa true si  es correcto, false si es incorrecto
function mailFormat(valor) {
    if (/^((([a-z]|\d|[!#\$%&'\*\+\-\/=\?\^_`{\|}~]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])+(\.([a-z]|\d|[!#\$%&'\*\+\-\/=\?\^_`{\|}~]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])+)*)|((\x22)((((\x20|\x09)*(\x0d\x0a))?(\x20|\x09)+)?(([\x01-\x08\x0b\x0c\x0e-\x1f\x7f]|\x21|[\x23-\x5b]|[\x5d-\x7e]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(\\([\x01-\x09\x0b\x0c\x0d-\x7f]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF]))))*(((\x20|\x09)*(\x0d\x0a))?(\x20|\x09)+)?(\x22)))@((([a-z]|\d|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(([a-z]|\d|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])([a-z]|\d|-|\.|_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])*([a-z]|\d|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])))\.)+(([a-z]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])|(([a-z]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])([a-z]|\d|-|\.|_|~|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])*([a-z]|[\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF])))\.?$/.test(valor)){
    return true
    } else {
        return false;
    }
}

function remove_classes(){
     $("#nombre").removeClass("input_wrong");
     $("#telefono").removeClass("input_wrong");
     $("#email").removeClass("input_wrong");
     $("#mensaje").removeClass("input_wrong");
     $(".result").html("");
}

jQuery.event.special.touchstart = {
    setup: function( _, ns, handle ) {
        this.addEventListener('touchstart', handle, { passive: !ns.includes('noPreventDefault') });
    }
};
jQuery.event.special.touchmove = {
    setup: function( _, ns, handle ) {
        this.addEventListener('touchmove', handle, { passive: !ns.includes('noPreventDefault') });
    }
};

(function($) {

    function activateAnimations() {
        $('.js-animated').toggleClass('animated');
    }

    function unloader() {
        $('.loader').addClass('loaderfade');

        if($('.loaderfade')[0]) {
            setTimeout(function() { activateAnimations();  }, 100);
        }
    }

    // function updatedYear() {
    //     var d = new Date();
    //     var y = d.getFullYear();
    //     $('#footer .year').html(y);
    // }

    // l o a d e r  f a d e s  o n  l o a d
    if($('#homepage')[0]) {

        $('#homepage #home').ready( function() {
            setTimeout(function() { unloader() }, 100);
        });
    } else {
        window.onload = function() {
            unloader();
        }
    }

    $(document).ready(function(){
        // l o a d e r  f a d e s  a f t e r  2 . 5  s e c s
        // setTimeout(function() { unloader() }, 500);

        if($('#header')[0]) {
            if($('#header').offset().top > 50) {

                $('#header').addClass("scrolled");
            }
        }

        $(window).scroll(function() {

            if ($("#header").offset().top < 50) {

                $("#header").removeClass("scrolled");

            } else {

                $("#header").addClass("scrolled");
            }
        });

        // updatedYear();

    });

    function mobile_click_nav() {

        $('#main-nav #toggler').click(function(){

            $('#main-nav label[for=toggler]').toggleClass('active');
            $('#main-nav ul').toggleClass('opened');
        });

        $('#main-nav .item').click(function(){

            $('#main-nav label[for=toggler]').removeClass('active');
            $('#main-nav ul').removeClass('opened');
        });

    }

    mobile_click_nav();

    // S C R O L L A B L E • A N C H O R S
    $("a.scrollable").click(function(event) {
        if( $(this).attr('data-target') != 'undefined') {
            var hash = $(this).attr('href');
            $(this).attr('data-target', hash).removeAttr('href'); 
            if ($(this).attr('data-target') !== "") {
                event.preventDefault();
                var target = $(this).attr('data-target');
                $('html, body').animate({
                    scrollTop: $(target).offset().top
                    }, 800, function(){
                        window.location.target = target;
                });
            }
        }
    });

    //  P O P U P

    if($('.popup')[0]) {

        $.getScript('../resources/magnific-popup/jquery.magnific-popup.min.js', function() {

            $("a.popup.iframe").magnificPopup({
                type: 'iframe'
            });

            $("a.popup.image").magnificPopup({
                type: 'image'
            });

            $("a.popup.inline").magnificPopup({
                type: 'inline'
            });

            $('.popup.gallery').magnificPopup({
                type: 'image',
                delegate: 'a',
                mainClass: 'gal-img',
                gallery: {
                    enabled: true,
                    navigateByImgClick: true
                }
            });
        });
    }

    // S L I C K

    if($('.slideshow')[0] || $('.slider-list')[0]) {
        
        $.getScript('../resources/slick-slider/slick.min.js', function(){

        //     // S L I D E S H O W

            if($('.slideshow')[0]){
                $('.slideshow').slick({
                    autoplay: true,
                    autoplaySpeed: 12000,
                    arrows: true,
                    prevArrow: '<span class="prev"></span>',
                    nextArrow: '<span class="next"></span>',
                    dots: true,
                    mobileFirst: true,
                    pauseOnHover: false,
                    slidesToShow: 1,
                    slidesToScroll: 1,
                    fade: true
                });
            }

        //     // C A R O U S E L
            if($('.slider-list')[0]) {
                
                var slidesxs = 1;
                var slidessm = 2;
                var slidesmd = 3;
                var slideslg = 4;

                $('.slider-list').slick({
                    autoplay: true,
                    // adaptiveHeight: true,
                    autoplaySpeed: 4000,
                    arrows: true,
                    prevArrow: '<span class="prev"></span>',
                    nextArrow: '<span class="next"></span>',
                    dots: false,
                    mobileFirst: true,
                    pauseOnHover: false,
                    slidesToShow: slidesxs,
                    slidesToScroll: 1,
                    responsive: [
                        {
                            breakpoint: 690,
                            settings: {
                                slidesToShow: slidessm
                            }
                        },
                        {
                            breakpoint: 820,
                            settings: {
                                slidesToShow: slidesmd
                            }
                        },{
                            breakpoint: 1024,
                            settings: {
                                slidesToShow: slideslg,
                                slidesToScroll: 2
                            }
                        }
                    ]
                });
            }
        });
    }

    // F A S T • C A L L • F O R • M O B I L E - - D E V E L O P I N G • P R O C E S S

    enquire.register("screen and (max-width: 700px)", {

        match: function() {
            $('body').addClass('fast-call-activated');
            $('.fast-call').removeClass('hidden');
        },

        unmatch: function() {

            $('body').removeClass('fast-call-activated');
            $('.fast-call').addClass('hidden');
        }
    });


    // C O N T A C T • F O R M
    if($('input[type=tel]')[0]) {
        $.getScript('../resources/jquery-mask/mask.min.js', function(){
            $('input[type=tel]').mask('(000) 000-0000');
        });
    }



    if($('.form')[0]) { 


        function contactus() {

            var sourceform = $('.form').attr('id');

            if(sourceform == 'short-form-1') {
                var destination = '/thank-you-1.html';
            } else if(sourceform == 'short-form-2') {
                var destination = '/thank-you-2.html';
            }

            grecaptcha.ready(function(){
                grecaptcha.execute('6Ld8jdYUAAAAAP4CnEL0DdnuU3VLo0GG-E-_sc2F', {action: 'homepage'}).then(function(token){
                    
                    var token = token;
                        
                    $("#submit").on('click', function(){
                        
                        var err = 0;
                        var name = $('#name');
                        var email = $('#email');
                        var phone = $('#phone');
                        var message = $('#message');
                        var result = $('.result');

                        // interests
                        var sitiosweb = $('#sitiosweb');
                        var digitalizacion = $('#digitalizacion');
                        var foto = $('#foto');
                        var video = $('#video');
                        var otros = $('#otros');
                        var interests = new Array();

                        sitiosweb.click(function(){
                            if(sitiosweb.prop('checked') == true) {
                                interests.push(' Sitios Web');
                            }
                            else {
                                for( var i = 0; i < interests.length; i++){
                                    if(interests[i] === ' Sitios Web') {
                                        interests.splice(i, 1);
                                    }
                                }
                            }
                        });

                        digitalizacion.click(function(){
                            if(digitalizacion.prop('checked') == true) {
                                interests.push(' Digitalización');
                            }
                            else {
                                for( var i = 0; i < interests.length; i++){
                                    if(interests[i] === ' Digitalización') {
                                        interests.splice(i, 1);
                                    }
                                }
                            }
                        });

                        foto.click(function(){

                            if(foto.prop('checked') == true) {
                                interests.push(' Fotografía');
                            }
                            else {
                                for( var i = 0; i < interests.length; i++){
                                    if(interests[i] === ' Fotografía') {
                                        interests.splice(i, 1);
                                    }
                                }
                            }
                        });

                        video.click(function(){

                            if(video.prop('checked') == true) {
                                interests.push(' Video');
                            }
                            else {
                                for( var i = 0; i < interests.length; i++){
                                    if(interests[i] === ' Video') {
                                        interests.splice(i, 1);
                                    }
                                }
                            }
                        });

                        otros.click(function(){

                            if(otros.prop('checked') == true) {
                                interests.push(' Otros');
                            }
                            else {
                                for( var i = 0; i < interests.length; i++){
                                    if(interests[i] === ' Otros') {
                                        interests.splice(i, 1);
                                    }
                                }
                            }
                        });

                        $("#submit").html('Enviando Mensaje...');


                        if(inValS(name.val()) == true ) {
                            name.addClass('input_wrong');
                            err++;
                        }
                        if(mailFormat(email.val()) == false) {
                            email.addClass('input_wrong');
                            err++;
                        }
                        if(inValS(phone.val()) == true ) {
                            phone.addClass('input_wrong');
                            err++;
                        }
                        if(inValS(message.val()) == true ) {
                            message.addClass('input_wrong');
                            err++;
                        }

                        if(err == 0){

                            $.post( "../send.php", {
                                name: name.val(),
                                email: email.val(),
                                phone: phone.val(),
                                message: message.val(),
                                interests: interests.toString(),
                                token: token,
                                action: 'homepage'
                            },
                            function dataSent(data) {
                                result.html(data);
                                setTimeout(function() { window.location.href = destination }, 1200);

                            });
                        }
                        else{
                            result.html("<p class='error-msg'>Por favor llena todos los campos con tus datos.</p>");
                            $("#submit").html('<span class="fas fa-paper-plane"></span> Enviar Mensaje');

                            name.keyup(function() {
                                $(this).removeClass('input_wrong')
                            });

                            email.keyup(function() {
                                $(this).removeClass('input_wrong')
                            });

                            phone.keyup(function() {
                                $(this).removeClass('input_wrong')
                            });

                            message.keyup(function() {
                                $(this).removeClass('input_wrong')
                            });
                        }
                    });

                });
            });
        }

        contactus();
    }

    function whapplink() {

        var link = $('a.whatsapp');
        var wpnumber = '+528442932253';

        enquire.register("screen and (min-width: 768px)", {

            match: function() {

                // WEB
                link.attr('href', 'https://web.whatsapp.com/send?phone='+wpnumber);
            },

            unmatch: function() {

                // MOBILE
                link.attr('href', 'https://wa.me/'+wpnumber);
            }
        });
    }

    whapplink();

    // A O S 
    if($('[data-aos]')[0]) {

        $(document).ready(function() {

            $.getScript('../resources/aos/aos.js', function(){
                AOS.init({
                    delay: 500,
                    offset: 120
                });
            });
        });
    }

    //  S U B S C R I B E • F O R M
    if($('#homepage')[0]) {

        grecaptcha.ready(function(){
            grecaptcha.execute('6Ld8jdYUAAAAAP4CnEL0DdnuU3VLo0GG-E-_sc2F', {action: 'homepage'}).then(function(stoken){
            
                $('#subscribe-submit').click(function() {
                    var subname = $('#sub-name');
                    var subemail = $('#sub-email');
                    var errores = 0;
                    var subresult = $('.sub-result');
                    var subdestination = 'thank-you-3.html';
                    var subtoken = stoken;
                    
                    if(subname.val() == true) {
                        errores++;
                    }

                    if(mailFormat(subemail.val()) == false) {
                        errores++;
                    }

                    if(errores == 0){
                        $.post( "../subscribe.php", {
                            sname: subname.val(),
                            semail: subemail.val(),
                            token: subtoken,
                            action: 'homepage'
                        },
                        function subscription(data) {
                            subresult.html(data);
                            setTimeout(function() { window.location.href = subdestination }, 1200);
                        });
                    } else {
                        subresult.html('Por favor llena los campos con tus datos.');
                    }
                });
            });
        });
    }


    // enquire.register("screen and (max-width: 992px)", {

    //     match: function() {

    //         $('#main-nav').addClass('mobile');
    //         mobile_click_nav();
    //     },

    //     unmatch: function() {

    //         $('#main-nav').removeClass('mobile');
    //         mobile_click_nav();
    //     }
    // });


    // if($('body.home')[0]){
    //     enquire.register("screen and (min-width: 750px", {

    //         match: function() {

    //         },
    //         unmatch: function() {

    //         }
    //     });
    // }

})(jQuery);
