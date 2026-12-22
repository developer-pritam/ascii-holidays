                                 ;
                                ;;;
                              let/**/
                             code/**/=
                           document/**/.
                          currentScript .
                        text .split( "\n").
                       filter(row=>row.trim(
                      )),canvas=document.body
                    .appendChild(/*o*/document.
                   createElement("canvas")),pen=
                 canvas.getContext("2d"),W=canvas.
                width=960,H=/**/canvas.height=1100,
                         frame =time=>{let
                        s=time/1000,up=(s-5
                      )*11,typed=40+24*s+58*s
                     * s,n =0, name=decodeURI(
                   location.hash.slice/**/(1))||
                  "you" ;pen.fillStyle="#05070f";
                 pen.fillRect(0,0,/*ooo*/W,H);pen.
               textAlign="center";/*ooooo*/pen.font=
              "700 22px JetBrains Mono,monospace";for
             (let i=0;i<150;/*oo*/i+=1){pen.fillStyle=
           "#5d7396" ;pen.fillText(i%3?".":"*",(i*97+30*
          Math.sin(s+i))%W,(i*53+s*(40+i%5*14))%H);}code.
        map ((row,y)=>[...row].map( (o,x)=>{let on=up-code.
       length+y,light=o=="o",left=typed-(n+=o>" "),rope=(x+y
                    * 5)% 23<2; pen.shadowBlur=
                   light&&on>0?/*oooo*/22:0;pen.
                 fillStyle=pen.shadowColor=left<0?
                "#0000":left<9?/*oooo*/"#fff":on<0?
               "#c4cfe2":on<1?"#fff":light?"hsl("+(x
             *47+y*83)%360+",100%,"+(66+20*Math.sin(s*
            5+x+y))+"%)":y>code.length-5?"#a8703f":rope
           ?"#ffd35c":"hsl(145,65%,"+(30+(x*7+y*13)%22)+
         "%)";pen.fillText(o>" "/*oo*/&&!Math.floor(left)?
        "\u2588":o,W/2+(x-33)*13.7/*oo*/,102+y*20);}));pen.
       shadowBlur=40;pen.fillStyle=pen.shadowColor="#ffd35c"
     ; pen.font="700 "+Math.max(0,Math.min(1,s*3-27.6))*(76+8*
    Math.sin(s*5))+"px serif";pen.fillText("\u2605",W/2,86);pen
   .font="700 42px JetBrains Mono,monospace";/*o*/pen.fillText((
 "Merry Christmas, "+name).slice(0,Math.max(0,s*15-147)),W/2,1084)
;requestAnimationFrame(frame);}/*oo*/;requestAnimationFrame(frame);
                             /*=====*/
                             /*=====*/
                             /*=====*/
                             /*=====*/
