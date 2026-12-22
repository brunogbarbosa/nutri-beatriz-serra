import { LeafIcon } from "./icons";

function ValuesGroup() {
  return (
    <div className="values-group">
      <span>MUDANÇA DE HÁBITOS</span><LeafIcon />
      <span>NA PRÁTICA, SEM SOFRIMENTO</span><LeafIcon />
      <span>PRESENCIAL EM FORTALEZA · ONLINE</span><LeafIcon />
    </div>
  );
}

export function ValuesMarquee() {
  return (
    <div className="values-strip" aria-hidden="true" data-motion-zone>
      <div className="values-track" aria-hidden="true">
        <ValuesGroup />
        <ValuesGroup />
      </div>
    </div>
  );
}
