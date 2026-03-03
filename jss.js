
let container={
     btn:"Read More",
    title: "Card 1",
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
    text: "Mountains are large landforms that rise above the surrounding land. They offer beautiful views, fresh air, and are popular for trekking and adventure.",
    image1:"https://images.unsplash.com/photo-1441974231531-c6227db76b6e",
    title1: "Card 2",
    image2:"https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
    title2:"Card 2"


};
document.getElementById("conImg").src=container.image;
document.getElementById("conText").innerHTML=container.text;
document.getElementById("conTitle").innerHTML=container.title;
document.getElementById("conImg1").src=container.image1;
document.getElementById("conTitle1").innerHTML=container.title1;
document.getElementById("conText1").innerHTML=container.text;
document.getElementById("conImg2").src=container.image2;
document.getElementById("conTitle2").innerHTML=container.title2;
document.getElementById("conText2").innerHTML=container.text;
