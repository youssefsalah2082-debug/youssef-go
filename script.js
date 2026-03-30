
const heroText = document.querySelector('.hero-section h1 span');
if (heroText) {
    const words = ["يوسف صلاح", "مطور واجهات", "مصمم مبدع"];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function type() {
        const currentWord = words[wordIndex];
        if (isDeleting) {
            heroText.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
        } else {
            heroText.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
        }

        if (!isDeleting && charIndex === currentWord.length) {
            isDeleting = true;
            setTimeout(type, 1500); 
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            setTimeout(type, 500);
        } else {
            setTimeout(type, isDeleting ? 100 : 200);
        }
    }
    type();
}


window.addEventListener('scroll', function () {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('bg-dark', 'shadow-lg');
        navbar.style.padding = '10px 0';
    } else {
        navbar.style.padding = '20px 0';
    }
});


const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();

        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;

        if (name.length < 3) {
            alert("برجاء إدخال اسم صحيح (أكثر من 3 حروف)");
            return;
        }


        const submitBtn = contactForm.querySelector('button');
        submitBtn.innerText = "جاري الإرسال...";
        submitBtn.disabled = true;

        setTimeout(() => {
            alert(`شكراً لك يا ${name}! تم استلام رسالتك بنجاح.`);
            contactForm.reset();
            submitBtn.innerText = "إرسال الرسالة";
            submitBtn.disabled = false;
        }, 2000);
    });
}


var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'))
var tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
    return new bootstrap.Tooltip(tooltipTriggerEl)
})