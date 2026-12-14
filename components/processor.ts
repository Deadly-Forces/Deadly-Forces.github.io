import { CanvasTexture, Group, Mesh, ShaderMaterial } from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

// Draw the etched top surface in the chip's own coordinate system.
function faceplate() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1024;
  const ctx = canvas.getContext("2d")!;
  ctx.translate(512, 512);
  for (let side = 0; side < 4; side++) {
    ctx.rotate(Math.PI / 2);
    ctx.strokeStyle = "#71777e";
    ctx.lineWidth = 2;
    for (let pin = -12; pin <= 12; pin++) {
      const x = pin * 19;
      const offset = 280 + Math.abs(pin) * 7;
      ctx.beginPath();
      ctx.moveTo(x, 250);
      ctx.lineTo(x, offset);
      ctx.lineTo(x * 1.45, offset + Math.abs(x) * 0.45);
      ctx.lineTo(x * 1.45, 484);
      ctx.stroke();
      ctx.fillStyle = pin % 4 === 0 ? "#ff7719" : "#a2a5a7";
      ctx.fillRect(x * 1.45 - 2, 468, 4, 15);
    }
    ctx.strokeStyle = "#090c10";
    ctx.lineWidth = 5;
    ctx.strokeRect(-246, -246, 492, 492);
    ctx.beginPath();
    ctx.arc(419, 419, 25, 0, 2 * Math.PI);
    ctx.fillStyle = "#0e1114";
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#92969a";
    ctx.fillRect(406, 416, 26, 5);
  }
  ctx.fillStyle = "#111519";
  ctx.fillRect(-242, -242, 484, 484);
  ctx.strokeStyle = "#ff782d";
  ctx.lineWidth = 3;
  ctx.strokeRect(-224, -224, 448, 448);
  ctx.scale(4.6, 4.6);
  ctx.translate(-34, -19);
  ctx.fillStyle = "#f3f6fa";
  ctx.fill(
    new Path2D(
      "M0 35 8 3h7l12 19 5-19h8l-8 32h-7L13 16 8 35zM37 35l4-16L58 3h10L50 20l11 15H51L42 22l3 2-3 11z",
    ),
  );
  const texture = new CanvasTexture(canvas);
  texture.anisotropy = 4;
  return texture;
}

export function processor() {
  const model = new Group();
  const etching = faceplate();
  const vertexShader = `
    varying vec3 N, P, local;
    void main(){
      N = normalMatrix * normal;
      local = position;
      P = (modelViewMatrix * vec4(position,1.)).xyz;
      gl_Position = projectionMatrix * vec4(P,1.);
    }
  `;
  const fragmentShader = `
    varying vec3 N, P, local;
    uniform float style, height, width;
    uniform sampler2D etching;
    void main(){
      vec3 n=normalize(N);
      vec3 r=reflect(normalize(vec3(P.xy*.09,-1.)),n);
      vec3 face = abs(normalize(cross(dFdx(local),dFdy(local))));
      float edge=1.-smoothstep(.89,1.,max(max(face.x,face.y),face.z));
      float y=local.y/height;
      float u=abs(local.x)>abs(local.z)?local.z:local.x;
      float light= .10+.21*max(n.y,0.)+.14*max(-n.x,0.)+.22*pow(abs(r.x),8.);
      light+=.58*pow(max(0.,dot(r,normalize(vec3(-.7,.5,-.55)))),18.);
      light+=.46*exp(-abs(r.y-.58)*13.);
      light+=edge*(.12+.55*max(0.,n.y));
      vec3 steel=vec3(.80,.9,1.)*light;
      vec3 orange=vec3(1.,.29,.038);
      vec3 c=steel;
      if(style==0.) {
        c*=.64;
        if(abs(y)>.499){
          vec4 ink=texture2D(etching,local.xz/width+.5);
          c=mix(c,ink.rgb*(.67+light), ink.a);
        } else {
          float vents=step(.38,fract(u*8.))*step(abs(u),1.6)*step(abs(y),.24);
          c*=1.-vents*.82;
          if(u>1.72 && u<2.01 && abs(y)<.065) c=orange;
        }
      }
      if(style==1.) c=steel*.46+orange*(.06+.42*pow(abs(y)*2.,6.));
      if(style==2.) c=orange*vec3(1.,1.15,1.)+vec3(.07,.27,.11)*(1.-abs(y*2.));
      if(style==3.) {
        float f=fract(u*7.);
        c=steel*(.3+.7*smoothstep(.04,.23,f))+.15*step(f,.09);
        c+=orange*(.14+.46*pow(abs(y)*2.,3.));
        if(f>.78)c*=.18;
      }
      if(style==4.) c*=.34;
      c+=(fract(sin(dot(gl_FragCoord.xy,vec2(17.36,82.71)))*43125.9)-.5)*.043;
      gl_FragColor=vec4(c,1.);
    }
  `;
  function slab(width: number, height: number, y: number, style: number, bevel = 0.045) {
    const material = new ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms: {
        style: { value: style },
        height: { value: height },
        width: { value: width },
        etching: { value: etching },
      },
    });
    const part = new Mesh(new RoundedBoxGeometry(width, height, width, 4, bevel), material);
    part.position.y = y;
    model.add(part);
    return part;
  }
  slab(4.18, 0.84, 0, 3);
  const stacks = [1, -1].map((sign) => {
    const pieces = [
      slab(4.24, 0.085, sign * 0.46, 2),
      slab(4.48, 0.18, sign * 0.59, 1),
      slab(4.55, 0.095, sign * 0.73, 5),
      slab(4.28, 0.08, sign * 0.87, 2),
      slab(4.41, 0.24, sign * 1.03, 4),
      slab(4.5, 0.065, sign * 1.18, 5),
      slab(4.54, 0.075, sign * 1.46, 2),
      slab(4.66, 0.55, sign * 1.79, 0, 0.115),
    ];
    return { sign, pieces };
  });
  return {
    model,
    animate(t: number, spread: number) {
      model.scale.setScalar(1 - 0.22 * spread);
      for (const { sign, pieces } of stacks) {
        const distance = 0.18 * (1 - Math.cos(t * 1.9)) + spread * 1.75;
        pieces[3].position.y = sign * (0.87 + spread * 0.84);
        pieces[4].position.y = sign * (1.03 + spread * 0.84);
        pieces[5].position.y = sign * (1.18 + spread * 0.84);
        pieces[6].position.y = sign * (1.46 + distance);
        pieces[7].position.y = sign * (1.79 + distance);
      }
    },
    dispose() {
      model.children.forEach((part) => {
        if (part instanceof Mesh) {
          part.geometry.dispose();
          part.material.dispose();
        }
      });
      etching.dispose();
    },
  };
}
