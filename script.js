fetch("data.json")
  .then(res => {
    return res.json();
  })
  .then(data => {
    console.log(data);
    render(data);
  });


function render(content) {
  console.log(content);

  document.title = content.title;
  const heading1 = document.getElementsByTagName("h1")[0];
  heading1.innerText = content.title;

  const header = document.getElementsByTagName("header")[0];

  const paragraph = document.createElement("p");
  paragraph.innerText = content.info;
  paragraph.setAttribute("id", "info");

  header.after(paragraph);

  // const heading2 = document.getElementsByTagName("h2")[0];
  const heroSection = document.getElementById("hero");
  const heroSectionH2 = heroSection.getElementsByTagName("h2")[0];
  heroSectionH2.innerText = content.sectionName;


  // Add images
  const heroImages = document.getElementById("hero-images");
  // const image = document.createElement("img");
  // image.setAttribute("src", content.imageLinks[0]);
  // heroImages.appendChild(image);

  for (let i = 0; i < content.imageLinks.length; i++) {
    const imageSrc = content.imageLinks[i];
    const image = document.createElement("img");
    image.setAttribute("src", imageSrc);
    heroImages.appendChild(image);
  }
}

const lightBg = "rgb(238, 238, 204)";

const body = document.getElementsByTagName("body")[0];
const themeButton = document.getElementById("theme-button");

themeButton.addEventListener("click", function () {
  const currentBodyBg = window.getComputedStyle(body).background;

  if (currentBodyBg.includes(lightBg)) {
    body.style.background = "rgb(177, 177, 177)";
    body.style.color = "#FFF";

    themeButton.innerText = "☀️"
  } else {
    body.style.background = lightBg;
    body.style.color = "#000";

    themeButton.innerText = "🌑"
  }
})

const consoleBtn = document.getElementById("console-button");

const consoleBtnClick = () => {
  console.log("Hello from console", Math.random());
}

consoleBtn.addEventListener("click", consoleBtnClick);