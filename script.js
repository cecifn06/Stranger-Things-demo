//  ANIMAÇÕES -> ANIMAÇÕES COM ROLAGEM

IntersectionObserver


gsap.registerPlugin(ScrollTrigger, ScrollSmoother, SplitText);

ScrollSmoother.create({
    wrapper: "#smoother-wrapper",
    content: "#smoother-content",
    smooth: 1.5,
    effects: true

});

// ANIMAÇÕES HERO

gsap.from(".hero", {
    opacity: 0,
    duration: 1,

})

gsap.from("picture:nth-child(2)", {
     y: 60,
     duration: 1,

});

gsap.from("picture:nth-child(1)", {
     y: -60,
     duration: 1,

});

// ANIMAÇÃO CARDS

gsap.from(".card", {
    opacity: 0,
    y: 30,
    filter: "blur(20px)",
    stagger: .3,
    scrollTrigger: {
      trigger: ".cards",
      start: "0% 80%",
      scrub: true,
      end: "100% 70%"
    }
    
})

// ANIMAÇÃO OBRIGADO

  gsap.from(".obrigado ul li", {
    opacity: 0,
    x: 40,
    stagger: .1,
    filter: "blur(20px)",
    scrollTrigger: {
      trigger: ".obrigado ul",
      start: "0% 80%",
      end: "100% 50%", 
      scrub: true,
    }

});

// ANIMAÇÃO FOOTER

gsap.from("footer", {
    y: "30%",
    immediateRender: false,
    scrollTrigger: {
        trigger: "footer",
        scrub: true,
        invalidateOnRefresh: true,
        end: "100% 100%"
    }
});

  // LETRAS ANIMADAS

  // SELECIONE TODOS OS ELEMENTOS DA SUA PAGINA Q TEM A CLASSE .textoSplit
  const grupotextosplit = document.querySelectorAll(".textosplit");

  // Animar cada elemento desse grupamento -> forEach

  grupotextosplit.forEach((textoUnicoSplit) => {
    const split = SplitText.create(textoUnicoSplit, {
      type: "lines, words, chars",
      mask: "lines",
    });

    gsap.from(split.chars, {
      y: 40,
      opacity: 0,
      duration: 0.3,
      stagger: 0.03,
      scrollTrigger: {
        trigger: textoUnicoSplit,
      },
    });
  });

  // PRELOADER

  const tl = gsap.timeline({
    onComplete(){
      gsap.to("#preloader", {
      opacity: 0,
      onComplete(){
      gsap.to("#preloader", {display: "none"

      })
         }
      
      })
    }
  });

  

   tl.to("#preloader path", {
          duration: 1.5,
          strokeDashoffset: 0,
    
   })

    tl.to("#preloader path", {
          fill:"rgba(168, 19, 19)",
          duration: .5,
          strokeDashoffset: 0,
    
   })

   


