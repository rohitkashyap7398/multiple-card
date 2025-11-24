const users = [
  {
    fullName: "Emma Johnson",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    profession: "UI/UX Designer",
    description:
      "Creative designer with a strong passion for crafting beautiful user experiences.",
    tags: ["Design", "Figma", "UI", "UX"]
  },
  {
    fullName: "Michael Brown",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    profession: "Frontend Developer",
    description:
      "Skilled in building responsive and interactive web applications using modern technologies.",
    tags: ["JavaScript", "React", "CSS", "Frontend"]
  },
  {
    fullName: "Sophia Martinez",
    image: "https://randomuser.me/api/portraits/women/68.jpg",
    profession: "Content Creator",
    description:
      "Storyteller focused on creating engaging visuals and compelling digital content.",
    tags: ["Content", "Editing", "Social Media", "Branding"]
  },
 
  {
    fullName: "Ava Patel",
    image: "https://randomuser.me/api/portraits/women/12.jpg",
    profession: "Digital Marketer",
    description:
      "Expert in SEO, ads management, and brand growth using modern marketing strategies.",
    tags: ["SEO", "Marketing", "Ads", "Analytics"]
  }
];

var sum = ''
users.forEach(function(elem){
    sum = sum + `<div class="card">
       <img src="${elem.image}" alt=""> 
         <h3>${elem.fullName}</h3>
         <h4>Web Developer</h4>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, quod.</p>
    </div>
    `
})



 var main = document.querySelector('main').innerHTML = sum
 