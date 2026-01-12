'use client';

import { useAppSelector } from '@/store/hooks';
import { SuperheroCard } from '@/components/SuperheroCard';
import { AddSuperheroForm } from '@/components/AddSuperheroForm';
import styles from './page.module.css';

export default function Home() {
  const superheros = useAppSelector((state) => state.superhero.superheros);

  return (
    <main className={styles.main}>
      <header className={styles.header}>
        <h1>Superhero Registry</h1>
        <p>Manage your team of extraordinary heroes</p>
      </header>

      <div className={styles.content}>
        <aside className={styles.sidebar}>
          <AddSuperheroForm />
        </aside>

        <section className={styles.grid}>
          {superheros.map((hero) => (
            <SuperheroCard key={hero.id} superhero={hero} />
          ))}
        </section>
      </div>
    </main>
  );
}
