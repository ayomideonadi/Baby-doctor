const userProfileData = {
  name: "Baby Doctor",
  location: "Remote",
  bio: '" Crypto trader and Financial analyst."',
  avatar: "./assets/images/baby doctor.jpeg",
  links: [
    { label: "Instagram", url: "https://instagram.com/iambabydoctor___" },
    { label: "Telegram", url: "https://t.me/Babyydoctor" },
    { label: "LinkedIn", url: "https://linkedin.com/in/ayomiposi-bello-a4338b232" },
    { label: "X", url: "https://x.com/Baby_doctor14" },
  ]
};
document.getElementById("avatar").src=userProfileData.avatar;
document.getElementById("name").innerHTML=userProfileData.name;
document.getElementById("location").innerHTML=userProfileData.location;
document.getElementById ("bio").innerHTML=userProfileData.bio;
document.getElementById("instagram").href = userProfileData.links[0].url;
document.getElementById("telegram").href=userProfileData.links[1].url;
document.getElementById("linkedin").href=userProfileData.links[2].url;
document.getElementById("twitter").href=userProfileData.links[3].url;