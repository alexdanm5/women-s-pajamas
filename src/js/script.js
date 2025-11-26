"use strict"

document.addEventListener("DOMContentLoaded", function() {
    const hum = document.querySelector('.humburger'),
          menu = document.querySelector('.menu'),
          munuList = document.querySelectorAll('.menu__list'),
          btnMore = document.querySelector('.btn-more'),
          colorsWrap = document.querySelector('.colors__wrapper'),
          btnCard = document.querySelector('.btn-card'),
          close = document.querySelectorAll('.close'),
          main = document.querySelector('main'),
          blockForm = document.querySelector('.order'),
          form = document.querySelector('form'),
          //модальные окна
          overlay = document.querySelector('.overlay'),
          thanks = document.querySelector('.thanks'),
          police = document.querySelector('.footer__police'),
          policeText = document.querySelector('.police');
            
          //карточка товара
    const card = document.querySelector('.card'),
          cardTitle = document.querySelector('.card__name'),
          cardColor = document.querySelector('.card__color'),
          slider = document.querySelector('.card__slider'),
          cardSize = document.querySelector('.card__size'),
          allColorsProduct = document.querySelectorAll('.colors__card'),
          cardPrice = document.querySelector('.card__price');
          // слайдер
    const sliderBox = document.querySelector('.card__box'),
          next = document.querySelector('.card__next'),
          prev = document.querySelector('.card__prev');

          //форма заказа
    const formTitle = document.querySelector('.form__name'),
          formColor = document.querySelector('.form__color'),
          formPrice = document.querySelector('.form__price'),
          formSize = document.querySelector('.form__size'),
          formName = document.querySelector('.user__name'),
          formSurname = document.querySelector('.user__surname'),
          formNumber = document.querySelector('.user__namber'),
          formRegion = document.querySelector('.user__region'),
          formCity = document.querySelector('.user__city'),
          formPost = document.querySelector('.user__post');


    // Открытие меню
    hum.addEventListener('click', function() {
        hum.classList.toggle('humburger__active');
        menu.classList.toggle('menu__active');
    });

    // Закрытие меню
    munuList.forEach(item => {
        item.addEventListener('click', function() {
            hum.classList.remove('humburger__active');
            menu.classList.remove('menu__active');

            if(blockForm.classList.contains('order-active')) {
                blockForm.classList.remove('order-active');
                formImg.innerHTML = '';
                formTitle.textContent = '';
                formColor.textContent = '';
                formPrice.textContent = '';
                acctiveBoxSize = '';
                formSize.textContent = '';
                inputTitle.remove();
                inputColor.remove();
                inputPrice.remove();
                inputSize.remove();
                choiceSize.classList.remove('card__choice-active');
                main.style.display = "block";
            }else if (card.classList.contains('card-active')) {
                clearCard();
                card.classList.remove('card-active');
                main.style.display = "block";
            }
        });
    });

    // Показать все цвета
    btnMore.addEventListener('click', (e) => {
        e.preventDefault();
        
        colorsWrap.classList.toggle('colors__wrapper-active');
    });

    // Политика конфиденциальности
    police.addEventListener('click', () => {
        overlay.classList.add('show');
        policeText.classList.add('show');
    });

    // Закрытие окон
    function closeWindows(block, name) {
        close.forEach(item => {
            item.addEventListener('click', () => {
                if(card.classList.contains('card-active')) {
                    clearCard();
                    window.scrollBy(0, scroll);
                }
                if(blockForm.classList.contains('order-active')) {
                    formImg.innerHTML = '';
                    formTitle.textContent = '';
                    formColor.textContent = '';
                    formPrice.textContent = '';
                    acctiveBoxSize = '';
                    formSize.textContent = '';
                    inputTitle.remove();
                    inputColor.remove();
                    inputPrice.remove();
                    inputSize.remove();
                    choiceSize.classList.remove('card__choice-active');
                }
                block.classList.remove(name);

                if(thanks.classList.contains('show')) {
                    thanks.classList.remove('show');
                    overlay.classList.remove('show');
                }
                if(policeText.classList.contains('show')) {
                    policeText.classList.remove('show');
                    overlay.classList.remove('show');
                }
                
                main.style.display = "block";
            });
        });    
    }
    closeWindows(blockForm, 'order-active');

    
    // Карточка товара
    const shirtLavanda = {
        title: "Муслінова Жіноча сорочка",
        color: "лаванда",
        price: "840 UAH",
        photo: ['img/slider/shirt_lavanda/photo1.webp', 'img/slider/shirt_lavanda/photo2.webp', 'img/slider/shirt_lavanda/photo3.webp', 'img/slider/shirt_lavanda/photo4.webp', 'img/slider/shirt_lavanda/photo5.webp', 'img/size/sorocka.png'],
        size: ['s', 'm', 'l', 'xl']
    };
    const shirtLatte = {
        title: "Муслінова Жіноча сорочка",
        color: "латте",
        price: "840 UAH",
        photo: ['img/slider/shirt_latte/photo1.webp', 'img/slider/shirt_latte/photo2.webp', 'img/slider/shirt_latte/photo3.webp', 'img/slider/shirt_latte/photo4.webp', 'img/size/sorocka.png'],
        size: ['s', 'm', 'l', 'xl']
    };

    const shirtShortLavanda = {
        title: "Муслінова піжама",
        color: "лаванда",
        price: "840 UAH",
        photo: ['img/slider/shirt-shorts_lavanda/photo1.webp', 'img/slider/shirt-shorts_lavanda/photo2.webp', 'img/slider/shirt-shorts_lavanda/photo3.webp', 'img/size/pijama_set.png'],
        size: ['s', 'l', 'xl']
    };
    const shirtShortLemon = {
        title: "Муслінова піжама",
        color: "лимонний",
        price: "840 UAH",
        photo: ['img/slider/shirt-shorts_lemon/photo1.webp', 'img/slider/shirt-shorts_lemon/photo2.webp', 'img/slider/shirt-shorts_lemon/photo3.webp', 'img/slider/shirt-shorts_lemon/photo4.webp', 'img/size/pijama_set.png'],
        size: ['m', 'l', 'xl']
    };
    const pijamaShortWhite = {
        title: "Муслінова піжама шорти+сорочка",
        color: "Teddy на білому",
        price: "1290 UAH",
        photo: ['img/slider/pijama-short_white/photo1.webp', 'img/slider/pijama-short_white/photo2.webp', 'img/slider/pijama-short_white/photo3.webp', 'img/slider/pijama-short_white/photo4.webp', 'img/size/short.png'],
        size: ['s']
    };
    const pijamaShortPink = {
        title: "Муслінова піжама шорти+сорочка",
        color: "рожевий",
        price: "1290 UAH",
        photo: ['img/slider/pijama-short_pink/photo1.webp', 'img/slider/pijama-short_pink/photo2.webp', 'img/slider/pijama-short_pink/photo3.webp', 'img/slider/pijama-short_pink/photo4.webp', 'img/size/short.png'],
        size: ['s', 'm', 'l', 'xl']
    };
    const pijamaLongWinte = {
        title: "Муслінова піжама шорти + сорочка",
        color: "Червоно-білий",
        price: "1450 UAH",
        photo: ['img/slider/pijama-long_white/photo1.webp', 'img/slider/pijama-long_white/photo2.webp', 'img/slider/pijama-long_white/photo3.webp', 'img/size/long.png'],
        size: ['s', 'm', 'l']
    };
    const pijamaLongBlue = {
        title: "Муслінова піжама шорти + сорочка",
        color: "блакитна",
        price: "1450 UAH",
        photo: ['img/slider/pijama-long_blue/photo1.webp', 'img/slider/pijama-long_blue/photo2.webp', 'img/slider/pijama-long_blue/photo3.webp', 'img/slider/pijama-long_blue/photo4.webp', 'img/size/long.png'],
        size: ['s', 'm', 'l']
    };
    const pijamaPantGray = {
        title: "Жіноча Муслінова піжама",
        color: "сірий",
        price: "1540 UAH",
        photo: ['img/slider/pijama-pant-gray/photo1.webp', 'img/slider/pijama-pant-gray/photo2.webp', 'img/slider/pijama-pant-gray/photo3.webp', 'img/slider/pijama-pant-gray/photo4.webp', 'img/size/pant.png'],
        size: ['l', 'xl']
    };
    const pijamaPantPudra = {
        title: "Жіноча Муслінова піжама",
        color: "темна-пудра",
        price: "1540 UAH",
        photo: ['img/slider/pijama-pant-pudra/photo1.webp', 'img/slider/pijama-pant-pudra/photo2.webp', 'img/slider/pijama-pant-pudra/photo3.webp', 'img/slider/pijama-pant-pudra/photo4.webp', 'img/slider/pijama-pant-pudra/photo5.webp', 'img/size/pant.png'],
        size: ['s', 'm', 'l']
    };

    // переменная с активным boxsize
    let acctiveBoxSize;
          

    function showCard(data) {
        // Вывод данных
        cardTitle.textContent = `${data.title}`;
        cardColor.textContent = `${data.color}`;
        cardPrice.textContent = `${data.price}`;

        data.photo.forEach(photo => {
            const cardImg = document.createElement('div');
            cardImg.classList.add('card__img');
            cardImg.innerHTML = `<img src="${photo}" alt="Pajamas for Women"></div>`;
            slider.append(cardImg);
        });
    
        data.size.forEach(size => {
            const boxSize = document.createElement('div');
            boxSize.classList.add('card__size__box');
            boxSize.textContent = `${size}`;
            cardSize.append(boxSize);
        });

        // Слайдер
        const slids = document.querySelectorAll('.card__img'),
              slidsWidth = document.querySelector('.card__img'),
              width = window.getComputedStyle(slidsWidth).width;

        let offset = 0;

        slider.style.width = 100 * slids.length + '%';
        slider.style.display = 'flex';
        slider.style.transition = '0.5s all';

        sliderBox.style.overflow = 'hidden';

        next.addEventListener('click', () => {
            if(offset == +width.slice(0, width.length - 2) * (slids.length - 1)) {
                offset = 0;
            }else {
                offset += +width.slice(0, width.length - 2);
            }

            slider.style.transform = `translateX(-${offset}px)`;
        });
    
        prev.addEventListener('click', () => {
            if(offset == 0) {
                offset = +width.slice(0, width.length - 2) * (slids.length - 1);
                
            }else {
                offset -= +width.slice(0, width.length - 2);
            }

            slider.style.transform = `translateX(-${offset}px)`;
        });

        clickSize();
    }

    // Выбор размера    
    function clickSize() {
        const sizeBox = document.querySelectorAll('.card__size__box');
        sizeBox.forEach(item => {
            item.addEventListener('click', () => {
                sizeBox.forEach(item => {
                    item.classList.remove('card__size__box-active');
                    if(choiceSize.classList.contains('card__choice-active')) {
                        choiceSize.classList.remove('card__choice-active');
                    }
                });
                item.classList.add('card__size__box-active');
                acctiveBoxSize = item.textContent;
            });
        });
    }

    //Запоминание прокрутки и возврат на нее
    let scroll = 0;

    
    // Выбор товара
    allColorsProduct.forEach(item => {
        item.addEventListener('click', () => {
            scroll = window.scrollY;
            main.style.display = "none";
            card.classList.add('card-active');
            let atr = item.dataset.pijama
            switch (atr) {
                case 'shir-shorts_lavanda': 
                    showCard(shirtShortLavanda);
                    break;
                case 'shir-shorts_lemon':
                    showCard(shirtShortLemon);
                    break;
                case 'pijama-short-white':
                    showCard(pijamaShortWhite);
                    break;
                case 'pijama-short-pink':
                    showCard(pijamaShortPink);
                    break;
                case 'shirt_latte':
                    showCard(shirtLatte);
                    break;
                case 'shirt_lavanda':
                    showCard(shirtLavanda);
                    break;
                case 'pijama_long_winte':
                    showCard(pijamaLongWinte);
                    break;
                case 'pijama_long_blue':
                    showCard(pijamaLongBlue);
                    break;
                case 'pijama_pant_pudra':
                    showCard(pijamaPantPudra);
                    break;
                case 'pijama_pant_gray':
                    showCard(pijamaPantGray);
                    break;
                
            }
        });
    })

    closeWindows(card, 'card-active');
    

    // Очистка карточки
    function clearCard() {
        cardTitle.textContent = '';
        cardColor.textContent = '';
        cardPrice.textContent = '';

        const cardImg = document.querySelectorAll('.card__img'),
              boxSize = document.querySelectorAll('.card__size__box');

              cardImg.forEach(item => item.remove());
              boxSize.forEach(item => item.remove());
        
        choiceSize.classList.remove('card__choice-active');
    }

    const choiceSize = document.createElement('div');
    choiceSize.classList.add('card__choice');
    choiceSize.innerHTML = "Оберіть розмір";
    cardSize.after(choiceSize);

    const formImg = document.querySelector('.form__img');

    // Открытие формы заказа

    const inputTitle = document.createElement('input');
    inputTitle.setAttribute("type", "hidden");
    inputTitle.setAttribute("name", "title");
    const inputColor = document.createElement('input');
    inputColor.setAttribute("type", "hidden");
    inputColor.setAttribute("name", "color");
    const inputPrice = document.createElement('input');
    inputPrice.setAttribute("type", "hidden");
    inputPrice.setAttribute("name", "price");
    const inputSize = document.createElement('input');
    inputSize.setAttribute("type", "hidden");
    inputSize.setAttribute("name", "size");



    btnCard.addEventListener('click', (e) => {
        e.preventDefault();

        main.style.display = "none";
        

        const sizeBox = document.querySelectorAll('.card__size__box');
        sizeBox.forEach(item => {
            if(!item.classList.contains('card__size__box-active')) {
                choiceSize.classList.add('card__choice-active');
            }else {
                blockForm.classList.add('order-active');
                formImg.innerHTML = slider.firstElementChild.innerHTML;

                formTitle.insertAdjacentHTML('beforeend', `${cardTitle.textContent}`);
                inputTitle.setAttribute("value", cardTitle.textContent);
                formTitle.append(inputTitle);

                formColor.insertAdjacentHTML('beforeend', `${cardColor.textContent}`);
                inputColor.setAttribute("value", cardColor.textContent);
                formColor.append(inputColor);

                formPrice.insertAdjacentHTML('beforeend', `${cardPrice.textContent}`);
                inputPrice.setAttribute("value", cardPrice.textContent);
                formPrice.append(inputPrice);

                formSize.insertAdjacentHTML('beforeend', `${acctiveBoxSize}`); 
                inputSize.setAttribute("value", acctiveBoxSize);
                formSize.append(inputSize);
                
                choiceSize.classList.remove('card__choice-active');
                if(card.classList.contains('card-active')) {
                    clearCard();
                    card.classList.remove('card-active');
                }
            }
        });
                
        
    });

    // Проверка формы
    const errorMessages = {
        empty: 'Поле не може бути пустим',
        short: 'Поле має містити не менше 2 символів',
        number: 'Номер телефону має містити не менше 10 символів'
    };
    

    let formNameValue = false,
        formSurnameValue = false,
        formNumberValue = false,
        formRegionValue = false,
        formCityValue = false,
        formPostValue = false;


    function checkForm(user) {
        let existingError = user.nextElementSibling;
        if (existingError && existingError.classList.contains('error__message')) {
            existingError.remove();
        }

        const errorMessage = document.createElement('div');
        errorMessage.classList.add('error__message');
        

        user.addEventListener('change', () => {
            errorMessage.remove();
        }); 
        

        if(user.value.trim().length < 2 || user.value == '') {
            errorMessage.innerHTML = `${errorMessages.short}`;
            user.after(errorMessage);
            return false;
        }else if (!(user.value.length < 2) && !(user.value == '')) {
            return true;
        }
    }

    function checkFormNumber(user) {
        let existingError = user.nextElementSibling;
        if (existingError && existingError.classList.contains('error__message')) {
            existingError.remove();
        }

        const errorMessage = document.createElement('div');
        errorMessage.classList.add('error__message');
        

        user.addEventListener('change', () => {
            errorMessage.remove();
        }); 

        if(user.value.trim().length < 10 || user.value == '') {
            errorMessage.innerHTML = `${errorMessages.number}`;
            user.after(errorMessage);
            return false;
        }else if (!(user.value.length < 10) && !(user.value == '')) {
            return true;
        }
    }


    function checkFormPost(user) {
        let existingError = user.nextElementSibling;
        if (existingError && existingError.classList.contains('error__message')) {
            existingError.remove();
        }

        const errorMessage = document.createElement('div');
        errorMessage.classList.add('error__message');
        

        user.addEventListener('change', () => {
            errorMessage.remove();
        }); 

        if(user.value.trim().length < 1 || user.value == '') {
            errorMessage.innerHTML = `${errorMessages.empty}`;
            user.after(errorMessage);
            return false;
        }else if (!(user.value.length < 1) && !(user.value == '')) {
            return true;
        }
    }

    // Форма заказа

    function postData(form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            formNameValue = checkForm(formName);
            formSurnameValue = checkForm(formSurname);
            formNumberValue = checkFormNumber(formNumber);
            formRegionValue = checkForm(formRegion);
            formCityValue = checkForm(formCity);
            formPostValue = checkFormPost(formPost);
            
            console.log("Форма 0", formNameValue);
            if(formNameValue == true && formNumberValue && formSurnameValue == true && formRegionValue == true && formCityValue == true && formPostValue == true) {
                const request = new XMLHttpRequest;
                request.open('POST', 'mailer/smart.php');

                const formData = new FormData(form);
                request.send(formData);
                request.addEventListener('load', () => {
                    if(request.status === 200) {
                        form.reset();
                        blockForm.classList.remove('order-active');
                        main.style.display = "block";
                        overlay.classList.add('show');
                        thanks.classList.add('show');
                        choiceSize.classList.remove('card__choice-active');
                        formImg.innerHTML = '';
                        formTitle.textContent = '';
                        formColor.textContent = '';
                        formPrice.textContent = '';
                        acctiveBoxSize = '';
                        formSize.textContent = '';
                        setTimeout(() => {
                            overlay.classList.remove('show');
                            thanks.classList.remove('show');
                        }, 3000);
                    }        
                });
            }
        });
    };
    postData(form);
    
    
});