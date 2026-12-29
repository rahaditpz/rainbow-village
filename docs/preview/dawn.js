// Fade only the scenery loaded with the map, keeping quest clues legible.
export function dawn(scene,sky){
 const radius={value:-10},seen=new Set()
 sky.material.uniforms.returnRadius=radius
 sky.material.fragmentShader='uniform float returnRadius;'+sky.material.fragmentShader.replace(/}$/, `
 float lum=dot(gl_FragColor.rgb,vec3(.299,.587,.114));
 gl_FragColor.rgb=mix(vec3(lum*.65+.31),gl_FragColor.rgb,smoothstep(4.,55.,returnRadius));}`)
 scene.traverse(obj=>{
  const mat=obj.material
  if(!obj.isMesh||!mat||mat.isShaderMaterial||seen.has(mat))return
  seen.add(mat)
  const before=mat.onBeforeCompile.bind(mat)
  mat.onBeforeCompile=(shader,renderer)=>{
   before(shader,renderer)
   shader.uniforms.returnRadius=radius
   shader.vertexShader='varying vec2 villageXZ;\n'+shader.vertexShader.replace('#include <project_vertex>',`
    #include <project_vertex>
    vec4 villagePoint=vec4(transformed,1.);
    #ifdef USE_INSTANCING
     villagePoint=instanceMatrix*villagePoint;
    #endif
    villageXZ=(modelMatrix*villagePoint).xz;`)
   shader.fragmentShader='uniform float returnRadius; varying vec2 villageXZ;\n'+shader.fragmentShader.replace('#include <dithering_fragment>',`
    #include <dithering_fragment>
    float lum=dot(gl_FragColor.rgb,vec3(.299,.587,.114));
    float revealed=max(smoothstep(58.,70.,returnRadius),smoothstep(-5.,0.,returnRadius-length(villageXZ)));
    gl_FragColor.rgb=mix(vec3(lum*.64+.30),gl_FragColor.rgb,revealed);`)
  }
 })
 return r=>{radius.value=r}
}
