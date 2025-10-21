/**
 * Convert a number to hexadecimal
 * @param {number} num
 * @returns {string}
 */
function convertToHexadecimal(num){
  const letters = "0123456789ABCDEF";
  let hexadecimal = "";
  if(num > 15){
    hexadecimal = convertToHexadecimal(Math.floor(num/16));
    num = num%16;
  }
  hexadecimal += letters[num];
  return hexadecimal;
}

function hslToRgb(hue,saturation,lightness){
  const chroma = (1 - Math.abs(2 * lightness - 1)) * saturation;
  const x = chroma * (1 - Math.abs((hue / 60) % 2 - 1));
  const m = lightness - chroma / 2;

  let r, g, b;

  if (0 <= hue && hue < 60) {
    [r, g, b] = [chroma, x, 0];
  } else if (60 <= hue && hue < 120) {
    [r, g, b] = [x, chroma, 0];
  } else if (120 <= hue && hue < 180) {
    [r, g, b] = [0, chroma, x];
  } else if (180 <= hue && hue < 240) {
    [r, g, b] = [0, x, chroma];
  } else if (240 <= hue && hue < 300) {
    [r, g, b] = [x, 0, chroma];
  } else {
    [r, g, b] = [chroma, 0, x];
  }

  let red = Math.round((r+m)*255);
  let green = Math.round((g+m)*255);
  let blue = Math.round((b+m)*255);

  return [red,green,blue]
}

document.addEventListener("DOMContentLoaded", (e) => {
  const inputHue = document.getElementById("colorHue");
  const inputSaturaion = document.getElementById("colorSaturation");
  const inputLigthness = document.getElementById("colorLightness");
  const colorResult = document.getElementById("colorResult");
  const colorCodeHexadecimal = document.getElementById("colorCodeHexadecimal");
  const colorCodeRGB = document.getElementById("colorCodeRGB");
  const colorCodeHSL = document.getElementById("colorCodeHSL");

  let hue = inputHue.value;
  let saturation = inputSaturaion.value;
  let lightness = inputLigthness.value;

  inputHue.addEventListener("input", (e) => {
    hue = inputHue.value;
    updateColor();
  });

  inputSaturaion.addEventListener("input", (e) => {
    saturation = inputSaturaion.value;
    updateColor();
  });

  inputLigthness.addEventListener("input", (e) => {
    lightness = inputLigthness.value;
    updateColor();
  });

  function updateColor() {
    colorCodeHSL.textContent = `HSL(${hue}º,${saturation}%,${lightness}%)`;

    let colors = hslToRgb(hue,saturation/100,lightness/100);
    
    colorResult.style.backgroundColor = `RGB(${colors[0]},${colors[1]},${colors[2]})`;
    colorResult.style.color = `RGB(${32<=colors[0]?0:255},${32<=colors[1]?0:255},${32<=colors[2]?0:255})`;
    
    colorCodeRGB.textContent = `RGB(${colors[0]},${colors[1]},${colors[2]})`;
    colorCodeHexadecimal.textContent = `#${convertToHexadecimal(colors[0]).length<2? 0 + convertToHexadecimal(colors[0]):convertToHexadecimal(colors[0])}` +
              `${convertToHexadecimal(colors[1]).length<2? 0 + convertToHexadecimal(colors[1]):convertToHexadecimal(colors[1])}` +
              `${convertToHexadecimal(colors[2]).length<2? 0 + convertToHexadecimal(colors[2]):convertToHexadecimal(colors[2])}`;
  }

  updateColor();
});

