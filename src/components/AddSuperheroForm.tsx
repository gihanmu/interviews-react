'use client';

import { useState } from 'react';
import { useAppDispatch } from '@/store/hooks';
import { addSuperhero } from '@/store/superheroSlice';
import styles from './AddSuperheroForm.module.css';

export function AddSuperheroForm() {
  const dispatch = useAppDispatch();
  const [name, setName] = useState('');
  const [background, setBackground] = useState('');
  const [superpower, setSuperpower] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !background.trim() || !superpower.trim()) return;

    // TODO: Dispatch addSuperhero action with { name, background, superpower }

    setName('');
    setBackground('');
    setSuperpower('');
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <h2 className={styles.title}>Add New Superhero</h2>

      <div className={styles.field}>
        <label htmlFor="name">Name</label>
        <input
          id="name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter superhero name"
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="background">Background</label>
        <textarea
          id="background"
          value={background}
          onChange={(e) => setBackground(e.target.value)}
          placeholder="Enter background story"
          rows={3}
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="superpower">Superpower</label>
        <input
          id="superpower"
          type="text"
          value={superpower}
          onChange={(e) => setSuperpower(e.target.value)}
          placeholder="Enter superpower"
        />
      </div>

      <button type="submit" className={styles.submitButton}>
        Add Superhero
      </button>
    </form>
  );
}
