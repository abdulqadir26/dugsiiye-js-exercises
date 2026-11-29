// function changeImage() {
//     const img = document.querySelector('#Image');
//     img.setAttribute('src' , 'https://images.pexels.com/photos/36496927/pexels-photo-36496927.jpeg')
//     // const url = prompt("Enter The Link Of Your Image");
//     // img.setAttribute('src', url);

//     img.style.border = '12px solid #0f023d';
//     img.style.padding = '10px';
//     img.style.background = '#f77307';
// }

// // LIGHT MODE
// function setLighMode() {
//     document.body.style.backgroundColor = "white";
//     document.body.style.color = "#0a033e";
// }


// // DARK MODE
// function setDarkMode() {
//     document.body.style.backgroundColor = "black";
//     document.body.style.color = "white";
// }

function changeImage() {

    // 1. Ask for image URL
    const img = document.querySelector('#Image');
    const imageUrl = prompt("Enter the new image URL:");

    // 2. Ask for border color
    const borderColor = prompt("Enter border color:");

    // 3. Ask for image width
    const width = prompt("Enter image width in pixels:");

    // 4. Ask for image height
    const height = prompt("Enter image height in pixels:");

    // 5. Ask for border radius
    const borderRadius = prompt("Enter border radius in pixels:");

    // Apply image URL
    img.setAttribute('src', imageUrl);

    // Apply styles
    img.style.border = `5px solid ${borderColor}`;
    img.style.width = `${width}px`;
    img.style.height = `${height}px`;
    img.style.borderRadius = `${borderRadius}px`;
}