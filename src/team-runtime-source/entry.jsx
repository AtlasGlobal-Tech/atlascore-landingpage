import React from 'react';
import {createRoot} from 'react-dom/client';
import Lanyard from './Lanyard.jsx';
export function mountBadge(node,{front,back,strap,metal='silver',color='#0d1c28',reduced=false}){
  const root=createRoot(node);
  root.render(<Lanyard frontImage={front} backImage={back} strapImage={strap} cardColor={color} strapColor="#102b32" imageFit="cover" orientation="portrait" finish="glossy" metal={metal} cornerRadius={0.18} size={0.64} strapLength={0.22} strapWidth={0.75} gravity={1} damping={0.65} elasticity={0.35} breeze={reduced?0:0.14} intro={!reduced} interactive/>);
  return ()=>root.unmount();
}
