import {
  Star
} from "lucide-react";
import { client } from "../sanity/lib/client";

export default async function LandingPage() {
  const data = await client.fetch(`*[_type == "textos"]{
    keyword,
    descripcion
  }`);

  const texts = data.reduce((acc: any, item: any) => {
    acc[item.keyword] = item.descripcion;
    return acc;
  }, {});

  return (
    <main className="flex-1">
      <section className="w-full py-12 md:py-24 lg:py-32 xl:py-40 bg-gradient-to-b from-background to-blue-50/50">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="flex flex-col items-center space-y-4 text-center">
            <div className="inline-block rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-700 mb-2">
              {texts['minititulo'] || "🚀 Productividad simplificada"}
            </div>
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl text-foreground max-w-3xl">
              {texts['titulo'] || "Organiza tu vida,"}
            </h1>
            <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl leading-relaxed">
              {texts['descripcion'] || "Deja de olvidar cosas importantes. TaskFlow te ayuda a capturar ideas, planificar tu día y colaborar con otros, todo en un solo lugar."}
            </p>
          </div>
        </div>
      </section>

      <section className="w-full py-16 bg-gray-900 text-white">
        <div className="container px-4 md:px-6 mx-auto text-center">
          <h2 className="text-3xl font-bold tracking-tighter">Únete a más de 10,000 usuarios organizados</h2>
          <div className="flex justify-center gap-1 mb-8">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50].map((star) => (
              <Star key={star} className="h-6 w-6 fill-yellow-400 text-yellow-400" />
            ))}
          </div>
          <p className="max-w-xl mx-auto text-gray-300 mb-8">
            "{texts['comentario'] || "TaskFlow cambió la forma en que gestiono mis proyectos de desarrollo. Simplemente funciona."}"
          </p>
        </div>
      </section>
    </main>
  );
}