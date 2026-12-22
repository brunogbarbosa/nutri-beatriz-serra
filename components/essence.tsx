import { ArrowUpRight, LeafIcon, MotionIcon } from "./icons";
import styles from "./essence.module.css";

const focuses = [
  { title: "Mudança de hábitos", detail: "Especialista em mudar hábitos: o ponto de partida é construir uma alimentação que caiba na sua vida real.", Icon: LeafIcon },
  { title: "Sem sofrimento", detail: "Mudar hábitos de forma prática e sem sofrimento — sem dietas impossíveis de sustentar no dia a dia.", Icon: MotionIcon },
  { title: "Prática para a sua rotina", detail: "Estratégias pensadas para a sua rotina, de um jeito possível de manter: prática, constância e acompanhamento.", Icon: LeafIcon },
];

export function Essence() {
  return (
    <section className={styles.section} id="filosofia" tabIndex={-1} aria-labelledby="essence-heading">
      <div className="section-kicker" data-reveal><span>01 / A ESSÊNCIA</span></div>
      <div className={styles.content}>
        <div className={styles.intro}>
          <span className={styles.symbol} data-reveal><LeafIcon /></span>
          <h2 id="essence-heading" data-reveal="up">Mais que um<br /><em>plano alimentar.</em></h2>
          <p className={styles.note} data-reveal>No acompanhamento da Beatriz, o cuidado vai além do plano: é um processo pensado para a sua rotina, para mudar hábitos na prática e sem sofrimento.</p>
        </div>
        <div className={styles.details}>
          <p className={styles.lead} data-reveal>Focos do atendimento</p>
          {focuses.map(({ title, detail, Icon }) => (
            <div className={styles.focus} data-reveal key={title}>
              <span className={styles.icon}><Icon /></span>
              <div><h3>{title}</h3><p>{detail}</p></div>
            </div>
          ))}
          <a className="text-link" href="#como-funciona" data-reveal>Veja como funciona <ArrowUpRight /></a>
        </div>
      </div>
    </section>
  );
}
