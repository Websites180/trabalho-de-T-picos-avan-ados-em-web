import Image from 'next/image';
export default function HistoryPage() {
    return (
     <>
<div className="flex flex-col flex-1 items-center justify-center bg-amber-50 font-sans dark:bg-stone-950"> 
  <div className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-amber-100 dark:bg-stone-900 sm:items-start"> 
    <link rel="tailwindcsst" href="output.css"></link> 
    <h1 className="text-5xl font-bold tracking-tight text-center text-amber-950 dark:text-amber-100 sm:text-left"> 
      𝄞⨾𓍢ִ໋História dos Violinos𝄞⨾𓍢ִ໋ 
    </h1>
        <br></br>
        <Image 
          src="/violino2.jpg" 
          alt="violino" 
          width={500} 
          height={300} 
        /> 
        <br></br>
        <h1>O instrumento moderno surgiu na Itália no início dos anos 1500, resultado da evolução de antigos instrumentos de cordas, como a viela e a lira da braccio. Os primeiros modelos que se têm registro foram construídos pela célebre família Amati,
        em Cremona, e por artesãos da escola de Brescia.</h1>
        <h1>No século XVII e XVIII, mestres como Antonio Stradivari aperfeiçoaram a geometria e o verniz do instrumento, criando obras de arte acústicas que são valorizadas até hoje.</h1>
        <p>Anatomia e Partes</p>
        <h1>Um violino possui um corpo oco que funciona como caixa de ressonância e é construído principalmente com madeiras nobres,
        como o spruce (abeto) para o tampo e o maple (bordo) para o fundo e as laterais.</h1>
        <br></br>
        <p>As principais partes do violino incluem:</p>
        <br></br>
        <h2>Cravelhas: pinos de madeira no topo onde as cordas são enroladas para a afinação básica.</h2>
        <h2>Espelho (ou Escala): extensão de ébano onde o músico pressiona as cordas para alterar a nota musical.</h2>
        <h2>Cavalete:peça fundamental de madeira que sustenta as cordas e transmite a vibração para a caixa de ressonância.</h2>
        <h2>Estandarte: peça na parte inferior onde as cordas são ancoradas.</h2>
        <h2>Queixeira: acessório lateral que auxilia a apoiar o violino diretamente com o queixo.</h2>
          </div>  </div>
        </>
    );
}   
