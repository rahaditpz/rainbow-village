// A wave reveals only the current reward. Earlier colours stay visible.
// Quest markers and actors are attached after this pass.
export const rewards=['Merah','Oranye','Kuning','Hijau','Biru','Nila','Pelangi']
export function dawn(scene,sky){
 const radius={value:-10},stage={value:1},seen=new Set()
 const uniforms={returnRadius:radius,colourStage:stage}
 Object.assign(sky.material.uniforms,uniforms)
 sky.material.fragmentShader='uniform float returnRadius,colourStage;'+sky.material.fragmentShader.replace(/}$/, `
 float lum=dot(gl_FragColor.rgb,vec3(.299,.587,.114));
 float blue=colourStage>7.?smoothstep(0.,52.,returnRadius):colourStage>5.?1.:step(5.,colourStage)*smoothstep(4.,55.,returnRadius);
 gl_FragColor.rgb=mix(vec3(lum*.65+.31),gl_FragColor.rgb,blue);}`)
 scene.traverse(obj=>{
  const mat=obj.material
  if(!obj.isMesh||!mat||mat.isShaderMaterial||seen.has(mat))return
  seen.add(mat)
  const before=mat.onBeforeCompile.bind(mat)
  mat.onBeforeCompile=(shader,renderer)=>{
   before(shader,renderer)
   Object.assign(shader.uniforms,uniforms)
   shader.vertexShader='varying vec2 villageXZ;\n'+shader.vertexShader.replace('#include <project_vertex>',`
    #include <project_vertex>
    vec4 villagePoint=vec4(transformed,1.);
    #ifdef USE_INSTANCING
     villagePoint=instanceMatrix*villagePoint;
    #endif
    villageXZ=(modelMatrix*villagePoint).xz;`)
   // Classify the source pigment, so shade, lighting and fog cannot unlock a colour.
   shader.fragmentShader=`uniform float returnRadius,colourStage;
    varying vec2 villageXZ;
    float rewardFor(vec3 c){
     float hi=max(c.r,max(c.g,c.b)),lo=min(c.r,min(c.g,c.b));
     if(hi-lo<.12)return 7.;
     if(hi==c.r){
      if(c.b>c.g+.10)return 7.;
      if(c.g<.095 && c.b<.12 && hi>.55)return 1.;
      return c.g>hi*.56?3.:2.;
     }
     if(hi==c.g)return 4.;
     if(c.r>hi*.24 && c.r>c.g)return 7.;
     return c.g>hi*.34?5.:6.;
    }
    `+shader.fragmentShader.replace('#include <color_fragment>',`
     #include <color_fragment>
     float reward=rewardFor(diffuseColor.rgb);`).replace('#include <dithering_fragment>',`
    #include <dithering_fragment>
    float lum=dot(gl_FragColor.rgb,vec3(.299,.587,.114));
    float wave=max(smoothstep(58.,70.,returnRadius),smoothstep(-5.,0.,returnRadius-length(villageXZ)));
    float revealed=colourStage>7.?wave:reward<colourStage?1.:step(reward,colourStage)*wave;
    gl_FragColor.rgb=mix(vec3(lum*.64+.30),gl_FragColor.rgb,revealed);`)
  }
 })
 return (r,n=1)=>{radius.value=r;stage.value=n}
}
