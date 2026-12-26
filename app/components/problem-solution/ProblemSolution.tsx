// import { problems, solution } from "@/data/content";
// import { Section, Bullets, card } from "../ui/UI";

// export default function ProblemSolution() {
//   return (
//     <Section title="The Broken Alternative vs. The Unified Growth System">
//       <p className="-mt-4 mb-8 max-w-3xl text-ink/70">Your business doesn't need another disconnected service provider. When production and Marketing don't talk to each other, views don't turn into revenue.</p>
//       <div className="grid gap-4 md:grid-cols-3">
//         {problems.map((p) => (
//             <article key={p.title} className={card}>
//               <span aria-hidden className="text-red-700">✕</span>
//               <h3 className="mb-2 font-serif">{p.title}</h3>
//               <Bullets items={p.points} />
//             </article>
//         ))}
//         <article className="rounded-xl border-2 border-leaf bg-mint p-6">
//             <p className="font-bold text-leaf">✓ Unified Growth System</p>
//             <h3 className="mt-2 font-semibold">Strategy + King15 shoots + Ads + Web</h3>
//             <Bullets items={solution} />
//         </article>
//       </div>  
//     </Section>
//   );
// }

import { problems, solution } from "@/data/content";
import { Section, Bullets, card } from "../ui/UI";

export default function ProblemSolution() {
  return (
    <Section title="The Broken Alternative vs. The Unified Growth System">
      <p className="-mt-4 mb-8 max-w-3xl text-ink/70">Your business doesn’t need another disconnected service provider. When production and marketing don’t talk to each other, views don’t turn into revenue.</p>
      <div className="grid gap-4 md:grid-cols-3">
        {problems.map((p) => (
          <article key={p.title} className={card}>
            <span aria-hidden className="text-red-700">✕</span>
            <h3 className="mt-2 font-semibold">{p.title}</h3>
            <Bullets items={p.points} />
          </article>
        ))}
        <article className="rounded-xl border-2 border-leaf bg-mint p-6">
          <p className="font-bold text-leaf">✓ Unified Growth System</p>
          <h3 className="mt-2 font-semibold">Strategy + King15 shoots + Ads + Web</h3>
          <Bullets items={solution} />
        </article>
      </div>
    </Section>
  );
}
