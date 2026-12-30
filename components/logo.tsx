/** Marque dessinée : mêmes tracés que app/icon.svg. */
export function LogoMark({ size = 40 }: { size?: number }) {
  return (
    <svg className="logo-mark" viewBox="0 0 32 32" width={size} height={size} fill="currentColor" aria-hidden="true">
      <path d="M16 .4C12 8.6 .5 13 .5 20.7Q.5 27 8.6 30C-3 21.3 8.3 15.1 16 6.1C23.7 15.1 35 21.3 23.4 30Q31.5 27 31.5 20.7C31.5 13 20 8.6 16 .4Z" />
      <path d="M16 9C12.2 14.1 5 17.7 5 22.8Q5 28 12.1 31C3.9 23.8 10.1 20.9 16 14C21.9 20.9 28.1 23.8 19.9 31Q27 28 27 22.8C27 17.7 19.8 14.1 16 9Z" />
      <path d="M16 17C13.7 20.1 9.6 21.9 9.6 25.3Q9.6 29.5 14.8 31.5C10.7 26.5 13.1 25.3 16 22.1C18.9 25.3 21.3 26.5 17.2 31.5Q22.4 29.5 22.4 25.3C22.4 21.9 18.3 20.1 16 17Z" />
    </svg>
  );
}

export function Logo() {
  return (
    <span className="logo">
      <LogoMark />
      <span className="logo-text" dir="ltr"><strong>AL-MUMAYYIZ</strong><span lang="ar" dir="rtl">المميز</span></span>
    </span>
  );
}
