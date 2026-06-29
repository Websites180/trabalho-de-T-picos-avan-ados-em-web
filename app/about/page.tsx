import Image from 'next/image';
export default function AboutPage() {
  return (
    <>
<div className="flex flex-col flex-1 items-center justify-center bg-amber-50 font-sans dark:bg-stone-950"> 
  <div className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-amber-100 dark:bg-stone-900 sm:items-start"> 
    <link rel="tailwindcsst" href="output.css"></link> 
    <h1 className="text-5xl font-bold tracking-tight text-center text-amber-950 dark:text-amber-100 sm:text-left"> 
      𝄞⨾𓍢ִ໋Sobre os Violinos𝄞⨾𓍢ִ໋ 
    </h1>
        <br></br>
      <Image src="/violino1.jpg" alt="violino" width={500} height={300} />
      <br></br>
      <h1>O violino é o menor e mais agudo instrumento da família das cordas friccionadas. Desenvolvido na Itália no século XVI, destaca-se pela sua extensão de notas, capacidade expressiva
         e por possuir quatro cordas afinadas em quintas justas (Sol, Ré, Lá, Mi), que são tocadas friccionando-se um arco ou através do pizzicato (dedilhado)</h1>
    </div> </div>
    </>
  );
}
