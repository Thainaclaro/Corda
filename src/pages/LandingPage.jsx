


import { Navbar } from "../components/Navbar.jsx";
import { FeatureCard } from "../components/FeatureCard.jsx";
import "./LandingPage.css";

export function LandingPage() {

  const features = [
    {
      icon: "bi-briefcase",
      title: "Gestão de serviços",
      description: "Organize os serviços oferecidos pela sua empresa.",
      details: "Cadastre e gerencie os serviços disponíveis, mantendo todas as informações organizadas em um só lugar.",
      benefits: [
        "Cadastro de serviços",
        "Organização de valores",
        "Gerenciamento de serviços"
      ]
    },
    {
      icon: "bi-people",
      title: "Gestão de clientes",
      description: "Mantenha os dados dos seus clientes organizados.",
      details: "Centralize as informações dos clientes e facilite o acompanhamento dos relacionamentos com sua empresa.",
      benefits: [
        "Cadastro de clientes",
        "Consulta de informações",
        "Dados centralizados"
      ]
    },
    {
      icon: "bi-diagram-3",
      title: "Redes de serviços",
      description: "Organize suas redes e empresas em um só ambiente.",
      details: "Gerencie as redes vinculadas à sua operação e mantenha suas informações acessíveis.",
      benefits: [
        "Cadastro de redes",
        "Organização de empresas",
        "Informações centralizadas"
      ]
    },
    {
      icon: "bi-calendar-check",
      title: "Agendamentos",
      description: "Acompanhe e organize seus compromissos.",
      details: "Tenha uma visão organizada dos agendamentos e facilite o controle dos serviços programados.",
      benefits: [
        "Registro de agendamentos",
        "Consulta de compromissos",
        "Organização da agenda"
      ]
    }
  ];

  return (
    <>
      <Navbar />

      <main className="landing-page">

        <section className="hero-section">
          <div className="hero-content">

            <span className="hero-tag">
              GESTÃO SIMPLIFICADA
            </span>

            <h1>
              Conecte serviços.
              <br />
              <span>Simplifique sua gestão.</span>
            </h1>

            <p>
              Gerencie clientes, serviços, redes e agendamentos
              em um só lugar. Mais organização para sua empresa,
              mais praticidade para o seu dia.
            </p>

            <a href="/login" className="hero-button">
              Começar agora
              <i className="bi bi-arrow-right"></i>
            </a>

          </div>
        </section>

        <section className="features-section">

          <div className="section-heading">
            <span>RECURSOS</span>

            <h2>
              Tudo o que sua gestão precisa.
            </h2>

            <p>
              Conheça as ferramentas que ajudam a manter
              sua operação organizada.
            </p>
          </div>

          <div className="features-grid">
            {features.map((feature, index) => (
              <FeatureCard
                key={index}
                {...feature}
              />
            ))}
          </div>

        </section>

      </main>
    </>
  );
}

