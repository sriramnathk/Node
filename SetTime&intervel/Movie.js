console.log(" Movie Making Process Started for 'Jailer 2'...");

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function makeMovie() {
  await delay(1000);
  console.log("Step 1: Script locked by Nelson!");
  console.log(" Dialogue: 'Venum na naan jail la irundha kooda nadikkaren!' 💥");

  await delay(1000);
  console.log("Step 2: Superstar Rajinikanth joins the set!");
  console.log(" Dialogue: 'Idhu thaan real mass entry da!' 😎");

  await delay(1000);
  console.log("Step 3: Shooting begins across Chennai & Hyderabad!");
  console.log(" Dialogue: 'Naan than jailer... justice na naan thaan!' ⚔️");

  await delay(1000);
  console.log("Step 4: Music maestro Anirudh drops the BGM!");
  console.log(" Dialogue: 'Thalaivar beat vandha, theatre la boom da!' 🔊");

  await delay(1000);
  console.log("Step 5: Trailer released, fans go crazy!");
  console.log(" Dialogue: 'Superstar oda style ku copy illa!' ✨");

  await delay(1000);
  console.log("Step 6: Movie released worldwide!");
  console.log(" Dialogue: 'One man... one style... JAILER 2!' 💣");

  await promoteMovie();
}

async function promoteMovie() {
  for (let i = 1; i <= 3; i++) {
    await delay(2000);
    console.log(` Promotion round ${i}: Rajini fever all over the world!`);
    console.log(" Dialogue: 'Superstar oda charisma ku limit illa!' 🌍");
  }

  console.log("Promotions completed. Jailer 2 becomes a Mega Blockbuster!");
  console.log(" Dialogue: 'Thalaivar never ages, only levels up!' 🚀");
}

makeMovie();
