
//constructor for poster object 
function poster(name, imageUrl, description) {
    this.name = name;
    this.imageUrl = imageUrl;
    this.description = description;

    this.describe = function() {
        return this.description;
    }
}

//making three posters 
var east_of_eden = new poster(
    "East of Eden", 
    "images/eastofeden.jpg", 
    "The 2026 Netflix miniseries East of Eden is a seven-episode adaptation of John Steinbeck's 1952 novel. Set across generations from the post-Civil War era into the 20th century, it follows the Trask family in California's Salinas Valley as they grapple with rivalry, trauma, and the biblical echoes of Cain and Abel.");

var brothers = new poster(
    "The Brothers", 
    "images/brothershow.jpg", 
    "A show that follows Matthew McConaughey and Woody Harrelson playing fictionalized versions of themselves as their decades-long friendship is upended by a family secret suggesting they may actually be biological half-brothers ");

var lanters = new poster(
    "Lanterns", 
    "images/lanternshow.jpg", 
    "Lanterns follows veteran Green Lantern Hal Jordan and rookie recruit John Stewart across two interconnected timelines as a small-town investigation in Rushville, Nebraska, escalates into a personal murder mystery and cosmic conspiracy. ");

// Creates the front and back of each poster card
function createCard(show) {
    return `
        <div class="tv-card" tabindex="0">

            <div class="tv-card-front">
                <img src="${show.imageUrl}" alt="${show.name}">
            </div>

            <div class="tv-card-back">
                <p>${show.describe()}</p>
            </div>

        </div>
    `;
}

// accesses the container from the homepage
var container = document.getElementById("poster-container");

//displays posters on htmlwebpage
container.innerHTML = createCard(east_of_eden)
                    + createCard(brothers)
                    + createCard(lanters);