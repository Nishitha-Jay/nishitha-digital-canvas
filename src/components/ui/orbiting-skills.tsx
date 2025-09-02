"use client"
import React, { useEffect, useState, memo } from 'react';

// --- Type Definitions ---
type IconType = 'html' | 'css' | 'javascript' | 'react' | 'node' | 'tailwind' | 'typescript' | 'php' | 'mysql' | 'wordpress' | 'framer' | 'github' | 'cursor' | 'webflow' | 'vscode' | 'figma' | 'java' | 'git' | 'photoshop';

type GlowColor = 'cyan' | 'purple' | 'green' | 'orange';

interface SkillIconProps {
  type: IconType;
}

interface SkillConfig {
  id: string;
  orbitRadius: number;
  size: number;
  speed: number;
  iconType: IconType;
  phaseShift: number;
  glowColor: GlowColor;
  label: string;
}

interface OrbitingSkillProps {
  config: SkillConfig;
  angle: number;
}

interface GlowingOrbitPathProps {
  radius: number;
  glowColor?: GlowColor;
  animationDelay?: number;
}

// --- Improved SVG Icon Components ---
const iconComponents: Record<IconType, { component: () => React.JSX.Element; color: string }> = {
  html: {
    component: () => (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
        <path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0zm7.031 9.75l-.232-2.718 10.059.003.23-2.622L5.412 4.41l.698 8.01h9.126l-.326 3.426-2.91.804-2.955-.81-.188-2.11H6.248l.33 4.171L12 19.351l5.379-1.443.744-8.157H8.531z" fill="#E34F26"/>
      </svg>
    ),
    color: '#E34F26'
  },
  css: {
    component: () => (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
        <path d="M1.5 0h21l-1.91 21.563L11.977 24l-8.565-2.438L1.5 0zm17.09 4.413L5.41 4.41l.213 2.622 10.125.002-.255 2.716h-6.64l.24 2.573h6.182l-.366 3.523-2.91.804-2.956-.81-.188-2.11h-2.61l.29 3.751L12 19.351l5.379-1.443.744-8.157z" fill="#1572B6"/>
      </svg>
    ),
    color: '#1572B6'
  },
  javascript: {
    component: () => (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
        <rect width="24" height="24" fill="#F7DF1E"/>
        <path d="M22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.404-.601-.586-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.32.525-1.71 1.005-1.14 1.291-.811 3.541.569 4.471 1.365 1.02 3.361 1.244 3.616 2.205.24 1.17-.87 1.545-1.966 1.41-.811-.18-1.26-.586-1.755-1.336l-1.83 1.051c.21.48.45.689.81 1.109 1.74 1.756 6.09 1.666 6.871-1.004.029-.09.24-.705.074-1.65l.046.067zm-8.983-7.245h-2.248c0 1.938-.009 3.864-.009 5.805 0 1.232.063 2.363-.138 2.711-.33.689-1.18.601-1.566.48-.396-.196-.597-.466-.83-.855-.063-.105-.11-.196-.127-.196l-1.825 1.125c.305.63.75 1.172 1.324 1.517.855.51 2.004.675 3.207.405.783-.226 1.458-.691 1.811-1.411.51-.93.402-2.07.397-3.346.012-2.054 0-4.109 0-6.179l.004-.056z" fill="#323330"/>
      </svg>
    ),
    color: '#F7DF1E'
  },
  react: {
    component: () => (
      <svg viewBox="0 0 24 24" fill="none" className="w-full h-full">
        <g stroke="#61DAFB" strokeWidth="1" fill="none">
          <circle cx="12" cy="12" r="2.05" fill="#61DAFB"/>
          <ellipse cx="12" cy="12" rx="11" ry="4.2"/>
          <ellipse cx="12" cy="12" rx="11" ry="4.2" transform="rotate(60 12 12)"/>
          <ellipse cx="12" cy="12" rx="11" ry="4.2" transform="rotate(120 12 12)"/>
        </g>
      </svg>
    ),
    color: '#61DAFB'
  },
  node: {
    component: () => (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
        <path d="M11.998 24c-.321 0-.641-.084-.922-.247l-2.936-1.737c-.438-.245-.224-.332-.08-.383.585-.203.703-.25 1.328-.602.065-.037.151-.023.218.017l2.256 1.339c.082.045.198.045.275 0l8.795-5.076c.082-.047.135-.141.135-.241V6.921c0-.103-.055-.198-.137-.246l-8.791-5.072c-.081-.047-.189-.047-.273 0L2.075 6.675c-.084.048-.139.144-.139.246v10.146c0 .1.055.194.139.241l2.409 1.392c1.307.654 2.108-.116 2.108-.89V7.787c0-.142.114-.253.256-.253h1.115c.139 0 .255.112.255.253v10.021c0 1.745-.95 2.745-2.604 2.745-.508 0-.909 0-2.026-.551L1.352 18.675C.533 18.215 0 17.352 0 16.43V6.284c0-.922.533-1.786 1.352-2.245L10.147-.963c.8-.452 1.866-.452 2.657 0l8.796 5.002c.819.459 1.352 1.323 1.352 2.245v10.146c0 .922-.533 1.783-1.352 2.245l-8.796 5.078c-.28.163-.601.247-.926.247zm2.717-6.993c-3.849 0-4.654-1.766-4.654-3.246 0-.14.114-.253.256-.253h1.136c.127 0 .232.091.252.215.173 1.164.686 1.752 3.01 1.752 1.852 0 2.639-.419 2.639-1.401 0-.566-.224-1.03-3.099-1.249-2.404-.184-3.89-.768-3.89-2.689 0-1.771 1.491-2.825 3.991-2.825 2.808 0 4.199.975 4.377 3.068.007.072-.019.141-.065.193-.047.049-.111.077-.178.077h-1.14c-.119 0-.225-.083-.248-.196-.276-1.224-.944-1.616-2.746-1.616-2.023 0-2.259.705-2.259 1.234 0 .641.278.827 3.006 1.19 2.7.359 3.982.866 3.982 2.771 0 1.922-1.603 3.024-4.399 3.024z" fill="#339933"/>
      </svg>
    ),
    color: '#339933'
  },
  tailwind: {
    component: () => (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
        <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z" fill="#06B6D4"/>
      </svg>
    ),
    color: '#06B6D4'
  },
  typescript: {
    component: () => (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
        <rect width="24" height="24" fill="#3178C6"/>
        <path d="M14.166 12.142c0 .535.06 1.031.179 1.487.12.456.293.854.52 1.193.227.339.506.605.838.798.331.193.716.29 1.154.29.7 0 1.248-.229 1.644-.685.396-.456.594-1.058.594-1.806V9.416h-2.42v.717h1.44v3.463c0 .297-.084.528-.252.693-.168.165-.39.248-.665.248-.275 0-.504-.082-.688-.248-.184-.165-.276-.396-.276-.693V9.416h-.96v3.463c0 .371.088.7.264.985.176.285.413.508.712.669.299.161.635.242 1.008.242.373 0 .709-.081 1.008-.242.299-.161.536-.384.712-.669.176-.285.264-.614.264-.985V9.416h-1.007v3.463c0 .595-.198 1.062-.593 1.4-.396.339-.93.508-1.602.508-.673 0-1.206-.169-1.602-.508-.395-.338-.593-.805-.593-1.4V9.416h-.96v2.726z" fill="white"/>
        <path d="M9.5 16.5h-2l.5-7h3l.5 7h-2zm2-8.5h-4l-.5 1h5l-.5-1z" fill="white"/>
      </svg>
    ),
    color: '#3178C6'
  },
  php: {
    component: () => (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
        <ellipse cx="12" cy="12" rx="12" ry="6" fill="#777BB4"/>
        <path d="M3.5 9.5c-.3 0-.5.2-.5.5s.2.5.5.5h1.7l-.6 2.4c-.1.3 0 .6.3.7h.1c.3 0 .5-.1.6-.4l.6-2.4h1.3l-.6 2.4c-.1.3 0 .6.3.7h.1c.3 0 .5-.1.6-.4l.6-2.4h1.7c.3 0 .5-.2.5-.5s-.2-.5-.5-.5h-1.9l.6-2.4c.1-.3 0-.6-.3-.7-.3-.1-.6 0-.7.3l-.6 2.4H5l.6-2.4c.1-.3 0-.6-.3-.7-.3-.1-.6 0-.7.3l-.6 2.4H3.5z" fill="white"/>
      </svg>
    ),
    color: '#777BB4'
  },
  mysql: {
    component: () => (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
        <path d="M16.405 5.501c-.115 0-.193.014-.274.033v.013h.014c.054.104.146.18.214.273.054.107.1.214.154.32l.014-.015c.094-.066.14-.172.14-.333-.04-.047-.046-.094-.08-.14-.04-.067-.126-.1-.18-.153zM5.77 18.695h-.927a50.854 50.854 0 00-.27-4.41h-.008l-1.41 4.41H2.45l-1.4-4.41h-.01a72.892 72.892 0 00-.195 4.41H.017c.055-1.966.192-3.81.41-5.53h1.15l1.335 4.064h.008l1.347-4.064h1.095c.242 1.72.384 3.564.407 5.53zM9.862 18.695h-.785c-.033-.365-.085-.72-.16-1.064h.022c-.318.742-.811 1.319-1.478 1.732-.667.413-1.344.62-2.033.62-.473 0-.872-.086-1.198-.26-.326-.173-.463-.514-.406-.904.033-.248.131-.456.293-.625.162-.168.357-.31.587-.424.229-.114.486-.212.77-.295.284-.083.576-.148.875-.196.323-.051.62-.15.892-.297.272-.147.407-.34.405-.58v-.050c-.004-.226-.075-.407-.21-.54-.135-.134-.28-.201-.433-.201-.169 0-.31.044-.423.131-.113.088-.169.223-.169.404 0 .103.017.198.052.284-.017.17-.11.306-.278.405-.168.1-.37.15-.606.15-.473 0-.709-.227-.709-.682 0-.565.236-1.02.709-1.364.472-.345 1.107-.517 1.905-.517.708 0 1.275.138 1.702.415.427.277.64.725.64 1.343v2.895c0 .297.043.6.129.908zm-2.588-4.53c-.065.073-.14.134-.226.181-.086.047-.208.086-.367.117-.12.025-.23.056-.333.094-.103.037-.189.091-.259.162a.422.422 0 00-.106.283c0 .09.028.162.085.216.056.054.130.081.223.081.12 0 .24-.028.358-.085a.975.975 0 00.3-.232c.086-.099.154-.219.203-.36.05-.141.074-.298.074-.471v-.576c-.034.06-.084.12-.152.191v-.001zM13.739 18.695c-.232.029-.477.043-.735.043-.591 0-1.071-.086-1.44-.259-.369-.173-.553-.479-.553-.918 0-.12.018-.221.055-.304.036-.083.095-.158.176-.223.081-.066.189-.123.323-.17.135-.048.298-.086.490-.115.307-.046.579-.148.814-.305.235-.158.353-.389.353-.692v-.047c0-.435-.169-.653-.508-.653-.339 0-.508.165-.508.495 0 .132.021.24.062.323-.075.174-.269.261-.583.261-.314 0-.471-.13-.471-.391 0-.435.155-.781.466-1.038.311-.257.729-.386 1.253-.386.524 0 .946.129 1.265.386.319.257.479.602.479 1.038v2.608c0 .297.043.6.129.908zm-2.51-4.086v.057c0 .178.065.318.194.42.129.102.3.153.513.153.213 0 .394-.051.543-.153.148-.102.223-.242.223-.42v-.057c0-.178-.075-.318-.223-.42-.149-.102-.33-.153-.543-.153-.213 0-.384.051-.513.153-.129.102-.194.242-.194.42z" fill="#00758F"/>
      </svg>
    ),
    color: '#00758F'
  },
  wordpress: {
    component: () => (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
        <circle cx="12" cy="12" r="12" fill="#21759B"/>
        <path d="M12.158 12.786L9.46 20.625c.806.194 1.644.295 2.54.295 1.048 0 2.052-.18 2.986-.51-.024-.037-.046-.078-.065-.123l-2.763-7.501zM3.009 12c0 3.559 2.068 6.634 5.067 8.092L3.788 8.341c-.5 1.158-.779 2.439-.779 3.659zm15.54.874c0-1.119-.398-1.898-.74-2.502-.455-.74-.883-1.365-.883-2.104 0-.825.627-1.593 1.51-1.593.04 0 .078.005.116.007-1.598-1.464-3.73-2.354-6.070-2.354-3.145 0-5.904 1.608-7.512 4.047.21.007.41.011.579.011.94 0 2.395-.114 2.395-.114.484-.028.54.683.057.74 0 0-.487.057-.1.114l3.193 9.49 1.920-5.749-1.367-3.741c-.484-.057-.94-.114-.94-.114-.484-.057-.427-.768.057-.74 0 0 1.484.114 2.368.114.94 0 2.395-.114 2.395-.114.484-.028.54.683.057.74 0 0-.488.057-.1.114l3.164 9.414 1.367-4.563c.456-1.48.74-2.502.74-3.421zm-3.533-1.826c.484-.057.94-.114.94-.114.484-.057.427-.768-.057-.74 0 0-1.484.114-2.368.114-.94 0-2.395-.114-2.395-.114-.484-.028-.54.683-.057.74 0 0 .487.057 1.0.114l1.935 5.277-.874 2.607-1.592-4.749c.484-.057.94-.114.94-.114.484-.057.427-.768-.057-.74 0 0-1.484.114-2.368.114-.94 0-2.395-.114-2.395-.114-.484-.028-.54.683-.057.74 0 0 .487.057 1.0.114l3.193 9.49 1.92-5.749 1.367-3.741z" fill="white"/>
      </svg>
    ),
    color: '#21759B'
  },
  framer: {
    component: () => (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
        <path d="M4 0h16v8l-8 8V8H4V0zm0 8h8l8 8H12v8l-8-8V8z" fill="#0055FF"/>
      </svg>
    ),
    color: '#0055FF'
  },
  github: {
    component: () => (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" fill="#181717"/>
      </svg>
    ),
    color: '#181717'
  },
  cursor: {
    component: () => (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
        <path d="M12 2L2 7v10c0 5.55 3.84 9.74 9 9 5.16-.74 9-4.45 9-10V7l-10-5z" fill="#007ACC"/>
        <path d="M12 4.5L4.5 8.25v7.5c0 3.86 2.64 6.73 7.5 6.25 4.86-.48 7.5-3.11 7.5-6.25v-7.5L12 4.5z" fill="#ffffff"/>
        <circle cx="12" cy="12" r="3" fill="#007ACC"/>
      </svg>
    ),
    color: '#007ACC'
  },
  webflow: {
    component: () => (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
        <path d="M24 4.515S15.99 12.525 12 12.525c-3.99 0-12-8.01-12-8.01v15c0 1.105.895 2 2 2h20c1.105 0 2-.895 2-2v-15z" fill="#4353FF"/>
        <path d="M24 4.515S15.99 12.525 12 12.525v7c1.105 0 2-.895 2-2v-5.515z" fill="#146EF5"/>
      </svg>
    ),
    color: '#4353FF'
  },
  vscode: {
    component: () => (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
        <path d="M23.15 2.587L18.21.21a1.494 1.494 0 0 0-1.705.29l-9.46 8.63-4.12-3.128a.999.999 0 0 0-1.276.057L.327 7.261A1 1 0 0 0 .326 8.74L3.899 12 .326 15.26a1 1 0 0 0 .001 1.479L1.65 17.94a.999.999 0 0 0 1.276.057l4.12-3.128 9.46 8.63a1.492 1.492 0 0 0 1.704.29l4.942-2.377A1.5 1.5 0 0 0 24 20.06V3.939a1.5 1.5 0 0 0-.85-1.352zm-5.146 14.861L10.826 12l7.178-5.448v10.896z" fill="#007ACC"/>
      </svg>
    ),
    color: '#007ACC'
  },
  figma: {
    component: () => (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
        <path d="M15.852 8.981h-4.588V0h4.588c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.491-4.49 4.491zM12.735 7.51h3.117c1.665 0 3.019-1.355 3.019-3.02s-1.354-3.02-3.019-3.02h-3.117v6.04z" fill="#1ABCFE"/>
        <path d="M8.235 0v8.981h4.588V0H8.235z" fill="#0ACF83"/>
        <path d="M8.235 8.981H3.647C1.171 8.981-.843 10.995-.843 13.471s2.014 4.49 4.49 4.49h4.588v-8.98z" fill="#FF5E5B"/>
        <path d="M8.235 17.961v6.039h4.588c2.476 0 4.49-2.014 4.49-4.49s-2.014-4.49-4.49-4.49H8.235z" fill="#F24E1E"/>
        <path d="M8.235 8.981c0-2.476-2.014-4.49-4.49-4.49S-.745 6.505-.745 8.981s2.014 4.49 4.49 4.49 4.49-2.014 4.49-4.49z" fill="#A259FF"/>
      </svg>
    ),
    color: '#A259FF'
  },
  java: {
    component: () => (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
        <path d="M8.851 18.56s-.917.534.653.714c1.902.218 2.874.187 4.969-.211 0 0 .552.346 1.321.646-4.699 2.013-10.633-.118-6.943-1.149M8.276 15.933s-1.028.761.542.924c2.032.209 3.636.227 6.413-.308 0 0 .384.389.987.602-5.679 1.661-12.007.13-7.942-1.218M13.116 11.475c1.158 1.333-.304 2.533-.304 2.533s2.939-1.518 1.589-3.418c-1.261-1.772-2.228-2.652 3.007-5.688 0-.001-8.216 2.051-4.292 6.573M19.33 20.504s.679.559-.747.991c-2.712.822-11.288 1.069-13.669.033-.856-.373.75-.89 1.254-.998.527-.114.828-.093.828-.093-.953-.671-6.156 1.317-2.643 1.887 9.58 1.553 17.462-.7 14.977-1.82M9.292 13.21s-4.362 1.036-1.544 1.412c1.189.159 3.561.123 5.77-.062 1.806-.152 3.618-.477 3.618-.477s-.637.272-1.098.587c-4.429 1.165-12.986.623-10.522-.568 2.082-1.006 3.776-.892 3.776-.892M17.116 17.584c4.503-2.34 2.421-4.589.968-4.285-.355.074-.515.138-.515.138s.132-.207.385-.297c2.875-1.011 5.086 2.981-.928 4.562 0-.001.07-.062.09-.118M14.401 0s2.494 2.494-2.365 6.33c-3.896 3.077-.888 4.832-.001 6.836-2.274-2.053-3.943-3.858-2.824-5.539 1.644-2.469 6.197-3.665 5.19-7.627M9.734 23.924c4.322.277 10.959-.153 11.116-2.198 0 0-.302.775-3.572 1.391-3.688.694-8.239.613-10.937.168 0-.001.553.457 3.393.639" fill="#ED8B00"/>
      </svg>
    ),
    color: '#ED8B00'
  },
  git: {
    component: () => (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
        <path d="M23.546 10.93L13.067.452c-.604-.603-1.582-.603-2.188 0L8.708 2.627l2.76 2.76c.645-.215 1.379-.07 1.889.441.516.515.658 1.258.438 1.9l2.658 2.66c.645-.223 1.387-.078 1.9.435.721.72.721 1.884 0 2.604-.719.719-1.881.719-2.6 0-.539-.541-.674-1.337-.404-1.996L12.86 8.955v6.525c.176.086.342.203.488.348.713.717.713 1.88 0 2.596-.719.719-1.884.719-2.604 0-.719-.719-.719-1.879 0-2.598.182-.18.387-.316.605-.406V8.835c-.217-.091-.424-.222-.6-.401-.545-.545-.676-1.342-.396-2.009L7.636 3.7.45 10.881c-.6.605-.6 1.584 0 2.189l10.48 10.477c.604.604 1.582.604 2.186 0l10.43-10.43c.605-.603.605-1.582 0-2.187" fill="#F05032"/>
      </svg>
    ),
    color: '#F05032'
  },
  photoshop: {
    component: () => (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
        <path d="M9.85 8.42c0-.68-.54-1.22-1.22-1.22H6.17v2.44h2.46c.68 0 1.22-.54 1.22-1.22zm4.7 2.13c-.85 0-1.37.52-1.37 1.37v.27h2.74v-.27c0-.85-.52-1.37-1.37-1.37zM24 0v24H0V0h24zm-6.89 15.89c0 1.62-1.23 2.66-3.07 2.66-1.02 0-1.92-.31-2.61-.89l.52-1.2c.52.46 1.26.72 2.09.72.89 0 1.37-.43 1.37-1.06v-.03c0-.65-.52-.97-1.56-1.22-1.23-.29-2.35-.85-2.35-2.35v-.03c0-1.43 1.15-2.35 2.78-2.35.89 0 1.73.26 2.39.68l-.46 1.26c-.52-.34-1.15-.58-1.93-.58-.82 0-1.26.4-1.26.97v.03c0 .58.52.89 1.59 1.17 1.26.34 2.32.85 2.32 2.38v.03zm-8.61-5.17c1.37 0 2.17.83 2.17 2.04v.03c0 1.34-.89 2.07-2.32 2.07H6.17v2.1H4.69V10.72h3.81z" fill="#31A8FF"/>
      </svg>
    ),
    color: '#31A8FF'
  }
};

// --- Memoized Icon Component ---
const SkillIcon = memo(({ type }: SkillIconProps) => {
  const IconComponent = iconComponents[type]?.component;
  return IconComponent ? <IconComponent /> : null;
});
SkillIcon.displayName = 'SkillIcon';

// --- Configuration for the Orbiting Skills ---
const skillsConfig: SkillConfig[] = [
  // Inner Orbit - Core Web Technologies
  { 
    id: 'html',
    orbitRadius: 90, 
    size: 38, 
    speed: 1, 
    iconType: 'html', 
    phaseShift: 0, 
    glowColor: 'cyan',
    label: 'HTML5'
  },
  { 
    id: 'css',
    orbitRadius: 90, 
    size: 38, 
    speed: 1, 
    iconType: 'css', 
    phaseShift: (2 * Math.PI) / 4, 
    glowColor: 'cyan',
    label: 'CSS3'
  },
  { 
    id: 'javascript',
    orbitRadius: 90, 
    size: 38, 
    speed: 1, 
    iconType: 'javascript', 
    phaseShift: (4 * Math.PI) / 4, 
    glowColor: 'cyan',
    label: 'JavaScript'
  },
  { 
    id: 'typescript',
    orbitRadius: 90, 
    size: 38, 
    speed: 1, 
    iconType: 'typescript', 
    phaseShift: (6 * Math.PI) / 4, 
    glowColor: 'cyan',
    label: 'TypeScript'
  },

  // Middle Orbit - Frameworks & Libraries
  { 
    id: 'react',
    orbitRadius: 150, 
    size: 42, 
    speed: -0.7, 
    iconType: 'react', 
    phaseShift: 0, 
    glowColor: 'purple',
    label: 'React'
  },
  { 
    id: 'tailwind',
    orbitRadius: 150, 
    size: 40, 
    speed: -0.7, 
    iconType: 'tailwind', 
    phaseShift: (2 * Math.PI) / 5, 
    glowColor: 'purple',
    label: 'Tailwind CSS'
  },
  { 
    id: 'node',
    orbitRadius: 150, 
    size: 40, 
    speed: -0.7, 
    iconType: 'node', 
    phaseShift: (4 * Math.PI) / 5, 
    glowColor: 'purple',
    label: 'Node.js'
  },
  { 
    id: 'java',
    orbitRadius: 150, 
    size: 40, 
    speed: -0.7, 
    iconType: 'java', 
    phaseShift: (6 * Math.PI) / 5, 
    glowColor: 'purple',
    label: 'Java'
  },
  { 
    id: 'php',
    orbitRadius: 150, 
    size: 40, 
    speed: -0.7, 
    iconType: 'php', 
    phaseShift: (8 * Math.PI) / 5, 
    glowColor: 'purple',
    label: 'PHP'
  },

  // Outer Orbit - Tools & Platforms
  { 
    id: 'github',
    orbitRadius: 210, 
    size: 36, 
    speed: 0.5, 
    iconType: 'github', 
    phaseShift: 0, 
    glowColor: 'green',
    label: 'GitHub'
  },
  { 
    id: 'vscode',
    orbitRadius: 210, 
    size: 36, 
    speed: 0.5, 
    iconType: 'vscode', 
    phaseShift: (2 * Math.PI) / 6, 
    glowColor: 'green',
    label: 'VS Code'
  },
  { 
    id: 'figma',
    orbitRadius: 210, 
    size: 36, 
    speed: 0.5, 
    iconType: 'figma', 
    phaseShift: (4 * Math.PI) / 6, 
    glowColor: 'green',
    label: 'Figma'
  },
  { 
    id: 'wordpress',
    orbitRadius: 210, 
    size: 36, 
    speed: 0.5, 
    iconType: 'wordpress', 
    phaseShift: (6 * Math.PI) / 6, 
    glowColor: 'green',
    label: 'WordPress'
  },
  { 
    id: 'mysql',
    orbitRadius: 210, 
    size: 36, 
    speed: 0.5, 
    iconType: 'mysql', 
    phaseShift: (8 * Math.PI) / 6, 
    glowColor: 'green',
    label: 'MySQL'
  },
  { 
    id: 'git',
    orbitRadius: 210, 
    size: 36, 
    speed: 0.5, 
    iconType: 'git', 
    phaseShift: (10 * Math.PI) / 6, 
    glowColor: 'green',
    label: 'Git'
  },

  // Ultra Outer Orbit - Advanced Tools
  { 
    id: 'framer',
    orbitRadius: 270, 
    size: 34, 
    speed: -0.3, 
    iconType: 'framer', 
    phaseShift: 0, 
    glowColor: 'orange',
    label: 'Framer'
  },
  { 
    id: 'webflow',
    orbitRadius: 270, 
    size: 34, 
    speed: -0.3, 
    iconType: 'webflow', 
    phaseShift: (2 * Math.PI) / 4, 
    glowColor: 'orange',
    label: 'Webflow'
  },
  { 
    id: 'cursor',
    orbitRadius: 270, 
    size: 34, 
    speed: -0.3, 
    iconType: 'cursor', 
    phaseShift: (4 * Math.PI) / 4, 
    glowColor: 'orange',
    label: 'Cursor AI'
  },
  { 
    id: 'photoshop',
    orbitRadius: 270, 
    size: 34, 
    speed: -0.3, 
    iconType: 'photoshop', 
    phaseShift: (6 * Math.PI) / 4, 
    glowColor: 'orange',
    label: 'Photoshop'
  },
];

// --- Memoized Orbiting Skill Component ---
const OrbitingSkill = memo(({ config, angle }: OrbitingSkillProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const { orbitRadius, size, iconType, label } = config;

  const x = Math.cos(angle) * orbitRadius;
  const y = Math.sin(angle) * orbitRadius;

  return (
    <div
      className="absolute top-1/2 left-1/2 transition-all duration-300 ease-out"
      style={{
        width: `${size}px`,
        height: `${size}px`,
        transform: `translate(calc(${x}px - 50%), calc(${y}px - 50%))`,
        zIndex: isHovered ? 20 : 10,
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className={`
          relative w-full h-full p-2 bg-card/90 backdrop-blur-sm border border-border/50
          rounded-full flex items-center justify-center
          transition-all duration-300 cursor-pointer transform group
          hover:scale-125 hover:shadow-2xl hover:border-primary/50 hover:rotate-[5deg] hover:bg-card
          ${isHovered ? 'scale-125 shadow-2xl border-primary/50 rotate-[5deg] bg-card' : 'shadow-lg'}
        `}
        style={{
          boxShadow: isHovered
            ? `0 0 30px ${iconComponents[iconType]?.color}40, 0 0 60px ${iconComponents[iconType]?.color}20`
            : undefined
        }}
      >
        <SkillIcon type={iconType} />
        {isHovered && (
          <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 px-2 py-1 bg-card/95 backdrop-blur-sm border border-border/50 rounded text-xs text-foreground whitespace-nowrap pointer-events-none">
            {label}
          </div>
        )}
      </div>
    </div>
  );
});
OrbitingSkill.displayName = 'OrbitingSkill';

// --- Optimized Orbit Path Component ---
const GlowingOrbitPath = memo(({ radius, glowColor = 'cyan', animationDelay = 0 }: GlowingOrbitPathProps) => {
  const glowColors = {
    cyan: {
      primary: 'hsl(var(--primary) / 0.4)',
      secondary: 'hsl(var(--primary) / 0.2)',
      border: 'hsl(var(--primary) / 0.3)'
    },
    purple: {
      primary: 'hsl(var(--secondary) / 0.4)',
      secondary: 'hsl(var(--secondary) / 0.2)',
      border: 'hsl(var(--secondary) / 0.3)'
    },
    green: {
      primary: 'hsl(var(--accent) / 0.4)',
      secondary: 'hsl(var(--accent) / 0.2)',
      border: 'hsl(var(--accent) / 0.3)'
    },
    orange: {
      primary: 'hsl(var(--primary-glow) / 0.4)',
      secondary: 'hsl(var(--primary-glow) / 0.2)',
      border: 'hsl(var(--primary-glow) / 0.3)'
    }
  };

  const colors = glowColors[glowColor] || glowColors.cyan;

  return (
    <div
      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none"
      style={{
        width: `${radius * 2}px`,
        height: `${radius * 2}px`,
        animationDelay: `${animationDelay}s`,
      }}
    >
      {/* Glowing background */}
      <div
        className="absolute inset-0 rounded-full animate-pulse"
        style={{
          background: `radial-gradient(circle, transparent 30%, ${colors.secondary} 70%, ${colors.primary} 100%)`,
          boxShadow: `0 0 60px ${colors.primary}, inset 0 0 60px ${colors.secondary}`,
          animation: 'pulse 4s ease-in-out infinite',
          animationDelay: `${animationDelay}s`,
        }}
      />

      {/* Static ring for depth */}
      <div
        className="absolute inset-0 rounded-full border border-border/20"
        style={{
          boxShadow: `inset 0 0 20px ${colors.secondary}`,
        }}
      />
    </div>
  );
});
GlowingOrbitPath.displayName = 'GlowingOrbitPath';

// --- Main App Component ---
export default function OrbitingSkills() {
  const [time, setTime] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;

    let animationFrameId: number;
    let lastTime = performance.now();

    const animate = (currentTime: number) => {
      const deltaTime = (currentTime - lastTime) / 1000;
      lastTime = currentTime;

      setTime(prevTime => prevTime + deltaTime);
      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrameId);
  }, [isPaused]);

  const orbitConfigs: Array<{ radius: number; glowColor: GlowColor; delay: number }> = [
    { radius: 90, glowColor: 'cyan', delay: 0 },
    { radius: 150, glowColor: 'purple', delay: 1 },
    { radius: 210, glowColor: 'green', delay: 2 },
    { radius: 270, glowColor: 'orange', delay: 3 }
  ];

  return (
    <div className="w-full flex items-center justify-center overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div 
          className="absolute inset-0" 
          style={{
            backgroundImage: `radial-gradient(circle at 25% 25%, hsl(var(--muted)) 0%, transparent 50%),
                             radial-gradient(circle at 75% 75%, hsl(var(--muted-foreground)) 0%, transparent 50%)`,
          }}
        />
      </div>

      <div 
        className="relative w-full max-w-[600px] aspect-square flex items-center justify-center"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        
        {/* Central "Code" Icon with enhanced glow */}
        <div className="w-16 h-16 bg-gradient-to-br from-card to-card/50 border border-border rounded-full flex items-center justify-center z-10 relative shadow-2xl">
          <div className="absolute inset-0 rounded-full bg-primary/30 blur-xl animate-pulse"></div>
          <div className="absolute inset-0 rounded-full bg-secondary/20 blur-2xl animate-pulse" style={{ animationDelay: '1s' }}></div>
          <div className="relative z-10">
            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="url(#gradient)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <defs>
                <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="hsl(var(--primary))" />
                  <stop offset="100%" stopColor="hsl(var(--secondary))" />
                </linearGradient>
              </defs>
              <polyline points="16 18 22 12 16 6"></polyline>
              <polyline points="8 6 2 12 8 18"></polyline>
            </svg>
          </div>
        </div>

        {/* Render glowing orbit paths */}
        {orbitConfigs.map((config) => (
          <GlowingOrbitPath
            key={`path-${config.radius}`}
            radius={config.radius}
            glowColor={config.glowColor}
            animationDelay={config.delay}
          />
        ))}

        {/* Render orbiting skill icons */}
        {skillsConfig.map((config) => {
          const angle = time * config.speed + (config.phaseShift || 0);
          return (
            <OrbitingSkill
              key={config.id}
              config={config}
              angle={angle}
            />
          );
        })}
      </div>
    </div>
  );
}