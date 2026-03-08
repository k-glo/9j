
const linksData = [
{title:"YouTube",url:"https://youtube.com"},
{title:"Discord",url:"https://discord.com"},
{title:"Twitter",url:"https://twitter.com"},
{title:"Twitch",url:"https://twitch.tv"},
{title:"Website",url:"https://example.com"}
]

const linksContainer=document.getElementById("links")

linksData.forEach(l=>{
let a=document.createElement("a")
a.href=l.url
a.innerText=l.title
a.className="link"
a.target="_blank"
linksContainer.appendChild(a)
})

function incrementViews(){
let views=localStorage.getItem("qyra_views")
if(!views){views=0}
views++
localStorage.setItem("qyra_views",views)
document.getElementById("views").innerText="Profile Views: "+views
}

incrementViews()

async function loadProfile(){

const username=document.getElementById("usernameInput").value
if(!username){alert("Enter username");return}

const userRes=await fetch("https://users.roblox.com/v1/usernames/users",{
method:"POST",
headers:{"Content-Type":"application/json"},
body:JSON.stringify({usernames:[username],excludeBannedUsers:true})
})

const userData=await userRes.json()
if(!userData.data.length){alert("User not found");return}

const user=userData.data[0]
const userId=user.id

document.getElementById("username").innerText=user.name

const avatarRes=await fetch(`https://thumbnails.roblox.com/v1/users/avatar-headshot?userIds=${userId}&size=420x420&format=Png`)
const avatarData=await avatarRes.json()
document.getElementById("avatar").src=avatarData.data[0].imageUrl

const followersRes=await fetch(`https://friends.roblox.com/v1/users/${userId}/followers/count`)
const followersData=await followersRes.json()
document.getElementById("followers").innerText="Followers: "+followersData.count

const followingRes=await fetch(`https://friends.roblox.com/v1/users/${userId}/followings/count`)
const followingData=await followingRes.json()
document.getElementById("following").innerText="Following: "+followingData.count

const createdRes=await fetch(`https://users.roblox.com/v1/users/${userId}`)
const createdData=await createdRes.json()
document.getElementById("created").innerText="Join Date: "+createdData.created.slice(0,10)

}

function toggleTheme(){
document.body.classList.toggle("light")
}

function toggleMusic(){
const m=document.getElementById("music")
if(m.paused){m.play()}else{m.pause()}
}
