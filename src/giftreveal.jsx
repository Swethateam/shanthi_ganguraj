import React, { useState } from "react";

export default function GiftReveal({ onNext }) {

const [flip,setFlip] = useState([false,false,false,false]);
const [text,setText] = useState(["","","",""]);

const handleReveal = (index) => {

if(text[index].toLowerCase() === "i love u"){

const newFlip=[...flip];
newFlip[index]=true;
setFlip(newFlip);

}else{
alert("Type I LOVE U ❤️");
}

};

const handleChange=(index,value)=>{

const newText=[...text];
newText[index]=value;
setText(newText);

};

const allOpened = flip.every(v => v === true);

return(

<div style={styles.container}>

<h1 style={styles.title}>🎁 Your Secret Gifts 🎁</h1>

<div style={styles.row}>

{[0,1,2,3].map((i)=>(

<div key={i} style={styles.card}>

<div style={{
...styles.cardInner,
transform: flip[i] ? "rotateY(180deg)" : "rotateY(0deg)"
}}>

{/* FRONT */}

<div style={styles.front}>

<img
src="/image/iphone-12-emojis.gif"
alt="gift animation"
style={styles.gif}
/>

<p style={styles.text}>
Say <b>I LOVE U</b> to open your gift 💝
</p>

<input
type="text"
placeholder="I LOVE U"
value={text[i]}
onChange={(e)=>handleChange(i,e.target.value)}
style={styles.input}
/>

<button
onClick={()=>handleReveal(i)}
style={styles.button}
>
Reveal 🎁
</button>

</div>

{/* BACK */}

<div style={styles.back}>

<img
src={`/image/gift${i+1}.png`}
alt="gift"
style={styles.image}
/>

</div>

</div>

</div>

))}

</div>

{allOpened && (

<button style={styles.nextButton} onClick={onNext}>
SUPRICE 💌
</button>

)}

</div>

)

}

const styles={

container:{
minHeight:"100vh",
background:"url('/image/BGGIFT.png') center/cover no-repeat",
display:"flex",
flexDirection:"column",
alignItems:"center",
paddingTop:"80px"
},

title:{
fontSize:"38px",
color:"#fff",
marginBottom:"70px",
textShadow:"0 6px 25px rgba(0,0,0,0.6)"
},

row:{
display:"flex",
justifyContent:"center",
alignItems:"center",
gap:"50px",
flexWrap:"wrap",
width:"90%",
marginTop:"70px"   // moves cards slightly down
},

card:{
width:"220px",
height:"300px",
perspective:"1200px"
},

cardInner:{
width:"100%",
height:"100%",
position:"relative",
transition:"1s",
transformStyle:"preserve-3d"
},

front:{
position:"absolute",
width:"100%",
height:"100%",
background:"rgba(255,255,255,0.15)",
backdropFilter:"blur(12px)",
borderRadius:"20px",
display:"flex",
flexDirection:"column",
alignItems:"center",
justifyContent:"center",
padding:"18px",
backfaceVisibility:"hidden",
border:"1px solid rgba(255,255,255,0.4)",
boxShadow:"0 12px 35px rgba(0,0,0,0.3)"
},

back:{
position:"absolute",
width:"100%",
height:"100%",
background:"rgba(255,255,255,0.2)",
backdropFilter:"blur(12px)",
borderRadius:"20px",
transform:"rotateY(180deg)",
backfaceVisibility:"hidden",
display:"flex",
alignItems:"center",
justifyContent:"center",
overflow:"hidden"
},

gif:{
width:"90px",
marginBottom:"12px"
},

text:{
color:"#fff",
fontSize:"14px",
textAlign:"center"
},

input:{
marginTop:"10px",
padding:"8px",
width:"90%",
borderRadius:"8px",
border:"none"
},

button:{
marginTop:"12px",
padding:"8px 20px",
border:"none",
borderRadius:"20px",
background:"#ff4d88",
color:"#fff",
fontWeight:"bold",
cursor:"pointer"
},

image:{
width:"100%",
height:"100%",
objectFit:"cover"
},

nextButton:{
marginTop:"80px",
padding:"14px 40px",
fontSize:"18px",
border:"none",
borderRadius:"40px",
background:"#ff4d88",
color:"#fff",
cursor:"pointer",
boxShadow:"0 15px 40px rgba(0,0,0,0.4)"
}

};