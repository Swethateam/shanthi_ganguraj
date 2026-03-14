import React, { useRef, useEffect, useState } from "react";
import HTMLFlipBook from "react-pageflip";

export default function Magazine({ onNext }) {

const book = useRef();
const [bookSize,setBookSize] = useState({width:420,height:595});

useEffect(()=>{

const updateSize = ()=>{
const w = window.innerWidth;

if(w < 480){
setBookSize({width:280,height:400});
}
else if(w < 768){
setBookSize({width:340,height:480});
}
else{
setBookSize({width:420,height:595});
}

};

updateSize();
window.addEventListener("resize",updateSize);
return ()=>window.removeEventListener("resize",updateSize);

},[]);


const pages=[

{title:"LOVE MAGAZINE",img:"/image/1.jpeg",quote:"Every love story is beautiful, but ours is my favorite."},
{img:"/image/2nd.png",quote:"In your smile, I see something more beautiful than the stars."},
{img:"/image/3rd.png",quote:"You are my today and all of my tomorrows."},
{img:"/image/4th.png",quote:"With you, every moment feels like home."},
{img:"/image/4.jpeg",quote:"I didn’t choose you. My heart did."},
{img:"/image/5.jpeg",quote:"Love grows stronger with every shared memory."},
{img:"/image/5th.png",quote:"You are the reason my heart smiles."},
{img:"/image/6.jpeg",quote:"Forever doesn’t feel long enough with you."},
{img:"/image/9h.png",quote:"You and I — a perfect story written by fate."},
{img:"/image/9.jpeg",quote:"Every page of my life is better with you in it."},
{img:"/image/7th.png",quote:"Loving you is the most beautiful thing I’ve ever done."},
{final:true},
{blank:true}

];


return(

<div className="container">

<HTMLFlipBook
width={bookSize.width}
height={bookSize.height}
size="fixed"
minWidth={250}
maxWidth={600}
showCover
mobileScrollSupport
ref={book}
className="flipbook"
>

{pages.map((p,i)=>

p.blank ?

<div key={i} className="page blank"></div>

:

p.final ?

<div key={i} className="page final-page">

<div className="final-box">

<img src="/image/gift.png" alt="" className="gift"/>

<h2 className="final-text">
LOVE U Mr. GANGURAJ💖
</h2>

<button className="next-btn" onClick={onNext}>
Next Surprise
</button>

</div>

</div>

:

<div key={i} className="page">

<div className="border-frame">

<div className="page-header">
<span className="tag">LOVE</span>
</div>

{p.title && <h2 className="title">{p.title}</h2>}

<div className="img-frame">
<img src={p.img} alt=""/>
</div>

<p className="quote">{p.quote}</p>

<img src="/image/heart.png" alt="" className="corner-heart left"/>
<img src="/image/heart.png" alt="" className="corner-heart right"/>

</div>

</div>

)}

</HTMLFlipBook>


<style>{`

body{
margin:0;
font-family:"Poppins","Segoe UI",sans-serif;
overflow:hidden;
}

.container{
width:100vw;
height:100vh;
display:flex;
justify-content:center;
align-items:center;

background:linear-gradient(120deg,#ff9a9e,#fbc2eb,#a18cd1);
background-size:400% 400%;
animation:bgMove 12s ease infinite;
overflow:hidden;
}

@keyframes bgMove{
0%{background-position:0% 50%}
50%{background-position:100% 50%}
100%{background-position:0% 50%}
}

.flipbook{
filter:drop-shadow(0 30px 60px rgba(0,0,0,.45));
}

.page{
width:100%;
height:100%;
padding:16px;
box-sizing:border-box;
display:flex;
justify-content:center;
align-items:center;
background:transparent;
}

.blank{
background:transparent;
}

.border-frame{
width:100%;
height:100%;
padding:14px;
border-radius:24px;
background:rgba(255,255,255,0.75);
backdrop-filter:blur(14px);
box-shadow:0 12px 30px rgba(0,0,0,.2);
display:flex;
flex-direction:column;
align-items:center;
text-align:center;
position:relative;
}

.page-header{
width:100%;
display:flex;
justify-content:flex-start;
}

.tag{
background:linear-gradient(135deg,#ff5c8a,#ff2f68);
padding:4px 14px;
border-radius:20px;
font-weight:600;
font-size:11px;
color:white;
}

.title{
margin:6px 0;
font-size:22px;
color:#c2185b;
font-weight:700;
}

.img-frame{
width:92%;
border-radius:18px;
padding:6px;
background:linear-gradient(135deg,#ff758c,#ff7eb3,#ffb199);
margin:8px 0;
}

.img-frame img{
width:100%;
border-radius:14px;
display:block;
}

.quote{
font-style:italic;
color:#7b1e45;
font-size:14px;
padding:6px 8px;
line-height:1.5;
}

.corner-heart{
width:34px;
position:absolute;
opacity:.7;
}

.corner-heart.left{
bottom:8px;
left:10px;
}

.corner-heart.right{
top:8px;
right:10px;
transform:rotate(180deg);
}


/* FINAL PAGE FIX */

.final-page{
background:linear-gradient(160deg,#ffe3ec,#ffd6e6);
display:flex;
justify-content:center;
align-items:center;
}

.final-box{
display:flex;
flex-direction:column;
align-items:center;
justify-content:center;
text-align:center;
padding:20px;
gap:20px;
}

.gift{
width:130px;
animation:float 3s ease-in-out infinite;
}

@keyframes float{
0%,100%{transform:translateY(0)}
50%{transform:translateY(-14px)}
}

.final-text{
font-size:20px;
color:#c2185b;
font-weight:700;
margin:10px 0;
}

.next-btn{
margin-top:10px;
padding:12px 32px;
border:none;
border-radius:30px;
background:linear-gradient(135deg,#ff5c8a,#ff2f68);
color:white;
font-size:15px;
cursor:pointer;
box-shadow:0 10px 22px rgba(255,92,138,.5);
transition:.3s;
}

.next-btn:hover{
transform:translateY(-3px);
box-shadow:0 14px 28px rgba(255,92,138,.6);
}

.stf__block,
.stf__item{
overflow:hidden !important;
background:transparent !important;
}

`}</style>

</div>

)

}