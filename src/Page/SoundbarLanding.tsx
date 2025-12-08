import topBg from "../assets/bg-topo.png";
import devices from "../assets/devices.png";
import antennaIcon from "../assets/icons/antenna-icon.png";
import blutoothIcon from "../assets/icons/bluetooth-icon.png";
import cabosIcon from "../assets/icons/cabos-icon.png";
import molecularIcon from "../assets/icons/molecular-icon.png";
import volumeIcon from "../assets/icons/volume-icon.png";
import soundbarWaves from "../assets/soundbar_waves.png";
import soundbarEasyInstall from "../assets/soundbarEasyInstall.png";
import soundbarWireless from "../assets/soundbarWireless.png";

import styles from "./styles.module.scss";

export default function SoundbarLanding() {
  const specifications = [
    { icon: antennaIcon, text: "Subwoofer Wireless" },
    { icon: blutoothIcon, text: "Conexão bluetooth" },
    { icon: volumeIcon, text: "300 W RMS potência total" },
    { icon: molecularIcon, text: "2.1 canais" },
    {
      icon: cabosIcon,
      text: "Entradas auxiliar (AUX) HDMI (ARC) óptico USB 2.0 | coaxial",
    },
  ];

  return (
    <div className={styles["soundbar-landing-wrapper"]}>
      <div className={styles["soundbar-landing-top-content"]}>
        <h1 className={styles["soundbar-landing-main-title"]}>Soundbar</h1>
        <h2 className={styles["soundbar-landing-sub-title"]}>
          com Subwoofer Wireless Pulse{" "}
          <span
            className={`${styles["soundbar-landing-title-highlight"]} ${styles["soundbar-landing-new-line"]}`}
          >
            SP604
          </span>
        </h2>
        <img
          className={styles["soundbar-landing-top-background-image"]}
          src={topBg}
          alt="Soundbar"
        />
      </div>

      <div className={styles["soundbar-landing-second-row"]}>
        <p className={styles["soundbar-landing-text"]}>
          Com a{" "}
          <span className={styles["soundbar-landing-text-highlight"]}>
            Soundbar com Subwoofer Wireless Pulse
          </span>
          , você vai levar para a sua sala o impactante som do cinema de forma
          prática, sem ocupar espaço e sem cabos. Reúna a família e amigos e
          desfrute!
        </p>
      </div>

      <div className={styles["soundbar-landing-third-row"]}>
        <h3 className={styles["soundbar-landing-section-title"]}>
          Soundbar com Subwoofer Wireless Pulse
        </h3>
        <p className={styles["soundbar-landing-section-text-content"]}>
          Transforme um simples som em uma potência.
        </p>
      </div>

      <div className={styles["soundbar-landing-fourth-row"]}>
        <p className={styles["soundbar-landing-text"]}>
          A Soundbar e o Subwoofer Wireless Pulse oferecem, juntos, uma
          experiência de áudio profunda e poderosa. Um efeito que envolve todo o
          ambiente!
        </p>

        <p
          className={`${styles["soundbar-landing-text"]} ${styles["soundbar-landing-new-line"]}`}
        >
          Sem complicações! Conecte sua Soundbar com Subwoofer Wireless Pulse,
          por meio das conexões bluetooth, auxiliar, coaxial, óptica e HDMI ARC,
          para assistir filmes, séries e outros tipos de entretenimento ou
          escute suas músicas preferidas pela porta USB. A Soundbar com
          Subwoofer Wireless Pulse é discreta, moderna e combina com qualquer
          decoração.
        </p>
      </div>

      <div className={styles["soundbar-landing-fifth-row"]}>
        {specifications.length > 0 && (
          <ul className={styles["soundbar-landing-fifth-row-list"]}>
            {specifications.map((item, index) => {
              return (
                <li
                  key={index}
                  className={styles["soundbar-landing-fifth-row-list-item"]}
                >
                  <img
                    src={item.icon}
                    className={
                      styles["soundbar-landing-fifth-row-list-item-icon"]
                    }
                    alt=""
                  />
                  <p
                    className={
                      styles["soundbar-landing-fifth-row-list-item-text"]
                    }
                  >
                    {item.text}
                  </p>
                </li>
              );
            })}
          </ul>
        )}
        <div></div>
      </div>

      <div className={styles["soundbar-landing-sixth-row"]}>
        <h3 className={styles["soundbar-landing-section-title"]}>
          Maior qualidade sonora que estimula os seus sentidos
        </h3>
        <p className={styles["soundbar-landing-text"]}>
          A interação entre a Soundbar e o Subwoofer entrega uma potência de{" "}
          <span className={styles["soundbar-landing-text-highlight"]}>
            300 W RMS
          </span>
          , com 2.1 canais. São dois alto-falantes integrados e sem a
          necessidade de configurar diversas caixas de som em sua sala.
          Acompanhe os jogos de futebol e veja o show da sua banda preferida com
          mais realismo e emoção.
        </p>
        <p className={styles["soundbar-landing-text"]}>
          E para aprimorar ainda mais os efeitos sonoros, possui três modos de
          equalização: músicas, filmes e notícias. É um ajuste que se adequa em
          distintos conteúdos e, assim, cria um som virtual surround que garante
          maior nível de imersão.
        </p>
        <div>
          <img src={soundbarWaves} alt="" />
        </div>
      </div>

      <div className={styles["soundbar-landing-seventh-row"]}>
        <div className={styles["soundbar-landing-seventh-row-first-half"]}>
          <div>
            <h3 className={styles["soundbar-landing-section-title"]}>
              Subwoofer Wireless
            </h3>
            <h4 className={styles["soundbar-landing-section-subtitle"]}>
              Muito mais marcante e funcional
            </h4>
          </div>
          <p className={styles["soundbar-landing-text"]}>
            O Subwoofer Wireless potencializa os tons mais graves amplificando
            as trilhas sonoras e os efeitos de áudio típicos dos filmes de ação,
            deixando-os ainda mais pulsantes. E por não ter fios, sua sala fica
            mais organizada.
          </p>
        </div>

        <div className={styles["soundbar-landing-seventh-row-second-half"]}>
          <img src={soundbarWireless} alt="" />
        </div>
      </div>

      <div className={styles["soundbar-landing-eighth-row"]}>
        <div className={styles["soundbar-landing-eighth-row-first-half"]}>
          <img src={devices} alt="" />
        </div>

        <div className={styles["soundbar-landing-eighth-row-second-half"]}>
          <h3 className={styles["soundbar-landing-section-title"]}>
            Alta conectividade
          </h3>

          <p className={styles["soundbar-landing-text"]}>
            Apresenta muitas possibilidades de conexões como auxiliar, coaxial,
            óptica, HDMI ARC ou porta USB. Use seu aparelho de CD, DVD,
            videogame, entre outros e aproveite o seu momento.
          </p>
          <p className={styles["soundbar-landing-text"]}>
            Por meio da conexão Bluetooth 5.0, curta um som intenso direto do
            seu celular, tablet e outros equipamentos de forma rápida.
          </p>
        </div>
      </div>

      <div className={styles["soundbar-landing-nineth-row"]}>
        <div className={styles["soundbar-landing-nineth-row-first-half"]}>
          <h3 className={styles["soundbar-landing-section-title"]}>
            Inovador e de fácil instalação
          </h3>
          <p className={styles["soundbar-landing-text"]}>
            Com o suporte, você pode pendurar a{" "}
            <span className={styles["soundbar-landing-text-highlight"]}>
              Soundbar com Subwoofer Wireless Pulse
            </span>{" "}
            na parede da sua casa para otimizar espaço ou na estante.
          </p>
        </div>
        <div className={styles["soundbar-landing-nineth-row-second-half"]}>
          <img src={soundbarEasyInstall} alt="" />
        </div>
      </div>

      <div className={styles["soundbar-landing-tenth-row"]}>
        <h3 className={styles["soundbar-landing-section-title"]}>Garantia</h3>
        <p className={styles["soundbar-landing-text"]}>
          A Soundbar com Subwoofer Wireless conta com a alta qualidade da marca
          Pulse e disponibiliza{" "}
          <span className={styles["soundbar-landing-text-highlight"]}>
            3 anos de garantia
          </span>{" "}
          contra defeitos de fabricação.
        </p>
      </div>
    </div>
  );
}
