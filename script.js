// CAREERS AND IMAGES
const careers = [
  ["software","Software Developer","https://images.unsplash.com/photo-1581091215364-5f7ff01f0de0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400"],
  ["data","Data Analyst","https://images.unsplash.com/photo-1600077081939-f95f892ebd7c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400"],
  ["design","Graphic Designer","https://images.unsplash.com/photo-1518770660439-4636190af475?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400"],
  ["marketing","Digital Marketer","https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400"],
  ["network","Network Engineer","https://images.unsplash.com/photo-1581092795362-8e87f3f1f79f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400"],
  ["ai","AI / ML Engineer","https://images.unsplash.com/photo-1581091870624-7c05f1b1cfa8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400"],
  ["cyber","Cybersecurity Expert","https://images.unsplash.com/photo-1605902711622-cfb43c443fbe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400"],
  ["cloud","Cloud Engineer","https://images.unsplash.com/photo-1600195077075-0f47e64e3c77?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400"],
  ["web","Web Designer","https://images.unsplash.com/photo-1498050108023-c5249f4df085?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400"],
  ["game","Game Developer","https://images.unsplash.com/photo-1590608897129-79e5b0cfc9d6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400"],
  ["mobile","Mobile App Developer","https://images.unsplash.com/photo-1593642532973-d31b6557fa68?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400"],
  ["video","Video Editor","https://images.unsplash.com/photo-1504384308090-c894fdcc538d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400"],
  ["animate","3D Animator","https://images.unsplash.com/photo-1581091012184-0c0425d8bfc4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400"],
  ["business","Business Analyst","https://images.unsplash.com/photo-1556157382-97eda2d62296?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400"],
  ["ethical","Ethical Hacker","https://images.unsplash.com/photo-1611078483817-88cf9df0ef2f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400"]
];

const careerCourses = {
  software:[
    {name:"HTML & CSS", desc:"Learn structure & styling of web pages.", master:"Build sample web pages daily.", level:"Beginner", duration:"2 weeks"},
    {name:"JavaScript", desc:"Add interactivity and dynamic content.", master:"Build small projects & exercises.", level:"Beginner", duration:"3 weeks"},
    {name:"React", desc:"Front-end framework for modern apps.", master:"Follow tutorials & build apps.", level:"Intermediate", duration:"4 weeks"},
    {name:"Node.js", desc:"Back-end JavaScript runtime.", master:"Build REST APIs.", level:"Intermediate", duration:"3 weeks"},
    {name:"SQL & Databases", desc:"Store & manage data efficiently.", master:"Practice queries and database projects.", level:"Intermediate", duration:"3 weeks"},
    {name:"Algorithms & Data Structures", desc:"Foundational programming concepts.", master:"Solve coding problems daily.", level:"Advanced", duration:"5 weeks"}
  ],
  data:[
    {name:"Statistics", desc:"Learn probability, distributions & inference.", master:"Solve problems & analyze datasets.", level:"Beginner", duration:"2 weeks"},
    {name:"Excel & SQL", desc:"Data management & analysis.", master:"Practice spreadsheets & queries.", level:"Beginner", duration:"3 weeks"},
    {name:"Python (Pandas, NumPy)", desc:"Data handling & manipulation.", master:"Analyze datasets & projects.", level:"Intermediate", duration:"3 weeks"},
    {name:"Data Visualization", desc:"Create charts using Tableau/PowerBI.", master:"Build dashboards.", level:"Intermediate", duration:"4 weeks"},
    {name:"Machine Learning Basics", desc:"Introduction to predictive modeling.", master:"Implement ML models on datasets.", level:"Intermediate", duration:"5 weeks"}
  ],
  design:[
    {name:"Photoshop", desc:"Image editing & graphics.", master:"Practice editing images & mockups.", level:"Beginner", duration:"2 weeks"},
    {name:"Illustrator", desc:"Vector graphics & design.", master:"Create logos & illustrations.", level:"Intermediate", duration:"3 weeks"},
    {name:"Canva", desc:"Quick graphics & social media posts.", master:"Practice making graphics for social media.", level:"Beginner", duration:"1 week"},
    {name:"UI/UX Design", desc:"Design user interfaces & experiences.", master:"Design apps/websites mockups.", level:"Intermediate", duration:"4 weeks"},
    {name:"Figma", desc:"Collaborative design tool.", master:"Practice prototyping and UI flows.", level:"Intermediate", duration:"3 weeks"},
    {name:"Branding & Typography", desc:"Design visually consistent brands.", master:"Create brand kits & posters.", level:"Intermediate", duration:"2 weeks"}
  ],
  marketing:[
    {name:"SEO & SEM", desc:"Optimize websites for search engines.", master:"Apply strategies on websites.", level:"Beginner", duration:"2 weeks"},
    {name:"Google Analytics", desc:"Analyze website traffic.", master:"Monitor live websites.", level:"Intermediate", duration:"2 weeks"},
    {name:"Social Media Marketing", desc:"Promote products via social platforms.", master:"Run campaigns.", level:"Intermediate", duration:"3 weeks"},
    {name:"Copywriting", desc:"Write persuasive content.", master:"Practice writing blogs & ads.", level:"Beginner", duration:"2 weeks"},
    {name:"Email Marketing", desc:"Engage users via email campaigns.", master:"Design campaigns & A/B testing.", level:"Intermediate", duration:"2 weeks"},
    {name:"Facebook & Google Ads", desc:"Paid advertising strategies.", master:"Run small ad campaigns.", level:"Intermediate", duration:"3 weeks"}
  ],
  network:[
    {name:"Networking Fundamentals", desc:"Learn networking basics.", master:"Set up home networks.", level:"Beginner", duration:"2 weeks"},
    {name:"Cisco CCNA", desc:"Networking certification.", master:"Follow CCNA labs.", level:"Intermediate", duration:"4 weeks"},
    {name:"Firewall & Cybersecurity", desc:"Protect networks & systems.", master:"Practice securing networks.", level:"Intermediate", duration:"3 weeks"},
    {name:"Linux Basics", desc:"Command line & server basics.", master:"Work on Linux server environments.", level:"Beginner", duration:"3 weeks"},
    {name:"Cloud (AWS/Azure)", desc:"Cloud computing platforms.", master:"Deploy apps on cloud.", level:"Intermediate", duration:"4 weeks"}
  ],
  ai:[
    {name:"Python Programming", desc:"Python fundamentals for AI.", master:"Solve coding exercises & projects.", level:"Beginner", duration:"3 weeks"},
    {name:"Linear Algebra & Calculus", desc:"Mathematical foundations.", master:"Solve practice problems.", level:"Intermediate", duration:"3 weeks"},
    {name:"Machine Learning", desc:"Supervised & unsupervised learning.", master:"Implement ML models.", level:"Intermediate", duration:"5 weeks"},
    {name:"Deep Learning", desc:"Neural networks & frameworks.", master:"Build neural network projects.", level:"Advanced", duration:"5 weeks"},
    {name:"NLP & Computer Vision", desc:"Text & image analysis.", master:"Build small projects.", level:"Advanced", duration:"5 weeks"}
  ],
  cyber:[
    {name:"Networking Basics", desc:"Networking for cybersecurity.", master:"Practice networking labs.", level:"Beginner", duration:"2 weeks"},
    {name:"Ethical Hacking", desc:"Learn penetration testing.", master:"Simulate attacks on test systems.", level:"Intermediate", duration:"4 weeks"},
    {name:"Cryptography", desc:"Encryption & security.", master:"Implement secure algorithms.", level:"Intermediate", duration:"3 weeks"},
    {name:"Security Tools", desc:"Wireshark, Kali Linux, Metasploit.", master:"Practice tools on labs.", level:"Intermediate", duration:"4 weeks"},
    {name:"Cybersecurity Certification Prep", desc:"CEH, CompTIA Security+", master:"Follow study guides & labs.", level:"Advanced", duration:"5 weeks"}
  ],
  cloud:[
    {name:"Cloud Concepts", desc:"Basics of cloud computing.", master:"Learn cloud services overview.", level:"Beginner", duration:"2 weeks"},
    {name:"AWS Fundamentals", desc:"Amazon Web Services overview.", master:"Deploy apps on AWS.", level:"Intermediate", duration:"3 weeks"},
    {name:"Azure Fundamentals", desc:"Microsoft Azure overview.", master:"Deploy apps on Azure.", level:"Intermediate", duration:"3 weeks"},
    {name:"DevOps Basics", desc:"CI/CD pipelines & deployment.", master:"Practice deployment projects.", level:"Intermediate", duration:"4 weeks"},
    {name:"Cloud Security", desc:"Secure cloud infrastructures.", master:"Apply security best practices.", level:"Advanced", duration:"4 weeks"}
  ],
  web:[
    {name:"HTML & CSS", desc:"Structure and styling for websites.", master:"Build multiple websites.", level:"Beginner", duration:"2 weeks"},
    {name:"Responsive Design", desc:"Make websites mobile-friendly.", master:"Test websites on devices.", level:"Intermediate", duration:"2 weeks"},
    {name:"JavaScript", desc:"Dynamic web pages.", master:"Create interactive projects.", level:"Intermediate", duration:"3 weeks"},
    {name:"UI/UX Design", desc:"Design attractive interfaces.", master:"Design wireframes and mockups.", level:"Intermediate", duration:"3 weeks"},
    {name:"Figma", desc:"Design prototyping.", master:"Create clickable prototypes.", level:"Intermediate", duration:"2 weeks"}
  ],
  game:[
    {name:"C++ Programming", desc:"Core game programming language.", master:"Build mini-games.", level:"Intermediate", duration:"4 weeks"},
    {name:"Unity Engine", desc:"Game development platform.", master:"Create 2D/3D games.", level:"Intermediate", duration:"5 weeks"},
    {name:"3D Modeling", desc:"Create characters & objects.", master:"Use Blender/Maya software.", level:"Intermediate", duration:"4 weeks"},
    {name:"Game Design", desc:"Level design & mechanics.", master:"Plan and design games.", level:"Intermediate", duration:"3 weeks"},
    {name:"VR/AR Basics", desc:"Virtual & Augmented reality games.", master:"Build small VR projects.", level:"Advanced", duration:"5 weeks"}
  ],
  mobile:[
    {name:"Java / Kotlin", desc:"Android app programming.", master:"Build Android apps.", level:"Intermediate", duration:"4 weeks"},
    {name:"Swift", desc:"iOS app development.", master:"Build iOS apps.", level:"Intermediate", duration:"4 weeks"},
    {name:"React Native", desc:"Cross-platform mobile apps.", master:"Build apps with React Native.", level:"Intermediate", duration:"3 weeks"},
    {name:"UI/UX Design", desc:"App design & user experience.", master:"Design wireframes and mockups.", level:"Intermediate", duration:"2 weeks"},
    {name:"Mobile Backend", desc:"Server-side for apps.", master:"Connect apps to APIs.", level:"Intermediate", duration:"3 weeks"}
  ],
  video:[
    {name:"Adobe Premiere Pro", desc:"Video editing software.", master:"Edit videos regularly.", level:"Beginner", duration:"2 weeks"},
    {name:"Adobe After Effects", desc:"Motion graphics & VFX.", master:"Create animation projects.", level:"Intermediate", duration:"3 weeks"},
    {name:"Color Grading", desc:"Enhance video color.", master:"Apply grading in projects.", level:"Intermediate", duration:"2 weeks"},
    {name:"Storyboarding", desc:"Plan video sequences.", master:"Sketch storyboards for videos.", level:"Beginner", duration:"1 week"},
    {name:"Audio Editing", desc:"Mix and edit audio.", master:"Practice audio mixing.", level:"Intermediate", duration:"2 weeks"}
  ],
  animate:[
    {name:"Blender", desc:"3D modeling & animation software.", master:"Create 3D characters.", level:"Intermediate", duration:"3 weeks"},
    {name:"Maya", desc:"Professional animation software.", master:"Build animation projects.", level:"Advanced", duration:"4 weeks"},
    {name:"Character Design", desc:"Design 3D/2D characters.", master:"Practice drawing & modeling.", level:"Intermediate", duration:"3 weeks"},
    {name:"Rigging & Animation", desc:"Animate characters.", master:"Animate characters in projects.", level:"Advanced", duration:"4 weeks"},
    {name:"Visual Effects", desc:"Special effects & simulations.", master:"Apply VFX to projects.", level:"Advanced", duration:"3 weeks"}
  ],
  business:[
    {name:"Excel & Data Analysis", desc:"Analyze business data.", master:"Practice Excel on real datasets.", level:"Beginner", duration:"2 weeks"},
    {name:"Business Strategy", desc:"Plan & execute strategies.", master:"Study case studies.", level:"Intermediate", duration:"3 weeks"},
    {name:"Finance Basics", desc:"Understand financial statements.", master:"Analyze company financials.", level:"Intermediate", duration:"3 weeks"},
    {name:"Market Research", desc:"Understand market & trends.", master:"Conduct surveys & research.", level:"Intermediate", duration:"3 weeks"},
    {name:"Presentation Skills", desc:"Communicate effectively.", master:"Practice business presentations.", level:"Beginner", duration:"2 weeks"}
  ],
  ethical:[
    {name:"Ethical Hacking", desc:"Penetration testing & security.", master:"Practice labs & simulations.", level:"Intermediate", duration:"4 weeks"},
    {name:"Network Security", desc:"Protect networks from attacks.", master:"Simulate attacks & defenses.", level:"Intermediate", duration:"3 weeks"},
    {name:"Cryptography", desc:"Learn encryption methods.", master:"Implement secure algorithms.", level:"Intermediate", duration:"3 weeks"},
    {name:"Web Security", desc:"Secure web applications.", master:"Test web apps for vulnerabilities.", level:"Intermediate", duration:"3 weeks"},
    {name:"Cybersecurity Tools", desc:"Wireshark, Kali, Metasploit.", master:"Practice using tools.", level:"Advanced", duration:"4 weeks"}
  ]
};


// RENDER CAREER CARDS
const cardBox = document.getElementById("careerCards");
careers.forEach(([id,title,img])=>{
  cardBox.innerHTML += `
    <div class="career-card" onclick="openCareer('${id}')">
      <img src="${img}">
      <div class="overlay"></div>
      <h3>${title}</h3>
    </div>
  `;
});

// MODAL FUNCTIONS
function openCareer(id){
  document.getElementById("careerModal").style.display="flex";
  const career = careers.find(c=>c[0]==id);
  document.getElementById("careerTitle").innerText = career[1];
  document.getElementById("careerDescription").innerText = "Click on a course to see details and mastery tips.";

  let html = "";
  if(careerCourses[id]){
    careerCourses[id].forEach((course,index)=>{
      html += `
        <div class="course-card" onclick="toggleDetails('${id}-${index}')">
          <h4>${course.name}</h4>
          <p>${course.level} | ${course.duration}</p>
          <div class="course-details" id="details-${id}-${index}">
            <p>${course.desc}</p>
            <em>How to Master: ${course.master}</em>
          </div>
        </div>
      `;
    });
  } else {
    html = "<p>Course details coming soon!</p>";
  }
  document.getElementById("modalCourses").innerHTML = html;
}

function toggleDetails(id){
  const el = document.getElementById(`details-${id}`);
  el.style.display = el.style.display==="block" ? "none" : "block";
}

function closeModal(){
  document.getElementById("careerModal").style.display="none";
}

window.onclick = e => { if(e.target == document.getElementById("careerModal")) closeModal(); }
