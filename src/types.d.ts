declare module '*.css';
declare module 'matter-js' {
  namespace Matter { interface Body { position:{x:number;y:number} } interface Engine { world:unknown } const Engine:{create(o?:unknown):Engine;update(e:Engine,d?:number):void}; const Bodies:{circle(x:number,y:number,r:number,o?:unknown):Body}; const Body:{translate(b:Body,v:{x:number;y:number}):void;setVelocity(b:Body,v:{x:number;y:number}):void}; const Composite:{add(w:unknown,b:Body):void;remove(w:unknown,b:Body):void}; }
  export = Matter;
}
declare module 'phaser' {
  namespace Phaser {
    const AUTO:number;
    class Game { constructor(config:unknown); loop:{actualFps:number} }
    class Scene { load:any; cameras:any; add:any; input:any; time:any; game:Game; scene:any; sound:any }
    namespace GameObjects { type Arc=any; type Rectangle=any; type Text=any; type Container=any; type TileSprite=any }
    namespace Types { namespace Input { namespace Keyboard { type CursorKeys=any } } }
    namespace Input { type Pointer={x:number;y:number} }
    namespace Math { const Clamp:(v:number,min:number,max:number)=>number; const Between:(min:number,max:number)=>number; namespace Distance { const Between:(x1:number,y1:number,x2:number,y2:number)=>number } class Vector2 { x:number;y:number; constructor(x:number,y:number); normalize():this; scale(v:number):this; length():number } }
    namespace Scale { const FIT:number; const CENTER_BOTH:number }
    namespace Utils { namespace Array { function Shuffle<T>(a:T[]):T[]; function GetRandom<T>(a:T[]):T } }
  }
  export = Phaser;
}
