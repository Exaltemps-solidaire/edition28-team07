"use client";

import { useState } from "react";
import Image from "next/image";
import { mecenesFictifs, parEffectifDecroissant, roles, type Role } from "./mecenes";
import styles from "./page.module.css";

export default function Home() {
  const [role, setRole] = useState<Role>(roles[0]);
  const mecenes = parEffectifDecroissant(mecenesFictifs);

  return (
    <div className={styles.page}>
      <header className={styles.hero}>
        <Image className={styles.heroLogo} src="/logo-phenix.png" alt="Phénix" width={72} height={72} />
        <p className={styles.badge}>Réseau de mécènes</p>
        <p className={styles.titre}>Phénix, déploie tes ailes !</p>
        <p className={styles.sousTitre}>Mécènes potentiels du Pays d&rsquo;Aix</p>
        <label className={styles.selecteurRole}>
          Connecté·e en tant que :{" "}
          <select value={role} onChange={(e) => setRole(e.target.value as Role)}>
            {roles.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </label>
      </header>
      <main className={styles.main}>
        <div className={styles.carte}>
          <table className={styles.tableau}>
            <thead>
              <tr>
                <th>Entreprise</th>
                <th>Secteur</th>
                <th>Effectif</th>
              </tr>
            </thead>
            <tbody>
              {mecenes.map((m) => (
                <tr key={m.id}>
                  <td>{m.nom}</td>
                  <td>{m.secteur}</td>
                  <td>{m.effectif}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
