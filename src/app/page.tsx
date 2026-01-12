'use client';

import { useEffect } from 'react';
import { useAppSelector, useAppDispatch } from '@/store/hooks';
import { getSuperheros } from '@/store/superheroSlice';
import { SuperheroCard } from '@/components/SuperheroCard';
import { AddSuperheroForm } from '@/components/AddSuperheroForm';
import styles from './page.module.css';

export default function Home() {
  const dispatch = useAppDispatch();
  const superheros = useAppSelector((state) => state.superhero.superheros);

  useEffect(() => {
    // TODO: Dispatch getSuperheros action to load initial data
  }, [dispatch]);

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
