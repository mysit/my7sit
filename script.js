document.addEventListener('DOMContentLoaded', function() {
            const slider = document.querySelector('.slider');//контейнер сладов
            const slides = document.querySelectorAll('.slide');//слайды
            const pagerDots = document.querySelector('.pager-dots');//пейджер
            const currentPageElement = document.getElementById('current-page');//текущая страница
            const totalPagesElement = document.getElementById('total-pages');
            const prevBtn = document.querySelector('.btn-prev');//кнопка перемещиния назад
            const nextBtn = document.querySelector('.btn-next');//вперед
            
            let currentSlide = 0;
            let slidesPerView = 3;
            
            // Определяем количество слайдов для отображения в зависимости от ширины экрана
            function updateSlidesPerView() {
                if (window.innerWidth <= 768) {
                    slidesPerView = 1;
                } else {
                    slidesPerView = 3;
                }
                updateSlider();
                updatePager();
            }
            
            // Инициализация пейджера
            function initPager() {
                pagerDots.innerHTML = '';
                
                // Рассчитываем общее количество страниц
                const totalPages = Math.ceil(slides.length / slidesPerView);
                totalPagesElement.textContent = totalPages;
                
                // Создаем точки пейджера
                for (let i = 0; i < totalPages; i++) {
                    const dot = document.createElement('div');
                    dot.className = 'dot';
                    if (i === 0) dot.classList.add('active');
                    dot.addEventListener('click', () => goToSlide(i * slidesPerView));
                    pagerDots.appendChild(dot);
                }
            }
            
            // Обновление позиции слайдера
            function updateSlider() {
                const slideWidth = 100 / slidesPerView;
                const translateX = -currentSlide * slideWidth;
                slider.style.transform = `translateX(${translateX}%)`;
            }
            
            // Обновление пейджера
            function updatePager() {
                const dots = document.querySelectorAll('.dot');
                const currentPage = Math.floor(currentSlide / slidesPerView);
                
                dots.forEach((dot, index) => {
                    dot.classList.toggle('active', index === currentPage);
                });
                
                // Обновляем текст пейджера
                currentPageElement.textContent = currentPage + 1;
            }
            
            // Переход к определенному слайду
            function goToSlide(slideIndex) {
                const maxSlide = slides.length - slidesPerView;
                currentSlide = Math.max(0, Math.min(slideIndex, maxSlide));
                updateSlider();
                updatePager();
            }
            
            // Переход к следующему слайду
            function nextSlide() {
                const maxSlide = slides.length - slidesPerView;
                if (currentSlide < maxSlide) {
                    currentSlide += slidesPerView;
                } else {
                    currentSlide = 0; // Возврат к первому слайду
                }
                updateSlider();
                updatePager();
            }
            
            // Переход к предыдущему слайду
            function prevSlide() {
                if (currentSlide > 0) {
                    currentSlide -= slidesPerView;
                } else {
                    currentSlide = Math.max(0, slides.length - slidesPerView); // Переход к последнему слайду
                }
                updateSlider();
                updatePager();
            }
            
            // Обработчики событий
            prevBtn.addEventListener('click', prevSlide);
            nextBtn.addEventListener('click', nextSlide);
            
            // Обработка изменения размера окна
            window.addEventListener('resize', () => {
                updateSlidesPerView();
                initPager();
            });
            
            // Инициализация
            updateSlidesPerView();
            initPager();
        });