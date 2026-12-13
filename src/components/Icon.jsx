const drawings = {
  arrow: <path d="M3 12h17m-7-7 7 7-7 7"/>,
  external: <path d="M5 19 19 5M6 5h13v13"/>,
  down: <path d="M12 2v19m-7-7 7 7 7-7"/>,
  location: <><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.7"/></>,
  cube: <path d="m12 2 9 5v10l-9 5-9-5V7l9-5Zm0 10 9-5m-9 5L3 7m9 5v10"/>,
  plus: <path d="M3 12h18M12 3v18"/>,
  close: <path d="M4 4l16 16M4 20 20 4"/>,
  menu: <path d="M2 8h20M2 16h20"/>,
  mail: <><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m3 6 9 7 9-7"/></>,
  facebook: <path fill="currentColor" stroke="none" d="M22 12a10 10 0 1 0-11.56 9.88v-7H7.9V12h2.54V9.79c0-2.51 1.49-3.89 3.77-3.89.75 0 1.49.06 2.23.19v2.46h-1.36c-1.24 0-1.64.78-1.64 1.57V12h2.88l-.46 2.88h-2.42v7A10 10 0 0 0 22 12Z"/>,
  github: <path fill="currentColor" stroke="none" d="M12 .9a11 11 0 0 0-3.48 21.44c.55.1.76-.24.76-.53l-.02-2.06c-3.06.66-3.71-1.3-3.71-1.3-.5-1.27-1.22-1.61-1.22-1.61-1-.69.07-.67.07-.67 1.11.08 1.69 1.14 1.69 1.14.98 1.68 2.58 1.2 3.21.92.1-.71.38-1.2.7-1.47-2.44-.28-5.01-1.23-5.01-5.44 0-1.2.43-2.18 1.13-2.95-.11-.28-.49-1.4.11-2.91 0 0 .92-.3 3.03 1.13a10.53 10.53 0 0 1 5.5 0c2.1-1.43 3.02-1.13 3.02-1.13.61 1.51.23 2.63.12 2.91.7.77 1.13 1.75 1.13 2.95 0 4.22-2.57 5.15-5.02 5.43.39.34.74 1.01.74 2.04l-.01 3.02c0 .29.2.63.76.52A11 11 0 0 0 12 .9Z"/>,
};

export default function Icon({ name, size = 20, ...props }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24"
    fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round"
    {...props}>{drawings[name]}</svg>;
}
