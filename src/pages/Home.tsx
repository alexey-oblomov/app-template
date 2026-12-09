import { track } from '../analytics';
import { Button } from '../components/Button';
import { Layout } from '../components/Layout';
import { Seo } from '../components/Seo';
import site from '../site.json';

const ADVANTAGES = [
  { title: 'Быстро', text: 'Заменить на первое преимущество: что человек получает за минуту.' },
  { title: 'Без регистрации', text: 'Заменить на второе: почему это проще, чем у конкурентов.' },
  { title: 'Бесплатно начать', text: 'Заменить на третье: что человек теряет, если не попробует.' },
];

export function Home() {
  return (
    <>
      <Seo title={`${site.name} — заменить на заголовок страницы`} />
      <Layout>
        <section>
          <p className="mb-3 text-xs uppercase tracking-[0.14em] text-slate-400">{site.url}</p>

          <h1 className="mb-4 text-4xl font-semibold leading-tight sm:text-5xl">
            Заголовок-обещание: что человек получит
          </h1>

          <p className="mb-8 max-w-2xl text-lg text-slate-400">
            Подзаголовок с конкретикой: для кого продукт, какую задачу решает и за какое время.
          </p>

          <Button onClick={() => track('cta_click', { place: 'hero' })}>Главное действие</Button>
        </section>

        <section className="mt-14 grid gap-6 sm:grid-cols-3">
          {ADVANTAGES.map((item) => (
            <div key={item.title} className="rounded-2xl border border-slate-800 p-5">
              <h2 className="mb-2 text-base font-semibold">{item.title}</h2>
              <p className="text-sm text-slate-400">{item.text}</p>
            </div>
          ))}
        </section>
      </Layout>
    </>
  );
}
