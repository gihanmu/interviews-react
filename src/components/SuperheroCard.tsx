'use client';

import { Superhero } from '@/types/superhero';
import { useAppDispatch } from '@/store/hooks';
import { deleteSuperhero } from '@/store/superheroSlice';
import styles from './SuperheroCard.module.css';

interface SuperheroCardProps {
  superhero: Superhero;
}

export function SuperheroCard({ superhero }: SuperheroCardProps) {
  const dispatch = useAppDispatch();

  const handleDelete = () => {
    // TODO: Dispatch deleteSuperhero action with superhero.id
  };

  return (
    <div className={styles.card}>
      <button className={styles.deleteButton} onClick={handleDelete}>
        X
      </button>
      <img src={superhero.avatar} alt={superhero.name} className={styles.avatar} />
      <h3 className={styles.name}>{superhero.name}</h3>
      <p className={styles.background}>{superhero.background}</p>
      <div className={styles.powerBadge}>
        <span className={styles.powerLabel}>Superpower:</span>
        <span className={styles.power}>{superhero.superpower}</span>
      </div>
    </div>
  );
}
