if (!document.querySelector('link[href="css/public-pages.css"]')) {
    var publicStylesheet = document.createElement('link');
    publicStylesheet.rel = 'stylesheet';
    publicStylesheet.href = 'css/public-pages.css';
    document.head.appendChild(publicStylesheet);
}

var pageName = window.location.pathname.split('/').pop() || 'index.html';
var moreMenuMarkup =
    '<li class="dropdown public-more-menu" data-public-navigation>' +
    '<a href="#" aria-haspopup="true" aria-expanded="false">More</a>' +
    '<button class="public-more-toggle" type="button" aria-label="Toggle more pages" aria-expanded="false"><span aria-hidden="true">&#9662;</span></button>' +
    '<ul class="public-submenu">' +
    '<li><a href="administration.html">Administration</a></li>' +
    '<li><a href="admissions.html">Admissions</a></li>' +
    '<li><a href="calendar.html">School Calendar</a></li>' +
    '<li><a href="news.html">News &amp; Announcements</a></li>' +
    '<li><a href="gallery.html">Gallery</a></li>' +
    '<li><a href="library.html">Library</a></li>' +
    '<li><a href="facilities.html">Facilities</a></li>' +
    '<li><a href="downloads.html">Downloads</a></li>' +
    '<li><a href="alumni.html">Alumni</a></li>' +
    '<li><a href="faq.html">FAQs</a></li>' +
    '<li><a href="privacy.html">Privacy &amp; Terms</a></li>' +
    '</ul></li>';

if (!document.querySelector('.public-header')) {
    var headerHost = document.querySelector('[data-public-header]');
    if (headerHost) {
        headerHost.innerHTML =
            '<header class="public-header">' +
            '<div class="public-header-inner">' +
            '<a class="public-brand" href="index.html">Mafinga Secondary School</a>' +
            '<nav class="public-nav" aria-label="Public website navigation">' +
            '<ul class="public-nav-list">' +
            '<li><a href="index.html">Home</a></li>' +
            '<li><a href="about.html">About</a></li>' +
            '<li><a href="service.html">Academics</a></li>' +
            '<li><a href="project.html">Student Life</a></li>' +
            '<li><a href="contact.html">Contact</a></li>' +
            moreMenuMarkup +
            '</ul>' +
            '</nav></div></header>';
    }
}

var footerHost = document.querySelector('[data-public-footer]');
if (footerHost) {
    footerHost.innerHTML =
        '<footer class="public-footer"><div class="public-footer-inner"><div class="public-footer-grid">' +
        '<div><h3>Mafinga Secondary School</h3><p>Quality secondary education, strong character and opportunities for every learner.</p></div>' +
        '<div><h3>Explore</h3><ul>' +
        '<li><a href="administration.html">Administration</a></li>' +
        '<li><a href="admissions.html">Admissions</a></li>' +
        '<li><a href="library.html">Library</a></li>' +
        '<li><a href="facilities.html">Facilities</a></li>' +
        '<li><a href="downloads.html">Downloads</a></li>' +
        '<li><a href="alumni.html">Alumni</a></li>' +
        '</ul></div>' +
        '<div><h3>Contact</h3><p>Mafinga, Iringa, Tanzania<br><a href="tel:0764830663">0764830663</a><br><a href="mailto:info@mafingasecschool">info@mafingasecschool</a></p>' +
        '<p><a href="privacy.html">Privacy &amp; terms</a></p></div>' +
        '</div><div class="public-footer-bottom">&copy; Mafinga Secondary School. All rights reserved.</div></div></footer>';
}

var pageHeaderImages = {
    'administration.html': 'images/Riverside Secondary School Campus.png',
    'admissions.html': 'images/Students Walking in Front of School.png',
    'calendar.html': 'images/Dream Big, Learn Together.png',
    'news.html': 'images/Tanzanian School Life in Four Scenes.png',
    'gallery.html': 'images/Tanzanian School Life in Four Scenes (Edited).png',
    'library.html': 'images/Riverside Secondary School Classroom.png',
    'facilities.html': 'images/Riverside Secondary Science Lab-1.png',
    'downloads.html': 'images/Riverside Secondary Computer Lab-2.png',
    'alumni.html': 'images/Riverside Secondary School Students.png',
    'faq.html': 'images/Tanzanian School Life in Four Scenes (Edited 2).png',
    'privacy.html': 'images/Welcoming Modern School Campus.png'
};
var pageName = window.location.pathname.split('/').pop() || 'index.html';
var pageHeader = document.querySelector('.public-page-header');
if (pageHeader && pageHeaderImages[pageName]) {
    pageHeader.style.setProperty('--public-page-image', 'url("' + pageHeaderImages[pageName] + '")');
    pageHeader.classList.add('has-image');
}

document.querySelectorAll('.main-header .main-menu .navigation, .main-header .mobile-menu .navigation').forEach(function(navigation) {
    if (!navigation.querySelector('[data-public-navigation]')) {
        navigation.insertAdjacentHTML('beforeend', moreMenuMarkup);
    }
});

document.addEventListener('click', function(event) {
    var menuItem = event.target.closest('.public-more-menu');
    var toggleButton = event.target.closest('.public-more-toggle');

    if (toggleButton) {
        event.preventDefault();
        event.stopPropagation();
        var item = toggleButton.closest('.public-more-menu');
        var isOpen = item.classList.toggle('is-open');
        toggleButton.setAttribute('aria-expanded', String(isOpen));
        item.querySelector(':scope > a').setAttribute('aria-expanded', String(isOpen));
        return;
    }

    var menuLink = event.target.closest('a');
    if (menuItem && menuLink && menuLink.parentElement === menuItem) {
        event.preventDefault();
        var open = menuItem.classList.toggle('is-open');
        menuLink.setAttribute('aria-expanded', String(open));
        var toggle = menuItem.querySelector(':scope > .public-more-toggle');
        if (toggle) {
            toggle.setAttribute('aria-expanded', String(open));
        }
        return;
    }

    document.querySelectorAll('.public-more-menu.is-open').forEach(function(item) {
        item.classList.remove('is-open');
        item.querySelector(':scope > a').setAttribute('aria-expanded', 'false');
        var toggle = item.querySelector(':scope > .public-more-toggle');
        if (toggle) {
            toggle.setAttribute('aria-expanded', 'false');
        }
    });
});

document.querySelectorAll('.public-header a[href]').forEach(function(link) {
    if (link.getAttribute('href') === pageName) {
        link.setAttribute('aria-current', 'page');
    }
});
