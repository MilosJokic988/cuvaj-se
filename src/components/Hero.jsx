import logo from '../assets/logo.svg';

export default function Hero() {
  return (
    <header className="hero">
      <div className="say">
        <img className="logo" src={logo} alt="Лого: вук у тами" />
        <h1>Чувај се преваре</h1>
        <blockquote>
          „Чувајте се од лажних пророка, који долазе к вама у оделу овчијем, а унутра су вуци грабљиви.“
          <cite>Матеј 7, 15</cite>
        </blockquote>
        <p>
          Како препознати врачаре, „скидаче урока“, лажне исцелитеље и групе које човеку узимају новац и
          слободу.
        </p>
        <a className="btn" href="#provera">
          Провери понуду
        </a>
      </div>
    </header>
  );
}
