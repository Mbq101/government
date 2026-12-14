function navOver(imgTag) {
    var theImage = imgTag;
    if (theImage.src.indexOf("_off.") != -1) {
        theImage.src = theImage.src.replace("_off.", "_on.");
    }
    else {
        theImage.src = theImage.src.replace("_on.", "_off.");
    }
}

$(function () {
    //cufon
    Cufon.replace('.headingPresident, .pofNauru, .wysheading', { textShadow: '0px 1px 1px #fff' });
    Cufon.replace('.lnkButton, .prevNext a, .prevNext span', { hover: 'color:#dbad11;' });
    Cufon.replace('h2, .boxHeading, .boxHeading19', { hover: 'color:#526498;' });
    Cufon.replace('h3.rightTitle', { textShadow: '1px 1px rgba(0, 0, 0, 0.4)' });
    Cufon.replace('.topImg%20h2%2c%20.caption%20h2%2c%20.caption%20p.desc%2c%20.footer%20.footerLinks%20.ttlFLinks.html');
    Cufon.now();
});