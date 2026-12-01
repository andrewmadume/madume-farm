import React from 'react';
import {createRoot} from 'react-dom/client';
import Farm from '../app/farm';
import '../app/globals.css';
const section=location.pathname.replace(/^\/madume-farm\/?/,'').replace(/\/$/,'')||'home';
const allowed=['home','about','products','farming','gallery','wholesale','contact'];
createRoot(document.getElementById('root')!).render(<Farm initialView={allowed.includes(section)?section:'home'}/>);
