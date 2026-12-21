// Select all birthday scenes

const scenes = document.querySelectorAll(".scene");

// Starting scene

let currentScene = 0;


// Show first scene

function showScene(index) {

    scenes.forEach((scene) => {
        scene.style.display = "none";
    });

    // Display current scene

    scenes[index].style.display = "flex";

    // Add animation

    scenes[index].animate(
        [
            {
                opacity: 0,
                transform: "translateY(30px)"
            },
            {
                opacity: 1,
                transform: "translateY(0)"
            }
        ],
        {
            duration: 1000,
            fill: "forwards"
        }
    );

}


// Automatically change scenes

function nextScene() {

    if (currentScene < scenes.length - 1) {

        currentScene++;

        showScene(currentScene);

    }

}


// Start invitation

showScene(currentScene);


// Change scene after every 5 seconds

setInterval(nextScene, 5000);