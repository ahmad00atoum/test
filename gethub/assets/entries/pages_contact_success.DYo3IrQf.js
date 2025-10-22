import{j as e,P as m,R as x,a as r,i as n,b as h}from"../chunks/chunk-BmabRu01.js";/* empty css                      */const p="Ahmad Al-Atoum portfolio",g=[{id:"YCPIs8QcqE2azBt5Hl5TK"},{id:"F-CrB0B803_O7VRTyT29D",maxWidth:1024},{id:"4keWtw8gmevDDbImI-kpA",maxWidth:767},{id:"S0UDRz-02XlrMzIcW-THu",maxWidth:479}],f="a0-icon_kufO3Tx8uyWDSVARqOQ_Q.svg",u=[],b=[],y=o=>e.jsx("body",{className:"w-element",children:e.jsx(m,{code:`


    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Message Sent Successfully</title>
    <style>
        /* Nunito font simulation */
        * {
            font-family: 'Nunito', 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }
        
        :root {
            --primary-color: #313131;
            --card-bg: #313131;
            --body-bg: #252525;
            --text-color: #f5f5f5;
            --accent-color: #a0a0a0;
        }

        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            background-color: var(--body-bg);
            color: var(--text-color);
            min-height: 100vh;
            display: flex;
            justify-content: center;
            align-items: center;
            padding: 20px;
        }

        .container {
            max-width: 1200px;
            width: 100%;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            text-align: center;
        }

        .success-card {
            background: var(--card-bg);
            border-radius: 20px;
            padding: 80px 50px;
            box-shadow: 0 25px 50px rgba(0, 0, 0, 0.4);
            max-width: 700px;
            width: 100%;
            position: relative;
            overflow: hidden;
        }

        .diamond-frame {
            position: absolute;
            width: 100%;
            height: 100%;
            top: 0;
            left: 0;
            pointer-events: none;
            overflow: hidden;
            border-radius: 20px;
        }

        .diamond {
            position: absolute;
            width: 250px;
            height: 250px;
            background: rgba(255, 255, 255, 0.03);
            transform: rotate(45deg);
            border-radius: 30px;
        }

        .diamond:nth-child(1) {
            top: -125px;
            left: -125px;
            animation: float 12s ease-in-out infinite;
        }

        .diamond:nth-child(2) {
            bottom: -125px;
            right: -125px;
            animation: float 12s ease-in-out infinite reverse;
        }

        .success-icon {
            width: 120px;
            height: 120px;
            margin: 0 auto 40px;
            position: relative;
            display: flex;
            justify-content: center;
            align-items: center;
            animation: icon-appear 0.8s ease 0.3s forwards;
            opacity: 0;
            transform: scale(0.8);
        }

        .checkmark {
            width: 120px;
            height: 120px;
            filter: drop-shadow(0 0 10px rgba(255, 255, 255, 0.1));
        }

        .checkmark-path {
            stroke-dasharray: 100;
            stroke-dashoffset: 100;
            stroke-width: 6;
            stroke-linecap: round;
            stroke-linejoin: round;
            stroke: var(--text-color);
            fill: none;
            animation: draw-check 0.8s ease 0.5s forwards;
        }

        h1 {
            font-size: 2.8rem;
            margin-bottom: 25px;
            font-weight: 800;
            opacity: 0;
            animation: fadeInUp 0.8s ease 0.7s forwards;
            letter-spacing: 0.5px;
        }

        p {
            font-size: 1.3rem;
            line-height: 1.7;
            margin-bottom: 45px;
            opacity: 0;
            animation: fadeInUp 0.8s ease 0.9s forwards;
            font-weight: 300;
            max-width: 500px;
            margin-left: auto;
            margin-right: auto;
        }

        .btn {
            display: inline-block;
            padding: 18px 45px;
            background: transparent;
            color: var(--text-color);
            text-decoration: none;
            border-radius: 8px;
            font-weight: 700;
            font-size: 1.2rem;
            transition: all 0.4s ease;
            border: 2px solid rgba(255, 255, 255, 0.2);
            opacity: 0;
            animation: fadeInUp 0.8s ease 1.1s forwards;
            position: relative;
            overflow: hidden;
            letter-spacing: 0.5px;
        }

        .btn:hover {
            border-color: rgba(255, 255, 255, 0.5);
            transform: translateY(-5px);
            box-shadow: 0 10px 25px rgba(0, 0, 0, 0.3);
            background: rgba(255, 255, 255, 0.05);
        }

        .btn:active {
            transform: translateY(0);
        }

        .btn::before {
            content: '';
            position: absolute;
            top: 0;
            left: -100%;
            width: 100%;
            height: 100%;
            background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.1), transparent);
            transition: 0.6s;
        }

        .btn:hover::before {
            left: 100%;
        }

        /* Animations */
        @keyframes draw-check {
            to {
                stroke-dashoffset: 0;
            }
        }

        @keyframes icon-appear {
            to {
                opacity: 1;
                transform: scale(1);
            }
        }

        @keyframes float {
            0%, 100% {
                transform: rotate(45deg) translateY(0);
            }
            50% {
                transform: rotate(45deg) translateY(-20px);
            }
        }

        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }

        /* Responsive Design */
        @media (max-width: 1024px) {
            .success-card {
                padding: 70px 40px;
            }
            
            h1 {
                font-size: 2.5rem;
            }
            
            p {
                font-size: 1.2rem;
            }
            
            .success-icon {
                width: 110px;
                height: 110px;
            }
            
            .checkmark {
                width: 110px;
                height: 110px;
            }
        }

        @media (max-width: 767px) {
            .success-card {
                padding: 60px 30px;
                border-radius: 18px;
            }
            
            .success-icon {
                width: 100px;
                height: 100px;
                margin-bottom: 35px;
            }
            
            .checkmark {
                width: 100px;
                height: 100px;
            }
            
            h1 {
                font-size: 2.2rem;
            }
            
            p {
                font-size: 1.15rem;
            }
            
            .btn {
                padding: 16px 40px;
                font-size: 1.1rem;
            }
            
            .diamond {
                width: 200px;
                height: 200px;
            }
        }

        @media (max-width: 479px) {
            .success-card {
                padding: 50px 25px;
                border-radius: 16px;
            }
            
            .success-icon {
                width: 90px;
                height: 90px;
                margin-bottom: 30px;
            }
            
            .checkmark {
                width: 90px;
                height: 90px;
            }
            
            h1 {
                font-size: 1.9rem;
            }
            
            p {
                font-size: 1.05rem;
                margin-bottom: 35px;
            }
            
            .btn {
                padding: 14px 35px;
                font-size: 1rem;
            }
            
            .diamond {
                width: 150px;
                height: 150px;
            }
        }
    </style>


    <div class="container">
        <div class="success-card">
            <div class="diamond-frame">
                <div class="diamond"></div>
                <div class="diamond"></div>
            </div>
            
            <div class="success-icon">
                <svg class="checkmark" viewBox="0 0 52 52">
                    <path class="checkmark-path" d="M14.1 27.2l7.1 7.2 16.7-16.8"></path>
                </svg>
            </div>
            
            <h1>Message Successfully Sent!</h1>
            <p>Thank you for reaching out! I've received your message and will respond as soon as possible. I appreciate your interest and look forward to connecting with you.</p>
            <a href="/" class="btn">Return to Portfolio</a>
        </div>
    </div>

`,className:"w-html-embed"})}),w=({data:o})=>{const{system:t,resources:i,url:s}=o;return e.jsx(x.Provider,{value:{imageLoader:n,assetBaseUrl:r,resources:i,breakpoints:g,onError:console.error},children:e.jsx(y,{system:t},s)})},v=Object.freeze(Object.defineProperty({__proto__:null,default:w},Symbol.toStringTag,{value:"Module"})),k=({data:o})=>{const{pageMeta:t}=o,{origin:i}=new URL(o.url),s={"@context":"https://schema.org","@type":"WebSite",name:p,url:i};let d=t.socialImageUrl;t.socialImageAssetName&&(d=`${i}${n({src:`${r}/${t.socialImageAssetName}`})}`);const c=t.custom.some(a=>a.property==="twitter:card");return e.jsxs(e.Fragment,{children:[o.url&&e.jsx("meta",{property:"og:url",content:o.url}),e.jsx("title",{children:t.title}),e.jsx("meta",{property:"og:title",content:t.title}),t.description&&e.jsxs(e.Fragment,{children:[e.jsx("meta",{name:"description",content:t.description}),e.jsx("meta",{property:"og:description",content:t.description})]}),e.jsx("meta",{property:"og:type",content:"website"}),e.jsx("meta",{property:"og:site_name",content:p}),d&&e.jsx("meta",{property:"og:image",content:t.socialImageUrl}),e.jsx("script",{type:"application/ld+json",dangerouslySetInnerHTML:{__html:JSON.stringify(s,null,2)}}),t.excludePageFromSearch&&e.jsx("meta",{name:"robots",content:"noindex, nofollow"}),t.custom.map(({property:a,content:l})=>e.jsx("meta",{property:a,content:l},a)),(t.socialImageAssetName!==void 0||t.socialImageUrl!==void 0)&&c===!1&&e.jsx("meta",{property:"twitter:card",content:"summary_large_image"}),e.jsx("link",{rel:"icon",href:n({src:`${r}${f}`})}),u.map(a=>e.jsx("link",{rel:"preload",href:`${r}${a}`,as:"font",crossOrigin:"anonymous"},a)),b.map(a=>e.jsx("link",{rel:"preload",href:`${r}${a}`,as:"image"},a))]})},j=Object.freeze(Object.defineProperty({__proto__:null,Head:k},Symbol.toStringTag,{value:"Module"})),T={isClientRuntimeLoaded:{type:"computed",definedAtData:null,valueSerialized:{type:"js-serialized",value:!0}},onBeforeRenderEnv:{type:"computed",definedAtData:null,valueSerialized:{type:"js-serialized",value:null}},dataEnv:{type:"computed",definedAtData:null,valueSerialized:{type:"js-serialized",value:{server:!0}}},onRenderClient:{type:"standard",definedAtData:{filePathToShowToUser:"/renderer/+onRenderClient.tsx",fileExportPathToShowToUser:[]},valueSerialized:{type:"plus-file",exportValues:h}},Page:{type:"standard",definedAtData:{filePathToShowToUser:"/pages/contact/success/+Page.tsx",fileExportPathToShowToUser:[]},valueSerialized:{type:"plus-file",exportValues:v}},Head:{type:"standard",definedAtData:{filePathToShowToUser:"/pages/contact/success/+Head.tsx",fileExportPathToShowToUser:[]},valueSerialized:{type:"plus-file",exportValues:j}}};export{T as configValuesSerialized};
