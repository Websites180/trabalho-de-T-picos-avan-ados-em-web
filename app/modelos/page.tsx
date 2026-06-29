import Image from 'next/image';

export default function modelosPage() {
  return (
    <>
    <div className="flex flex-col flex-1 items-center justify-center bg-amber-50 font-sans dark:bg-stone-950"> 
  <div className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-amber-100 dark:bg-stone-900 sm:items-start"> 
    <link rel="tailwindcsst" href="output.css"></link> 
    <h1 className="text-5xl font-bold tracking-tight text-center text-amber-950 dark:text-amber-100 sm:text-left"> 
      𝄞⨾𓍢ִ໋Modelo de Violinos𝄞⨾𓍢ִ໋ 
    </h1>
      <div className="flex flex-col items-center justify-center min-h-screen text-center">
        <Image 
          src="/variosviolinos.jpg" 
          alt="violino" 
          width={500} 
          height={300} 
        />
        <p className="mt-4">Aqui você verá um pouco sobre varios modelos de violino e seus valores.</p>
        <h1>Os preços dos violinos variam amplamente conforme a categoria, o tipo de construção e a madeira utilizada. Em geral, os valores oscilam entre R$ 300 e dezenas de milhares de reais para peças profissionais. As categorias se dividem em:Iniciante/Estudante: Violinos laminados de fábrica. Ideais para quem está começando, geralmente vêm em conjuntos completos (estojo, arco e breu).Marcas comuns: Vivace Mozart, Orquezz, Michael ou Vogga.Valores médios: R$ 400 a R$ 800.Intermediário: Fabricados com madeiras maciças (como Spruce e Maple) e melhor acabamento acústico.Marcas comuns: Eagle (ex: VE441), Yamaha.Valores médios: R$ 1.200 a R$ 3.000.Profissional e Artesanal: Construídos por luthiers ou em oficinas especializadas com madeiras nobres e rigoroso ajuste de componentes (cavalete e alma).Valores médios: R$ 3.500 a R$ 20.000+</h1>
      </div></div></div>
    </>
  );
}