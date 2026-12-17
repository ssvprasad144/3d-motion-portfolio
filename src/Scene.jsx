import React, { Suspense, useEffect, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Environment, MeshTransmissionMaterial, ContactShadows } from "@react-three/drei";
function Orb(){
 const ref=React.useRef();
 useFrame((state)=>{if(ref.current){ref.current.rotation.x=state.clock.elapsedTime*.08;ref.current.rotation.y=state.clock.elapsedTime*.13;}});
 return <Float speed={1.3} rotationIntensity={.45} floatIntensity={1.1}><mesh ref={ref}><icosahedronGeometry args={[1.62,5]}/><MeshTransmissionMaterial backside thickness={1.05} roughness={.07} transmission={1} chromaticAberration={.1} anisotropy={.45} distortion={.3} distortionScale={.4} temporalDistortion={.12} color="#b7a5ff"/></mesh></Float>;
}
export default function Scene(){return <Canvas camera={{position:[0,0,5],fov:43}} dpr={[1,1.7]} gl={{antialias:true}}><ambientLight intensity={1.15}/><directionalLight position={[4,4,5]} intensity={4.5}/><pointLight position={[-4,-2,3]} intensity={7} color="#9274ff"/><pointLight position={[3,-3,1]} intensity={5} color="#49dbea"/><Suspense fallback={null}><Orb/><Environment preset="city"/><ContactShadows position={[0,-2.1,0]} opacity={.18} scale={6} blur={2.5}/></Suspense></Canvas>}

