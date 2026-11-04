var sign = "Taurus";
var birthMonth = "May";
var birthDay = 3;
var luckynum = 7.77;
var horoscrope = "Your adventurous spirit will lead you to exciting opportunities this week.";
const believesInAstrology = false;

document.getElementById("sign").textContent = sign;


var bday = document.getElementsByClassName("birthday")
bday [0].textContent = "Birthday: " + birthMonth + " " + birthDay;


var lucknum = document.getElementsByClassName("luckyNum")
lucknum [0].textContent = "Lucky Number: " + luckynum;


var paragraphs = document.querySelectorAll("p");


paragraphs[0].textContent = horoscrope;


paragraphs[1].innerHTML = "Do I believe in astrology? <strong>" + believesInAstrology + "</strong>";

var my_mood = 4.5;
var partner1_mood = 4.5;
var partner2_mood = 3.5;


var average_mood = (my_mood + partner1_mood + partner2_mood) / 3;


var mod = document.getElementById("mood")
mod[0].textContent = "Today's mood rating for " + zodiac + ": " + my_mood + " out of 5. The average mood rating of Gemini, Libra, and Leo is: " + average_mood.toFixed(1);


var average_mood = (my_mood + partner1_mood + partner2_mood) / 3;

var zodiacSigns = ["Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo", "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces"];

var mySign = zodiacSigns[1];
var partner1 = zodiacSigns[2];
var partner2 = zodiacSigns[3];

document.getElementById("myZodiac").textContent = "My zodiac sign is: " + mySign;
document.getElementById("partner1Zodiac").textContent = "Arnaldo zodiac sign is: " + partner1Sign;
document.getElementById("partner2Zodiac").textContent = "D'Juan zodiac sign is: " + partner2Sign;

var horoscopes = [
    "Today is a day for new beginnings. Embrace change and seize opportunities.",
    "Your determination will lead to success today. Stay focused on your goals.",
    "Communication is key today. Express yourself clearly and listen to others.",
    "Trust your intuition. It will guide you in making the right decisions.",
    "Your creativity shines today. Use it to inspire and lead others.",
    "Pay attention to the details. Your meticulous work will pay off.",
    "Balance is essential. Find harmony in all aspects of your life.",
    "Embrace transformation. Let go of what no longer serves you.",
    "Adventure awaits. Explore new horizons and expand your horizons.",
    "Hard work leads to success. Keep pushing toward your goals.",
    "Your unique perspective is an asset. Share your ideas with others.",
    "Trust your emotions. They will guide you in making the right choices."
];



var myDescription = horoscopes[7];
var partner1Description = horoscopes[2];
var partner2Description = horoscopes[3];

horoscopes[6] = "Balance is essential. Find harmony in all aspects of your life.";


myDescription = horoscopes[6];

document.getElementById("myHoroscope").textContent = mySign + " Horoscope: " + myDescription;
document.getElementById("partner1Horoscope").textContent = partner1Sign + " Horoscope: " + partner1Description;
document.getElementById("partner2Horoscope").textContent = partner2Sign + " Horoscope: " + partner2Description;


