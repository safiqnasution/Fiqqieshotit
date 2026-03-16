gsap.registerPlugin(ScrollTrigger);

/* SMOOTH SCROLL */
const lenis = new Lenis();
function raf(time){ lenis.raf(time); requestAnimationFrame(raf); }
requestAnimationFrame(raf);

/* SCROLL ANIMATIONS */
gsap.utils.toArray("section").forEach(section=>{
  gsap.from(section,{opacity:0,y:100,duration:1.2,scrollTrigger:{trigger:section,start:"top 80%"}});
});


/* VIDEO THUMBNAILS HI-RES */


const videoItems = document.querySelectorAll(".video-item");
const verticalVideos = document.querySelectorAll(".vertical-video");

function setThumbnail(element,id){

  const img = new Image();

  img.src = `https://img.youtube.com/vi/${id}/maxresdefault.jpg`;

  img.onload = () =>{
    element.style.backgroundImage = `url(${img.src})`;
  };

  img.onerror = () =>{
    element.style.backgroundImage = `url(https://img.youtube.com/vi/${id}/hqdefault.jpg)`;
  };

}

videoItems.forEach(item=>{
  setThumbnail(item,item.dataset.video);
});

verticalVideos.forEach(item=>{
  setThumbnail(item,item.dataset.video);
});

videoItems.forEach(item=>{
  setThumbnail(item, item.dataset.video);
});

verticalVideos.forEach(item=>{
  setThumbnail(item, item.dataset.video);
});
/* MODAL */
const modal = document.getElementById("videoModal");
const modalVideo = document.getElementById("modalVideo");
const closeModal = document.querySelector(".modal-close");

/* Open Video */
function openVideo(id,isVertical=false){

const isMobile = window.innerWidth <= 768;

modal.classList.add("active");
document.body.style.overflow="hidden";

modalVideo.style.aspectRatio =
(isVertical || isMobile) ? "9/16" : "16/9";

player = new YT.Player('modalVideo',{

videoId:id,

playerVars:{
autoplay:1,
controls:1,
rel:0,
modestbranding:1,
playsinline:1
},

events:{

onReady:function(event){

event.target.playVideo();

/* Desktop verticale video's hoogste kwaliteit */

if(!isMobile && isVertical){

event.target.setPlaybackQuality('hd2160');
event.target.setPlaybackQuality('hd1440');
event.target.setPlaybackQuality('hd1080');

}

}

}

});

}

/* Close Video */
function closeVideo(){

modal.classList.remove("active");

if(player){
player.destroy();
}

document.body.style.overflow="auto";

}

/* Click events */
videoItems.forEach(item => item.addEventListener("click", ()=>openVideo(item.dataset.video,false)));
verticalVideos.forEach(item => item.addEventListener("click", ()=>openVideo(item.dataset.video,true)));
closeModal.addEventListener("click", closeVideo);
modal.addEventListener("click", e => { if(e.target===modal) closeVideo(); });

/* HORIZONTAL SCROLL MOMENTUM */
const horizontalRows = document.querySelectorAll(".video-row, .vertical-row");
horizontalRows.forEach(row=>{
  let isDown=false,startX,scrollLeft;
  row.addEventListener("mousedown", e=>{isDown=true;row.classList.add('dragging');startX=e.pageX-row.offsetLeft;scrollLeft=row.scrollLeft;});
  row.addEventListener("mouseleave", ()=>{isDown=false;row.classList.remove('dragging');});
  row.addEventListener("mouseup", ()=>{isDown=false;row.classList.remove('dragging');});
  row.addEventListener("mousemove", e=>{if(!isDown)return;e.preventDefault();const x=e.pageX-row.offsetLeft;row.scrollLeft=scrollLeft+(startX-x)*1.5;});
  row.addEventListener("touchstart", e=>{startX=e.touches[0].pageX-row.offsetLeft;scrollLeft=row.scrollLeft;});
  row.addEventListener("touchmove", e=>{const x=e.touches[0].pageX-row.offsetLeft;row.scrollLeft=scrollLeft+(startX-x)*1.5;});
});

/* MOBILE ROTATE FULLSCREEN */

function goFullscreen(){

  if(!modal.classList.contains("active")) return;

  if(modalVideo.requestFullscreen){
    modalVideo.requestFullscreen();
  }
  else if(modalVideo.webkitRequestFullscreen){
    modalVideo.webkitRequestFullscreen();
  }
  else if(modalVideo.msRequestFullscreen){
    modalVideo.msRequestFullscreen();
  }

}

window.addEventListener("orientationchange",()=>{

  setTimeout(()=>{

    if(window.innerWidth > window.innerHeight){
      goFullscreen();
    }

    else{
      if(document.fullscreenElement){
        document.exitFullscreen();
      }
    }

  },300);

});

/* HORIZONTAL DRAG SCROLL */

const rows = document.querySelectorAll(".video-row,.vertical-row");

rows.forEach(row=>{

let isDown=false;
let startX;
let scrollLeft;

row.addEventListener("mousedown",(e)=>{
  isDown=true;
  startX=e.pageX-row.offsetLeft;
  scrollLeft=row.scrollLeft;
});

window.addEventListener("mouseup",()=>{
  isDown=false;
});

row.addEventListener("mousemove",(e)=>{
  if(!isDown) return;

  e.preventDefault();

  const x=e.pageX-row.offsetLeft;

  const walk=(x-startX)*-1.5;

  row.scrollLeft=scrollLeft+walk;

});

});

let player;