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

document.addEventListener("DOMContentLoaded", (e) => {
  const inputRed = document.getElementById("colorRed");
  const inputGreen = document.getElementById("colorGreen");
  const inputBlue = document.getElementById("colorBlue");
  const colorResult = document.getElementById("colorResult");
  const colorCodeHexadecimal = document.getElementById("colorCodeHexadecimal");
  const colorCodeRGB = document.getElementById("colorCodeRGB");
  const colorCodeHSL = document.getElementById("colorCodeHSL");

  let red = inputRed.value;
  let green = inputGreen.value;
  let blue = inputBlue.value;

  inputRed.addEventListener("input", (e) => {
    red = inputRed.value;
    updateColor();
  });

  inputGreen.addEventListener("input", (e) => {
    green = inputGreen.value;
    updateColor();
  });

  inputBlue.addEventListener("input", (e) => {
    blue = inputBlue.value;
    updateColor();
  });

  function updateColor() {
    colorResult.style.backgroundColor = `RGB(${red},${green},${blue})`;
    colorResult.style.color = `RGB(${32<=red?0:255},${32<=green?0:255},${32<=blue?0:255})`;
    colorCodeRGB.textContent = `RGB(${red},${green},${blue})`;
    colorCodeHexadecimal.textContent = `#${convertToHexadecimal(red).length<2? 0 + convertToHexadecimal(red):convertToHexadecimal(red)}` +
              `${convertToHexadecimal(green).length<2? 0 + convertToHexadecimal(green):convertToHexadecimal(green)}` +
              `${convertToHexadecimal(blue).length<2? 0 + convertToHexadecimal(blue):convertToHexadecimal(blue)}`;


    let r = red/255;
    let g = green/255;
    let b = blue/255;
    let min = Math.min(r,g,b);

    let max = Math.max(r,g,b);

    let delta = (max-min);

    let lightness = ((max+min)/2);
    
    let saturation = 0;
    let hue = 0;
    if((min-max)!=0){
      saturation = delta / (1 - Math.abs(2 * lightness -1));
      
      if(max == r){
        hue = ((g - b) / delta) % 6;
      }else if(max == g){
        hue = (b - r) / delta + 2;
      }else if(max = b){
        hue = (r - g) / delta + 4;
      }
      hue = hue * 60;
      hue = hue<0 ? hue+360 : hue
    }
    
    colorCodeHSL.textContent = `HSL(${Math.round(hue)}º,${Math.round(saturation*100)}%,${Math.round(lightness*100)}%)`;
  }

  updateColor();
});

