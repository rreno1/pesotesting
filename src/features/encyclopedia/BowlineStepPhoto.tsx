import step1 from './bowline-steps/1.webp';
import step2 from './bowline-steps/2.webp';
import step3 from './bowline-steps/3.webp';
import step4 from './bowline-steps/4.webp';
import step5 from './bowline-steps/5.webp';

const steps = [
  [step1,'A single small loop with the taped working end still free.'],
  [step2,'The working end rises through the small loop.'],
  [step3,'The working end runs behind the standing part.'],
  [step4,'The working end has returned through the original small loop.'],
  [step5,'The tightened bowline with the taped free end just below the knot.'],
] as const;

export function BowlineStepPhoto({index}:{index:number}) {
  const step = steps[index];
  if (!step) return null;
  const [url,alt]=step;
  return <figure className="ency-figure"><img src={url} alt={alt} decoding="async" loading="lazy"/>
    <figcaption>Step {index+1}. Photo: Patricio.lorente / Wikimedia Commons · CC BY-SA 2.5 · converted to WebP
      <span className="ency-photo-credit">Source: https://commons.wikimedia.org/wiki/File:As_de_guia_{index+1}.jpg · License: https://creativecommons.org/licenses/by-sa/2.5/</span>
    </figcaption></figure>;
}
