const dataDiv = document.getElementById('data-div');

const baseUrl: string | undefined = dataDiv?.dataset.myVar;

if (dataDiv) {
    console.log(baseUrl);
}
console.log("script active")
const gamesList: Array<string> = [

    "https://transcendent-peony-c6d089.netlify.app/",
    "../spammer/",
    "../mocker/",
    "../draw/",
    "../qr-maker/",
    "../bsod",
    "../pdf/",
    `${baseUrl}/pong`,
    `../bomb_eater/`,
    "../no/",
    `${baseUrl}/RTG/paid.html`,
    `${baseUrl}/AI-harness/`,
    `${baseUrl}/tag/`,
    "../blog/",
    "../fakeNotifs/",
    "../dino/",
    "../whiteboard/",
    "../tierlist",
    `${baseUrl}/ps5-drift-racer`,
    `${baseUrl}/spin-the-wheel`,
    `${baseUrl}/spin-the-wheel/paid.html`

]

const mysteryBtn: HTMLElement | null = document.getElementById("mysteryBtn")

if (mysteryBtn instanceof HTMLElement) {
    mysteryBtn.addEventListener("click", () => {mysteryRedirect(gamesList)});
} else {
    console.error("mysteryBtn not found");
}

function mysteryRedirect(list: Array<string>): void {

    // Get a random choice from list
    const randomIndex: number = Math.floor(Math.random() * gamesList.length);
    const randomChoice: string = gamesList[randomIndex];

    console.info("mysteryRedirect clicked"); // log click

    window.location.href = randomChoice;

}
