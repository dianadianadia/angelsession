// =========================================
// ДЕКОРАТИВНЫЕ ВОЛНЫ НА БАННЕРАХ
// =========================================

(() => {

    const namespace = "http://www.w3.org/2000/svg";

    const banners = document.querySelectorAll(".hero");

    banners.forEach((banner) => {

        const svg = document.createElementNS(
            namespace,
            "svg"
        );

        svg.setAttribute("class", "wave");

        svg.setAttribute("aria-hidden", "true");

        svg.setAttribute("viewBox", "0 0 1500 700");

        svg.setAttribute("preserveAspectRatio", "none");

        svg.setAttribute("fill", "none");


        for (let i = 0; i < 39; i++) {

            const path = document.createElementNS(
                namespace,
                "path"
            );

            path.setAttribute(
                "stroke",
                "currentColor"
            );

            path.setAttribute(
                "opacity",
                (0.12 + i * 0.008).toFixed(3)
            );

            path.setAttribute(
                "stroke-width",
                "0.8"
            );

            path.setAttribute(
                "d",

                `M-20 ${440 + i * 7}
                 C430 ${940 - i * 4},
                 690 ${300 + i * 12},
                 994 ${376 + i * 7}
                 S1340 ${150 + i * 10},
                 1550 ${50 + i * 6}`
            );

            svg.appendChild(path);

        }

        banner.prepend(svg);

    });

})();


// =========================================
// ФОТОГРАФИЯ
// =========================================

const portraitPath = "images/photo.jpeg";

if (portraitPath) {

    const img = new Image();

    img.onload = () => {

        const portrait = document.querySelector(".portrait");

        if (portrait) {

            portrait.style.backgroundImage =
                'url("' + portraitPath + '")';

            portrait.classList.add("custom");

        }

    };

    img.src = portraitPath;

}


// =========================================
// ПЕРЕКЛЮЧЕНИЕ СТРАНИЦ
// =========================================

const sections = [
    ...document.querySelectorAll("section")
];

const links = [
    ...document.querySelectorAll("nav a")
];


function show() {

    let i = Math.max(

        0,

        sections.findIndex(
            (section) =>
                section.id === "page-" + location.hash.slice(1)
        )

    );


    sections.forEach((section, j) => {

        section.hidden = i !== j;

        links[j].classList.toggle(
            "on",
            i === j
        );

    });


    const counter = document.querySelector(".counter");

    if (counter) {

        counter.textContent =
            "0" + (i + 1) + " / 05";

    }


    window.scrollTo(0, 0);


    if (location.hash === "#analysis") {

        document
            .getElementById("analysis")
            .scrollIntoView();

    }

}


window.addEventListener("hashchange", show);

show();


// =========================================
// ИНТЕРАКТИВНАЯ КАРТОЧКА «МЕЖДУ СТРОК»
// =========================================

const cards = [

    [
        "Друг спрашивает, как я после падения.",
        "«Я в порядке».",
        "I’m okay."
    ],

    [
        "Мне предлагают ещё чаю. Я вежливо отказываюсь.",
        "«Спасибо, мне хватит».",
        "No, thank you."
    ],

    [
        "Собеседник извиняется за опоздание.",
        "«Ничего страшного».",
        "That’s all right."
    ]

];


const buttons = document.querySelectorAll(
    ".choice button"
);

const example = document.querySelector("#example");


buttons.forEach((button, i) => {

    button.addEventListener("click", () => {

        buttons.forEach((item) => {

            item.classList.toggle(
                "on",
                item === button
            );

        });


        const [question, answer, english] = cards[i];


        example.innerHTML = `

            <p>${question}</p>

            <h3>${answer}</h3>

            <p>${english}</p>

        `;

    });

});


if (buttons.length > 0) {

    buttons[0].click();

}


// =========================================
// ПОДСВЕТКА И АНИМАЦИИ
// =========================================

const reduce = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);


if (!reduce.matches) {


    // Подсветка при движении мыши

    const track = document.querySelectorAll(
        ".hero, .block, .sample, .stripe"
    );


    track.forEach((element) => {

        element.addEventListener("pointermove", (event) => {

            const rect = element.getBoundingClientRect();

            element.style.setProperty(
                "--x",
                event.clientX - rect.left + "px"
            );

            element.style.setProperty(
                "--y",
                event.clientY - rect.top + "px"
            );

        });

    });


    // Плавное появление блоков

    const observer = new IntersectionObserver(
        (entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.animate(

                        [

                            {
                                opacity: 0.35,
                                transform: "translateY(15px)"
                            },

                            {
                                opacity: 1,
                                transform: "translateY(0)"
                            }

                        ],

                        {
                            duration: 540,
                            easing: "ease-out"
                        }

                    );

                    observer.unobserve(entry.target);

                }

            });

        }
    );


    const animatedElements = document.querySelectorAll(

        ".grid, .case, .note, .quarters, .stripe, .modules, .sample"

    );


    animatedElements.forEach((element) => {

        observer.observe(element);

    });


    // Анимация переключения переводов

    buttons.forEach((button) => {

        button.addEventListener("click", () => {

            example.animate(

                [

                    {
                        opacity: 0,
                        transform: "translateX(12px)"
                    },

                    {
                        opacity: 1,
                        transform: "translateX(0px)"
                    }

                ],

                {
                    duration: 350
                }

            );

        });

    });

}


// =========================================
// ПЕРЕКЛЮЧЕНИЕ СТРАНИЦ СТРЕЛКАМИ
// =========================================

document.addEventListener("keydown", (event) => {

    if (

        event.target.matches("input, button, textarea") ||

        event.altKey ||

        event.ctrlKey ||

        event.metaKey

    ) {

        return;

    }


    const currentIndex = sections.findIndex(
        (section) => !section.hidden
    );


    // Следующая страница

    if (

        event.key === "ArrowRight" &&

        currentIndex < sections.length - 1

    ) {

        links[currentIndex + 1].click();

    }


    // Предыдущая страница

    if (

        event.key === "ArrowLeft" &&

        currentIndex > 0

    ) {

        links[currentIndex - 1].click();

    }

});