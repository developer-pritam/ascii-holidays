                                 ;
                               /*o*/
                              let/**/
                            code/*oo*/=
                           document/**/.
                         currentScript/**/
                        . text.split("\n").
                      filter(row=>row.trim())
                     , canvas= document. body.
                   appendChild(/*oooo*/document.
                  createElement ("canvas") ),pen=
                canvas .getContext("2d") ,W=canvas.
                         width=960/*o*/,H=
                       canvas .height =1100,
                      frame=time=>{let s=time
                    / 1000,up= (s-0.8) *9,name=
                   decodeURI(location.hash.slice
                 (1))||"you"/*ooo*/;pen.fillStyle=
                "#05070f";pen.fillRect(0,0,W,H);pen
              .textAlign="center";/*oooooo*/pen.font=
             "700 22px JetBrains Mono,monospace" ;for(
           let  i=0;i<150;i+=1){pen.fillStyle="#5d7396";
          pen.fillText(i%3?".":"*",(i*97+30*Math.sin(s+i)
        )%W,(i*53+s*(40+i%5*14))%H);}code.map((row,y)=>[...
       row].map((o,x)=>{let on=up-code.length+y,light=o=="o"
                    ,rope=(x+y*5/**/)%23<2;pen.
                   shadowBlur =light&&on>0?22:0;
                 pen.fillStyle=pen.shadowColor=on<
                0?"#c4cfe2":on</*o*/1?"#fff":light?
              "hsl("+(x*47+y*83)%360+",100%,"+(66+20*
             Math .sin(s*5+x+y))+"%)":y>code.length-5?
           "#a8703f":rope?"#ffd35c":"hsl(145,65%,"+(30+(
          x *7+y*13)%22)+"%)";pen .fillText(o,W/2+(x-33)*
         13.7,106+y*20.5);})/*oo*/);pen.shadowBlur=40;pen.
       fillStyle =pen.shadowColor="#ffd35c";pen.font="700 "+
      Math .max(0,Math.min(1,s*3-18.6))*(76+8*Math.sin(s*5))+
    "px serif";pen.fillText("\u2605",W/*ooooo*//2,86);pen.font=
   "700 42px JetBrains Mono,monospace";pen./*ooooooo*/fillText((
 "Merry Christmas, "+name).slice(0,Math.max(0,s*15-105)),W/2,1078)
;requestAnimationFrame(frame);}/*oo*/;requestAnimationFrame(frame);
                             /*=====*/
                             /*=====*/
                             /*=====*/
                             /*=====*/
