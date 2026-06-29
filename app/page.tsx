import Link from "next/link";
import Image from 'next/image';
export default function Home() {
  // este componente é executado no servidor
  // por exemplo, no console.log abaixo, 
  // a mensagem aparecerá no terminal do npm run dev, 
  // e não no console do navegador
  // verifique quando executar este projeto :-)
  console.log("Esta mensagem aparece no terminal do servidor");
  return (
<div className="flex flex-col flex-1 items-center justify-center bg-amber-50 font-sans dark:bg-stone-950"> 
  <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-amber-100 dark:bg-stone-900 sm:items-start"> 
    <link rel="tailwindcsst" href="output.css"></link> 
    <h1 className="text-5xl font-bold tracking-tight text-center text-amber-950 dark:text-amber-100 sm:text-left"> 
      𝄞⨾𓍢ִ໋Mundo dos Violinos𝄞⨾𓍢ִ໋ 
    </h1>
        <br></br>
        <Link href="/about"> Sobre </Link>
        <Link href="/history"> História </Link>
        <Link href="/modelos"> Modelos e valores </Link>
        <Link href="/referencias"> Refências</Link>

      </main>
    </div>
  );
}
